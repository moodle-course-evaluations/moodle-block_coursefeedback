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

use block_coursefeedback\local\array_converter\attributes\array_element_class;

class survey_page_vm {

    /**
     * Constructor.
     *
     * @param array $items
     * @param string|conditional_survey_page_vm[]|null $next
     */
    public function __construct(
        /** @var survey_item_vm[] */
        public readonly array $items,
        /** @var self|conditional_survey_page_vm[]|null */
        #[array_element_class(conditional_survey_page_vm::class)]
        public readonly self|array|null $next = null,
    ) {
    }
}
