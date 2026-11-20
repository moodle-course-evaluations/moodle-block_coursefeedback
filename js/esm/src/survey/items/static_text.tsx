import {ItemProps} from "@moodle/lms/block_coursefeedback/survey/item";
import {StaticTextItemVM} from "@moodle/lms/block_coursefeedback/model";
import BaseSurveyItem from "@moodle/lms/block_coursefeedback/survey/items/base_survey_item";

export default function StaticTextItem({item}: ItemProps<StaticTextItemVM>) {
    return <BaseSurveyItem item={item} questionText={item.text}/>;
}