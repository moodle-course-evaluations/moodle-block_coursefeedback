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

class survey_node_vm {
    public function __construct(
        /** @var string */
        public readonly string $component,
        /** @var self|"finish"|(self|"finish")[] */
        public readonly self|string|array $next,
        /** @var array<string, string|int> */
        public readonly array $defaults = [],
        /** @var array<string, (string|int)[]> */
        public readonly array $exclude = [],
    ) {
    }

    /**
     * @param self|"finish"|(self|"finish")[] $successor
     * @return self
     */
    public function with_successor(self|string|array $successor): self {
        return new self(
            $this->component,
            $successor,
            $this->defaults,
            $this->exclude,
        );
    }
}
