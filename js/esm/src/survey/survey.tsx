import SurveyPage from "@moodle/lms/block_coursefeedback/survey/page";
import {SurveyNodeState, SurveyState, updateSurveyState,} from "@moodle/lms/block_coursefeedback/survey/state";
import {LanguageContext} from "@moodle/lms/block_coursefeedback/translated";
import {SurveyNodeVM, SurveyPageVM, SurveyVM} from "@moodle/lms/block_coursefeedback/model";
import Str from "@moodle/lms/block_coursefeedback/lang_str";
import {useMemo, useState} from "react";
import {ErrorBoundary, ErrorBoundaryProps, FallbackProps, getErrorMessage} from "react-error-boundary";
import LangStr from "@moodle/lms/block_coursefeedback/lang_str";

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
        childPages = Math.max(
            0,
            ...node.next
                .map(node => node === "finish" ? 0 : calculateTotalPagesFrom(survey, node))
        );
    } else if (typeof node.next === "object") {
        childPages = calculateTotalPagesFrom(survey, node.next);
    }

    return ownPages + childPages;
}

function selectNextNode(currentNode: SurveyNodeVM, state: SurveyNodeState): SurveyNodeVM | "finish" | null {
    if (!Array.isArray(currentNode.next)) {
        return currentNode.next;
    }

    for (const candidate of currentNode.next) {
        if (candidate === "finish") {
            return candidate;
        }

        if ((state[candidate.if] ?? null) === candidate.eq) {
            return candidate;
        }
    }

    return null;
}

function areAllRequiredItemsFilled(page: SurveyPageVM, nodeState: SurveyNodeState) {
    for (const item of page.items) {
        if (!("name" in item && "required" in item)) {
            continue;
        }

        const value = nodeState[item.name];
        if (!value) {
            return false;
        }
        if (Array.isArray(value) && value.length === 0) {
            return false;
        }
    }
    return true;
}

function ErrorView({error, hide}: FallbackProps & { hide: () => void }) {
    // TODO: On production, maybe just hide the survey outright.
    return <div className="alert alert-warning">
        <strong><Str identifier="survey_render_error" component="block_coursefeedback"/></strong>
        <pre className="mt-1 mb-1">
            {getErrorMessage(error)}
            <br/>
            {(error as Error)?.stack}
        </pre>

        <a href="#" onClick={hide}><Str identifier="hide"/></a>
    </div>;
}

export default function Survey({survey, preferredLanguages}: Props) {
    const [hidden, setHidden] = useState(false);

    const totalPages = useMemo(() => calculateTotalPagesFrom(survey, survey.start), [survey]);

    const [nodeStack, setNodeStack] = useState<ReadonlyArray<SurveyNodeVM>>([survey.start]);
    const [pageInNode, setPageInNode] = useState(0);

    const [surveyState, setSurveyState] = useState<SurveyState>([]);
    const currentNodeState = surveyState[nodeStack.length - 1] ?? {};

    const currentNode = nodeStack[0];
    const component = survey.components[currentNode.component];
    const page = component.pages[pageInNode] ?? {items: []};

    const pastNodePages = useMemo(
        () => nodeStack.slice(1)
            .map((node: SurveyNodeVM) => getNodePageCount(survey, node))
            .reduce((a, b) => a + b, 0),
        [nodeStack]
    );

    const pageInSurvey = pageInNode + pastNodePages;

    const potentialNextNode = selectNextNode(currentNode, currentNodeState);

    const canContinue = (pageInNode < component.pages.length - 1 || potentialNextNode !== null)
        && areAllRequiredItemsFilled(page, currentNodeState);

    async function onFinish() {
        await fetch('/api/rest/v2/block_coursefeedback/answers', {
            method: 'POST',
            body: JSON.stringify(surveyState)
        });
    }

    function onNext() {
        if (pageInNode >= component.pages.length - 1) {
            setNodeStack([potentialNextNode as SurveyNodeVM, ...nodeStack]);
        } else {
            setPageInNode(pageInNode + 1);
        }
    }

    function onBack() {
        if (pageInNode <= 0) {
            setNodeStack(nodeStack.slice(1));
        } else {
            setPageInNode(pageInNode - 1);
        }
    }

    if (hidden) {
        return null;
    }

    return <LanguageContext value={preferredLanguages}>
        <ErrorBoundary fallbackRender={(props) => <ErrorView {...props} hide={() => setHidden(true)}/>}>
            <div className="block_coursefeedback-survey alert alert-info p-4">
                <SurveyPage items={page.items}
                            state={currentNodeState}
                            updateState={(name, value) =>
                                setSurveyState(updateSurveyState(surveyState, nodeStack.length - 1, name, value))}/>
                <div className="clearfix mb-3">
                    {(nodeStack.length > 1 || pageInNode > 0) &&
                        <button className="btn btn-secondary float-left" onClick={onBack}>
                            <Str identifier="back"/>
                        </button>}
                    {potentialNextNode === "finish" && pageInNode >= component.pages.length - 1
                        ? <button className="btn btn-primary float-right" onClick={onFinish} disabled={!canContinue}>
                            <Str identifier="finish" component="block_coursefeedback"/>
                        </button>
                        : <button className="btn btn-primary float-right" onClick={onNext} disabled={!canContinue}>
                            <Str identifier="next"/>
                        </button>
                    }
                </div>
                <div className="progress mb-3" role="progressbar" aria-hidden="true">
                    <div className="progress-bar"
                         style={{width: `calc(100% * ${pageInSurvey} / ${totalPages})`}}></div>
                </div>
                <div className="d-flex justify-content-around">
                    <LangStr identifier="page"/> {pageInSurvey + 1} / {totalPages}
                </div>
            </div>
        </ErrorBoundary>
    </LanguageContext>;
}
