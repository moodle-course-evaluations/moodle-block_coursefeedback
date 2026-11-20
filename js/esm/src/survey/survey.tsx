import {SurveyPage} from "@moodle/lms/block_coursefeedback/survey/page";
import {useRootSurveyState} from "@moodle/lms/block_coursefeedback/survey/state";
import {LanguageContext} from "@moodle/lms/block_coursefeedback/translated";
import {SurveyComponentVM, SurveyItemVM, SurveyNodeVM, SurveyVM} from "@moodle/lms/block_coursefeedback/model";
import Str from "@moodle/lms/block_coursefeedback/lang_str";
import {useMemo, useState} from "react";

type Props = {
    survey: SurveyVM,
    preferredLanguages: string[]
}

function getNodePageCount(survey: SurveyVM, node: SurveyNodeVM) {
    return survey.components[node.component]?.pages?.length ?? 0;
}

function calculateTotalPagesFrom(survey: SurveyVM, node: SurveyNodeVM) {
    const ownPages = getNodePageCount(survey, node);

    let childPages = 0;
    if (Array.isArray(node.next)) {
        childPages = Math.max(0, ...node.next.map(node => calculateTotalPagesFrom(survey, node)));
    } else if (typeof node.next === "object") {
        childPages = calculateTotalPagesFrom(survey, node.next);
    }

    return ownPages + childPages;
}

function SurveyComponent({node, component}: { node: SurveyNodeVM, component: SurveyComponentVM }) {
    return null;
}

export default function Survey({survey, preferredLanguages}: Props) {
    const totalPages = useMemo(() => calculateTotalPagesFrom(survey, survey.start), [survey]);

    const surveyState = useRootSurveyState();

    const [nodeStack, setNodeStack] = useState<SurveyNodeVM[]>([survey.start]);
    const currentNode = nodeStack[0];

    const pastNodePages = useMemo(
        () => nodeStack.slice(1)
            .map((node: SurveyNodeVM) => getNodePageCount(survey, node))
            .reduce((a, b) => a + b),
        [nodeStack]
    );

    const [pageInNode, setPageInNode] = useState(0);

    const pageInSurvey = pageInNode + pastNodePages;

    const isLastPage = currentNode.next == undefined && pageInNode === getNodePageCount(survey, currentNode) - 1;

    const items = getItems(survey, currentNode, pageInNode);

    function onContinueOrFinish() {

    }

    function onBack() {

    }

    return <LanguageContext value={preferredLanguages}>
        <div className="block_coursefeedback-survey alert alert-info p-4">
            <div className="d-flex mb-3 justify-content-between">
                <button className="btn btn-secondary button-back">
                    <Str identifier="back"/>
                </button>
                <button className="btn btn-primary button-next" onClick={onContinueOrFinish}>
                    {isLastPage
                        ? <Str identifier="finish" component="block_coursefeedback"/>
                        : <Str identifier="next"/>}
                </button>
            </div>
            <div className="progress mb-3" role="progressbar" aria-hidden="true">
                <div className="progress-bar"
                     style={{width: `calc(100% * ${currentPage0} / ${totalPages})`}}></div>
            </div>
            <div className="d-flex justify-content-around">
            </div>
        </div>
    </LanguageContext>;
}
