export type LangString = {
    identifier: string
    component: string
    a?: string | Record<string, unknown>
}

export type MultilangString = Record<string, string>

export type AnyText = string | LangString | MultilangString;

export type SurveyPageVM = {
    items: SurveyItemVM[];
}

export type SurveyComponentVM = {
    pages: SurveyPageVM[]
}

export type ConditionalSurveyNodeVM = {
    if: string,
    eq: string | number,
} & SurveyNodeVM;

export type SurveyNodeVM = {
    component: string
    defaults: Record<string, string | number>
    exclude: Record<string, (string | number)[]>
    next: SurveyNodeVM | "finish" | (ConditionalSurveyNodeVM | "finish")[]
};

export type SurveyVM = {
    components: Record<string, SurveyComponentVM>
    start: SurveyNodeVM;
}

type BaseSurveyItemVM = {
    type: string;
}

export type SurveyQuestionVM = BaseSurveyItemVM & {
    name: string;
    required: boolean;
    text: AnyText;
};

export type ChoiceOptionVM = {
    value: number;
    text: AnyText;
}

type ChoiceQuestionVM = SurveyQuestionVM & {
    options: ChoiceOptionVM[];
}

export type StaticTextItemVM = BaseSurveyItemVM & {
    type: "static_text"
    text: AnyText;
}
export type MultipleChoiceQuestionVM = ChoiceQuestionVM & { type: "multiplechoice" }
export type SingleChoiceQuestionVM = ChoiceQuestionVM & { type: "singlechoice" }

type SurveyItemVM = SingleChoiceQuestionVM | MultipleChoiceQuestionVM | StaticTextItemVM
