import {SurveyItemVM} from "@moodle/lms/block_coursefeedback/model";
import {SurveyItem} from "@moodle/lms/block_coursefeedback/survey/item";
import {SurveyNodeState, SurveyStateValue} from "@moodle/lms/block_coursefeedback/survey/state";

type Props = {
    items: SurveyItemVM[],
    state: SurveyNodeState
    updateState: (name: string, value: SurveyStateValue) => void
}

export default function SurveyPage({items, state, updateState}: Props) {
    return <div className="block_coursefeedback-survey-page">
        {items.map((item, i) => <SurveyItem key={i} item={item} state={state} updateState={updateState}/>)}
    </div>;
}