export type Question = {
    id: string;
    prompt: string;
    options: string[];
    multiple: boolean;
    correct: number[];
};
export const questions: Question[] = [
    { id: 'q1', prompt: 'Which HTML element represents a navigation region?', options: ['<article>', '<nav>', '<aside>', '<span>'], multiple: false, correct: [1] },
    { id: 'q2', prompt: 'Which practices improve keyboard accessibility?', options: ['Visible focus indicators', 'Positive tabindex everywhere', 'Semantic buttons', 'Keyboard-operable controls'], multiple: true, correct: [0, 2, 3] },
    { id: 'q3', prompt: 'Which HTTP method is normally used to retrieve data?', options: ['GET', 'POST', 'PATCH', 'DELETE'], multiple: false, correct: [0] },
    { id: 'q4', prompt: 'Which techniques reduce unnecessary network requests?', options: ['Request deduplication', 'Caching', 'Repeated polling every millisecond', 'Debouncing search input'], multiple: true, correct: [0, 1, 3] },
    { id: 'q5', prompt: 'What does a unit test primarily verify?', options: ['An isolated behavior', 'Production uptime', 'Visual branding', 'Network bandwidth'], multiple: false, correct: [0] }
];
export type State = {
    answers: Record<string, number[]>;
    flags: Record<string, number[]>;
    readOnly: boolean;
    submitted: boolean;
};
export const initialState: State = { answers: {}, flags: {}, readOnly: false, submitted: false };
export type Action = {
    type: 'answer' | 'flag';
    id: string;
    option: number;
} | {
    type: 'readonly';
    value: boolean;
} | {
    type: 'submit';
} | {
    type: 'reset';
};
export function reduce(state: State, action: Action): State {
    if (action.type === 'reset')
        return initialState;
    if (action.type === 'readonly')
        return { ...state, readOnly: action.value };
    if (state.readOnly || state.submitted)
        return state;
    if (action.type === 'submit')
        return { ...state, submitted: true };
    const q = questions.find(item => item.id === action.id);
    if (!q || !Number.isInteger(action.option) || action.option < 0 || action.option >= q.options.length)
        return state;
    const field = action.type === 'answer' ? 'answers' : 'flags';
    const previous = state[field][q.id] ?? [];
    const next = previous.includes(action.option) ? previous.filter(i => i !== action.option) : action.type === 'answer' && !q.multiple ? [action.option] : [...previous, action.option];
    return { ...state, [field]: { ...state[field], [q.id]: next } };
}
export type Filter = 'all' | 'unanswered' | 'flagged';
export function filterQuestions(state: State, filter: Filter): Question[] {
    return questions.filter(q => filter === 'all' || (filter === 'unanswered' ? !state.answers[q.id]?.length : !!state.flags[q.id]?.length));
}
export function score(state: State): number {
    return questions.filter(q => { const a = state.answers[q.id] ?? []; return a.length === q.correct.length && q.correct.every(i => a.includes(i)); }).length;
}
