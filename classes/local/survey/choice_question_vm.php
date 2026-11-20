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

use block_coursefeedback\local\multilang_string;
use core\lang_string;

class choice_question_vm extends question_vm {

    /**
     * @param string $type
     * @param string $name
     * @param multilang_string|lang_string|string $text
     * @param array $options
     * @param bool $required
     */
    public function __construct(
        string $type,
        string $name,
        multilang_string|lang_string|string $text,
        /** @var choice_option_vm[] */
        public readonly array $options,
        bool $required = false,
    ) {
        parent::__construct($type, $name, $text, $required);
    }
}
