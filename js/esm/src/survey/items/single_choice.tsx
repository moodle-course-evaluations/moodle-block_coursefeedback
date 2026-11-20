import {ItemProps} from "@moodle/lms/block_coursefeedback/survey/item";
import {ChoiceOptionVM, MultipleChoiceQuestionVM, SingleChoiceQuestionVM} from "@moodle/lms/block_coursefeedback/model";
import BaseSurveyItem from "@moodle/lms/block_coursefeedback/survey/items/base_survey_item";
import {Translated} from "@moodle/lms/block_coursefeedback/translated";
import {Fragment, useId} from "react";
import {castOrNull} from "@moodle/lms/block_coursefeedback/util";

export default function SingleChoiceQuestion({item, state, updateState}: ItemProps<SingleChoiceQuestionVM>) {
    const stateValue = castOrNull(state[item.name], "number");

    function onChange(option: ChoiceOptionVM) {
        if (stateValue !== option.value) {
            updateState(item.name, option.value);
        }
    }

    return <BaseSurveyItem questionText={item.text} item={item}>
        {item.options.map((option, i) => {
            const id = useId();
            return <div key={i}>
                <input id={id}
                       type="radio"
                       className="form-check-input"
                       value={option.value}
                       checked={stateValue === option.value}
                       onChange={() => onChange(option)}/>
                &nbsp;
                <label htmlFor={id}><Translated text={option.text}/></label>
            </div>;
        })}
    </BaseSurveyItem>;
}