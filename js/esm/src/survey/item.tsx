import {FunctionComponent} from "react";
import {SurveyNodeState, SurveyStateValue} from "@moodle/lms/block_coursefeedback/survey/state";
import {SurveyItemVM} from "@moodle/lms/block_coursefeedback/model";
import MultipleChoiceQuestion from "@moodle/lms/block_coursefeedback/survey/items/multiple_choice";
import StaticTextItem from "@moodle/lms/block_coursefeedback/survey/items/static_text";
import SingleChoiceQuestion from "@moodle/lms/block_coursefeedback/survey/items/single_choice";

function NotImplemented({item}: ItemProps) {
    return <div className="block_coursefeedback-surveyitem layout-2-rows">
        <span className="text-danger">
            There should a be survey item of type <code>{item.type}</code> here, but that type isn't implemented!
        </span>
    </div>;
}

export type ItemProps<T extends SurveyItemVM = SurveyItemVM> = {
    item: T,
    state: SurveyNodeState,
    updateState: (name: string, value: SurveyStateValue) => void
};
export type ItemComponent<T extends SurveyItemVM> = FunctionComponent<ItemProps<T>>

const componentImpls: {
    [K in SurveyItemVM["type"]]: ItemComponent<Extract<SurveyItemVM, { type: K }>>
} = {
    "multiplechoice": MultipleChoiceQuestion,
    "singlechoice": SingleChoiceQuestion,
    "static_text": StaticTextItem
};

export function SurveyItem<T extends SurveyItemVM>(props: ItemProps<T>) {
    const ItemComponent = (componentImpls[props.item.type] ?? NotImplemented) as ItemComponent<T>;
    return <ItemComponent {...props}/>;
}