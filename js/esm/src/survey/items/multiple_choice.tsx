import {ItemProps} from "@moodle/lms/block_coursefeedback/survey/item";
import {ChoiceOptionVM, MultipleChoiceQuestionVM} from "@moodle/lms/block_coursefeedback/model";
import BaseSurveyItem from "@moodle/lms/block_coursefeedback/survey/items/base_survey_item";
import {Translated} from "@moodle/lms/block_coursefeedback/translated";
import {Fragment, useId} from "react";
import {castOrNull} from "@moodle/lms/block_coursefeedback/util";

export default function MultipleChoiceQuestion({item, state, updateState}: ItemProps<MultipleChoiceQuestionVM>) {
    const stateValue = castOrNull(state[item.name], "number[]") ?? [];

    function onChange(option: ChoiceOptionVM, checked: boolean) {
        if (stateValue.includes(option.value)) {
            if (!checked) {
                updateState(item.name, stateValue.filter(value => value !== option.value));
            }
        } else if (checked) {
            updateState(item.name, [...stateValue, option.value].sort());
        }
    }

    return <BaseSurveyItem questionText={item.text} item={item}>
        {item.options.map((option, i) => {
            const id = useId();
            return <div key={i}>
                <input id={id}
                       type="checkbox"
                       className="form-check-input"
                       value={option.value}
                       checked={stateValue.includes(option.value)}
                       onChange={(e) => onChange(option, e.target.checked)}/>
                &nbsp;
                <label htmlFor={id}><Translated text={option.text}/></label>
            </div>;
        })}
    </BaseSurveyItem>;
}