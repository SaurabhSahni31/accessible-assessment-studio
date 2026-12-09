import { useEffect, useReducer, useRef, useState } from 'react';
import { questions, initialState, reduce, filterQuestions, score, type Filter } from './model.ts';
export default function App() {
    const [state, dispatch] = useReducer(reduce, initialState);
    const [index, setIndex] = useState(0);
    const [summary, setSummary] = useState(false);
    const [filter, setFilter] = useState<Filter>('all');
    const [confirm, setConfirm] = useState(false);
    const heading = useRef<HTMLHeadingElement>(null);
    const all = useRef<HTMLButtonElement>(null);
    const moved = useRef(false);
    const [navigationTick, setNavigationTick] = useState(0);
    const q = questions[index];
    const locked = state.readOnly || state.submitted;
    const answered = questions.length - filterQuestions(state, 'unanswered').length;
    function go(i: number) { moved.current = true; setNavigationTick(t => t + 1); setIndex(i); setSummary(false); setConfirm(false); }
    function review() { moved.current = true; setNavigationTick(t => t + 1); setFilter('all'); setSummary(true); setConfirm(false); }
    useEffect(() => { if (moved.current) {
        if (summary)
            all.current?.focus();
        else
            heading.current?.focus();
        moved.current = false;
    } }, [index, summary, navigationTick]);
    return <>
        <a className="skip" href="#main">Skip to assessment</a>
        <header>
        <h1>Assessment Studio</h1>
        <p>Keyboard-first practice assessment · 5 questions</p>
        </header>
        <main id="main">
        <section className="row between">
        <div>
        <strong>{answered} / {questions.length} answered</strong>
        <br />
        <progress aria-label="Assessment completion" max={questions.length} value={answered}/>
        </div>
        <label>
        <input type="checkbox" checked={state.readOnly} onChange={e => dispatch({ type: 'readonly', value: e.target.checked })}/> Read-only preview</label>
        <button onClick={review}>Review assessment</button>
        </section>
        <div className="layout">
        <aside>
        <h2>Questions</h2>
        <nav className="nav" aria-label="Questions">{questions.map((item, i) => <button key={item.id} aria-current={!summary && index === i ? 'step' : undefined} aria-pressed={!summary && index === i} onClick={() => go(i)}>{i + 1}. {state.answers[item.id]?.length ? 'Answered' : 'Unanswered'} {state.flags[item.id]?.length ? '· Flagged' : ''}</button>)}</nav>
        </aside>
        <section>{summary ? <>
        <h2>Assessment review</h2>{state.submitted && <p role="status">Submitted · Score {score(state)} / {questions.length}</p>}<div role="group" aria-label="Filter questions" className="row">{(['all', 'unanswered', 'flagged'] as Filter[]).map(f => <button key={f} ref={f === 'all' ? all : undefined} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f === 'all' ? 'All questions' : f === 'unanswered' ? 'Unanswered' : 'Flagged'}</button>)}</div>
        <div className="scroll">
        <table>
        <thead>
        <tr>
        <th scope="col">Question</th>
        <th scope="col">Status</th>
        <th scope="col">Review</th>
        </tr>
        </thead>
        <tbody>{filterQuestions(state, filter).map(item => <tr key={item.id}>
        <td>Question {questions.indexOf(item) + 1}</td>
        <td>{state.answers[item.id]?.length ? 'Answered' : 'Unanswered'}{state.flags[item.id]?.length ? ' · Flagged' : ''}</td>
        <td>
        <button onClick={() => go(questions.indexOf(item))}>Open question {questions.indexOf(item) + 1}</button>
        </td>
        </tr>)}</tbody>
        </table>
        </div>{!filterQuestions(state, filter).length && <p>No matching questions.</p>}<div className="row" style={{ marginTop: 20 }}>{state.submitted ? <button onClick={() => { dispatch({ type: 'reset' }); go(0); }}>Start again</button> : confirm ? <>
        <span>Submit your current answers?</span>
        <button className="primary" disabled={locked} onClick={() => { dispatch({ type: 'submit' }); setConfirm(false); }}>Confirm submission</button>
        <button onClick={() => setConfirm(false)}>Cancel</button>
        </> : <button className="primary" disabled={locked} onClick={() => setConfirm(true)}>Submit assessment</button>}</div>
        </> : <>
        <p className="tag">Question {index + 1} of {questions.length}</p>
        <h2 tabIndex={-1} ref={heading}>{q.prompt}</h2>
        <p className="muted">{q.multiple ? 'Select all that apply.' : 'Select one answer (press again to clear).'} Flag any option for review.</p>
        <fieldset disabled={locked}>
        <legend>Answer options</legend>{q.options.map((option, i) => <div className="option" key={i}>
        <button style={{ flex: 1, textAlign: 'left' }} aria-pressed={state.answers[q.id]?.includes(i) ?? false} onClick={() => dispatch({ type: 'answer', id: q.id, option: i })}>{option}</button>
        <button aria-label={`Flag option ${i + 1} for review`} aria-pressed={state.flags[q.id]?.includes(i) ?? false} onClick={() => dispatch({ type: 'flag', id: q.id, option: i })}>{state.flags[q.id]?.includes(i) ? 'Flagged' : 'Flag'}</button>
        </div>)}</fieldset>
        <div className="row between">
        <button disabled={index === 0} onClick={() => go(index - 1)}>Previous</button>{index === questions.length - 1 ? <button className="primary" onClick={review}>Review answers</button> : <button className="primary" onClick={() => go(index + 1)}>Next question</button>}</div>
        </>}</section>
        </div>
        </main>
        </>;
}
