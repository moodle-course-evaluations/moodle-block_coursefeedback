export type SurveyStateValue = string | number | boolean | ReadonlyArray<string> | ReadonlyArray<number> | null;

export type SurveyNodeState = Readonly<Partial<Record<string, SurveyStateValue>>>;

export type SurveyState = ReadonlyArray<SurveyNodeState>;

export function updateSurveyState(
    state: SurveyState, nodeIndex: number, name: string, value: SurveyStateValue
): SurveyState {
    const nodeState = state[nodeIndex] ?? {};
    return Object.freeze([
        ...state.slice(0, nodeIndex),
        Object.freeze({
            ...nodeState,
            [name]: value,
        }),
        ...state.slice(nodeIndex + 1)
    ]);
}
