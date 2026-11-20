<?php
// This file is part of Moodle - https://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <https://www.gnu.org/licenses/>.

namespace block_coursefeedback\local\survey;

use block_coursefeedback\local\persistent\surveypart;
use block_coursefeedback\local\survey_execution_data;
use block_coursefeedback\local\surveyitem\pagebreak\pagebreak;
use block_coursefeedback\local\surveyitem\survey_item;
use block_coursefeedback\local\surveyitem\surveyitem_manager;
use core\exception\coding_exception;

class survey_builder {

    /** @var survey_node_vm[] */
    private array $node_stack = [];

    /** @var array<string, survey_component_vm> */
    private array $components = [];

    /**
     * @param surveypart $surveypart
     * @param survey_item[]|null $surveyitems
     * @return string|null
     */
    private function get_or_create_component(surveypart $surveypart, ?array $surveyitems): ?string {
        if ($surveyitems === null) {
            $surveyitems = current(surveyitem_manager::get_item_dtos_for_surveyparts([$surveypart]));
        }

        $component_name = "q_{$surveypart->get('id')}";
        if (!isset($this->components[$component_name])) {
            $finished_pages = [];
            $current_page_items = [];
            foreach ($surveyitems as $item) {
                if ($item->type instanceof pagebreak && $current_page_items) {
                    $finished_pages[] = new survey_page_vm($current_page_items);
                    $current_page_items = [];
                }

                $current_page_items[] = $item->type->to_vm($item);
            }

            if ($current_page_items) {
                $finished_pages[] = new survey_page_vm($current_page_items);
            }

            if (!$finished_pages) {
                debugging("Refusing to create empty component from survey part {$surveypart->get('id')}.");
                return null;
            }

            $this->components[$component_name] = new survey_component_vm($finished_pages);
        }

        return $component_name;
    }

    /**
     * @param surveypart $surveypart
     * @param survey_item[]|null $items
     * @return self
     */
    public function add_node(surveypart $surveypart, ?array $items = null): self {
        $component_name = $this->get_or_create_component($surveypart, $items);
        if (!$component_name) {
            return $this;
        }

        $node = new survey_node_vm(
            $component_name,
            "finish"
        );

        if ($this->node_stack) {
            $predecessor = array_pop($this->node_stack);
            if ($predecessor->next === "finish") {
                $predecessor->with_successor($node);
            } else {
                throw new coding_exception('Node already has a successor.');
            }

            $this->node_stack[] = $predecessor;
        }

        $this->node_stack[] = $node;

        return $this;
    }

    /**
     * @return survey_vm
     */
    public function build(): survey_vm {
        if (!$this->node_stack) {
            throw new empty_survey_exception();
        }

        return new survey_vm(
            $this->components,
            $this->node_stack[0],
        );
    }


    /**
     * @param survey_execution_data $survey_execution_data
     * @return survey_vm
     */
    public function build_from(survey_execution_data $survey_execution_data): survey_vm {
        $items_by_sp_id = surveyitem_manager::get_item_dtos_for_surveyparts($survey_execution_data->survey_parts_by_spe_id);

        foreach ($survey_execution_data->events_by_id as $event_id => $event) {
            $spe = $survey_execution_data->spes_by_event_id[$event_id] ?? null;
            if (!$spe) {
                debugging("Event $event_id has no SPE.");
                continue;
            }

            $surveypart = $survey_execution_data->survey_parts_by_spe_id[$spe->get('id')] ?? null;
            if (!$surveypart) {
                debugging("Missing survey part {$spe->get('surveypartid')} for SPE {$spe->get('id')}.");
                continue;
            }

            $items = $items_by_sp_id[$surveypart->get('id')] ?? [];
            if (!$items) {
                debugging("Empty surveypart {$surveypart->get('id')}.");
                continue;
            }

            $this->add_node($surveypart, $items);
        }

        return $this->build();
    }
}
