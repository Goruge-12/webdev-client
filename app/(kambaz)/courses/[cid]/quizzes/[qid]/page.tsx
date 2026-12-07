"use client";
import {useEffect,useState,useRef} from 'react';
import {useParams,useRouter,useSearchParams} from 'next/navigation';
import {api} from '../../../../account/api';
import {useAccount} from '../../../../account/AccountContext';
import type {Quiz,Question,Result} from '../types';
const bools=[['shuffleAnswers','Shuffle Answers'],['multipleAttempts','Multiple Attempts'],['showCorrectAnswers','Show Correct Answers'],['oneQuestionAtATime','One Question at a Time'],['webcamRequired','Webcam Required'],['lockQuestions','Lock Questions After Answering']] as const;
const fresh=():Question=>({_id:crypto.randomUUID(),title:'Question',type:'Multiple Choice',text:'',points:1,choices:['',''],correct:[]});
export default function QuizPage(){const {cid,qid}=useParams<{cid:string;qid:string}>();const router=useRouter();const mode=useSearchParams().get('mode')||'details';const {currentUser}=useAccount();const faculty=currentUser?.role==='FACULTY';const [q,setQ]=useState<Quiz|null>(null);const [tab,setTab]=useState('Details');const [draft,setDraft]=useState<Question|null>(null);const [answers,setAnswers]=useState<Record<string,string>>({});const [result,setResult]=useState<Result|null>(null);const [error,setError]=useState('');const [code,setCode]=useState('');const [index,setIndex]=useState(0);const [taking,setTaking]=useState(false);
        const [submitting,setSubmitting]=useState(false);
        const [validating,setValidating]=useState(false);
        const submitLock=useRef(false);const [remaining,setRemaining]=useState(0);const [order,setOrder]=useState<Record<string,string[]>>({});const base=`/courses/${cid}/quizzes`;const go=(m:string)=>{setTaking(false);setResult(null);router.push(`${base}/${qid}${m==='details'?'':`?mode=${m}`}`);};useEffect(()=>{if(currentUser)api.get(`/quizzes/${qid}`).then(r=>{setQ(r.data);setDraft(null);}).catch(()=>setError('Unable to load quiz'));},[qid,currentUser,mode]);useEffect(()=>{if(!taking||remaining<=0)return;const t=setTimeout(()=>setRemaining(x=>x-1),1000);return()=>clearTimeout(t);},[taking,remaining]);const submit=async()=>{
        if(submitLock.current)return;
        submitLock.current=true;
        setSubmitting(true);
        setError('');
        try{const r=await api.post(`/quizzes/${qid}/submit`,{answers,code});setResult(r.data);
        setTaking(false);
        if(!faculty)setQ(previous=>previous?{
            ...previous,lastAttempt:r.data
        }:previous);}catch{setError('Submission denied. Check access code, availability and attempts.');
        }finally{
            submitLock.current=false;
            setSubmitting(false);
        }};useEffect(()=>{if(taking&&remaining===0)void submit();},[taking,remaining]);if(!q)return <p>{error||'Loading quiz...'}</p>;const patch=(v:Partial<Quiz>)=>setQ({...q,...v});const total=q.questions.reduce((s,x)=>s+Number(x.points),0);const save=async(publish:boolean)=>{try{await api.put(`/quizzes/${qid}`,{...q,published:publish||q.published});if(publish)router.push(base);else go('details');}catch{setError('Unable to save quiz');}};const attemptLimit=q.multipleAttempts?q.allowedAttempts:1;
        const blocked=!faculty&&(
            !q.published||
            (q.lastAttempt?.count||0)>=attemptLimit||
            !!(q.available&&Date.parse(q.available)>Date.now())||
            !!(q.until&&Date.parse(q.until)<Date.now())
        );
        const confirmSubmit=()=>{
            if(submitting)return;

            const unanswered=q.questions.filter(
                question=>!(answers[question._id]||'').trim()
            ).length;

            if(unanswered>0){
                const proceed=window.confirm(
                    `You have ${unanswered} unanswered question(s) out of ${q.questions.length}.\n\n`+
                    `Unanswered questions will receive zero points.\n\n`+
                    `Are you sure you want to submit your quiz?`
                );

                if(!proceed)return;
            }

            void submit();
        };

        const start=async()=>{
            if(blocked||q.questions.length===0||validating)return;
            setError('');

            if(!faculty){
                setValidating(true);

                try{
                    await api.post(
                        `/quizzes/${qid}/validate-access`,
                        {code}
                    );
                }catch{
                    setError(
                        q.requiresAccessCode
                            ? 'Incorrect access code or quiz unavailable. Please try again.'
                            : 'Quiz unavailable or attempt limit reached.'
                    );
                    return;
                }finally{
                    setValidating(false);
                }
            }
            setAnswers({});setIndex(0);setResult(null);setOrder(Object.fromEntries(q.questions.map(x=>[x._id,q.shuffleAnswers?[...x.choices].sort(()=>Math.random()-.5):x.choices])));setRemaining(Math.max(1,q.timeLimit)*60);setTaking(true);};return <div id="wd-quiz-detail-screen">
        <header className="wd-qd-header">
            <h2>{q.title}</h2>
            {faculty&&<span className={q.published?
                "wd-qd-published":"wd-qd-unpublished"}>
                {q.published?"✓ Published":"Unpublished"}
            </span>}
        </header>{error&&<p className="wd-quiz-error" role="alert">{error}</p>}{mode==='edit'&&faculty?<><div className="wd-qd-tabs">
            <button className={tab==='Details'?'active':''}
                onClick={()=>setTab('Details')}>Details</button>
            <button className={tab==='Questions'?'active':''}
                onClick={()=>setTab('Questions')}>Questions</button>
            <strong>{total} pts</strong>
        </div>{tab==='Details'?<div className="wd-qd-settings"><label>Title<input className="form-control" value={q.title} onChange={e=>patch({title:e.target.value})}/></label><label>Description</label><Rich value={q.description} change={description=>patch({description})}/>{([['quizType','Quiz Type',['Graded Quiz','Practice Quiz','Graded Survey','Ungraded Survey']],['assignmentGroup','Assignment Group',['Quizzes','Exams','Assignments','Project']]] as const).map(([k,label,opts])=><label key={k}>{label}<select className="form-select" value={q[k]} onChange={e=>patch({[k]:e.target.value})}>{opts.map(o=><option key={o}>{o}</option>)}</select></label>)}<label>Time Limit (minutes)<input type="number" min="1" value={q.timeLimit} onChange={e=>patch({timeLimit:+e.target.value})}/></label>{bools.map(([k,l])=><div key={k}><label><input type="checkbox" checked={q[k]} onChange={e=>patch({[k]:e.target.checked})}/> {l}</label></div>)}<label>How Many Attempts <input type="number" min="1" value={q.allowedAttempts} onChange={e=>patch({allowedAttempts:+e.target.value})}/></label><label>Access Code <input value={q.accessCode} onChange={e=>patch({accessCode:e.target.value})}/></label>{(['due','available','until'] as const).map(k=><div key={k}><label>{k} <input type="datetime-local" value={q[k]} onChange={e=>patch({[k]:e.target.value})}/></label></div>)}</div>:<div>{q.questions.map(x=><div key={x._id} className="wd-qd-question-preview"><strong>{x.title} ({x.points} pts)</strong> <button onClick={()=>setDraft(structuredClone(x))}>Edit</button> <button onClick={()=>patch({questions:q.questions.filter(y=>y._id!==x._id)})}>Delete</button><div dangerouslySetInnerHTML={{__html:x.text}}/></div>)}<button className="wd-qd-new-question"
            disabled={!!draft}
            onClick={()=>setDraft(fresh())}>+ New Question</button>{draft&&<QuestionForm question={draft} change={setDraft} cancel={()=>setDraft(null)} save={()=>{patch({questions:q.questions.some(x=>x._id===draft._id)?q.questions.map(x=>x._id===draft._id?draft:x):[...q.questions,draft]});setDraft(null);}}/>}</div>}<hr/><button onClick={()=>router.push(base)}>Cancel</button> <button disabled={!!draft} onClick={()=>save(false)}>Save</button> <button disabled={!!draft} className="wd-qd-primary" onClick={()=>save(true)}>Save & Publish</button></>:mode==='take'||mode==='preview'?<>
        {mode === 'preview' && faculty && (
          <div className="wd-quiz-preview-banner" role="status">
            <span aria-hidden="true">ⓘ</span>
            {q.published
              ? "This is a preview of the published version of the quiz"
              : "This is a preview of an unpublished quiz"}
          </div>
        )}
        {mode==='preview'&&!faculty?<p>Faculty only</p>:result?<><div className="wd-qd-score">
            <span>Quiz Score</span>
            <h3>{result.score}/{result.total}</h3>
            <strong>{result.total?
                (result.score/result.total*100).toFixed(2):"0.00"}%</strong>
        </div>{result.results.map((r,i)=><p key={r.id} style={{color:r.correct?'green':'red'}}>{r.correct?'✓':'✗'} Question {i+1}: {r.answer} ({r.points} pts)</p>)}{faculty?<button onClick={()=>{setTab('Questions');go('edit');}}>Edit Quiz</button>:<button onClick={()=>go('details')}>Done</button>}</>:!taking?<><p>{q.questions.length} Questions | {total} points</p>{!faculty&&q.requiresAccessCode&&!blocked&&(
            <div style={{
                border:'1px solid #ddd',
                borderRadius:4,
                padding:24,
                margin:'20px 0',
                maxWidth:500
            }}>
                <h3>Access Code Required</h3>
                <p>
                    This quiz requires an access code.
                    Please enter the code provided by your instructor.
                </p>
                <label>
                    Access Code
                    <input
                        type="password"
                        className="form-control"
                        placeholder="Enter access code"
                        value={code}
                        autoComplete="off"
                        disabled={validating}
                        onChange={e=>{
                            setCode(e.target.value);
                            setError('');
                        }}
                    />
                </label>
            </div>
        )}{blocked&&<p className="wd-quiz-error">
            This quiz is unavailable or you have reached the attempt limit.
        </p>}
        <button className="wd-qd-primary"
            disabled={
                blocked||
                validating||
                q.questions.length===0||
                (!faculty&&!!q.requiresAccessCode&&!code.trim())
            }
            onClick={start}>
            {validating?'Validating...':'Begin Quiz'}
        </button></>:<><p className="wd-qd-timer">Time remaining: {Math.floor(remaining/60)}:{String(remaining%60).padStart(2,'0')}</p>{q.questions.filter((_,i)=>!q.oneQuestionAtATime||i===index).map(x=><div key={x._id} className="wd-qd-taking-question"><h3>{x.title} ({x.points} pts)</h3><div dangerouslySetInnerHTML={{__html:x.text}}/>{x.type==='Fill in the Blank'?<input value={answers[x._id]||''} onChange={e=>setAnswers({...answers,[x._id]:e.target.value})}/>: (order[x._id]||x.choices).map((c,i)=><div key={i}><label><input type="radio" name={x._id} checked={answers[x._id]===c} onChange={()=>setAnswers({...answers,[x._id]:c})}/> {c}</label></div>)}</div>)}{q.oneQuestionAtATime&&<><button disabled={index===0||q.lockQuestions} onClick={()=>setIndex(index-1)}>Previous</button> <button disabled={index>=q.questions.length-1} onClick={()=>setIndex(index+1)}>Next</button></>} <button className="wd-qd-primary"
            disabled={submitting} onClick={confirmSubmit}>
            {submitting?"Submitting...":"Submit Quiz"}
        </button></>}</>:<><div dangerouslySetInnerHTML={{__html:q.description}}/><p>Points: {total}</p><p>Quiz Type: {q.quizType}</p><p>Assignment Group: {q.assignmentGroup}</p><p>Time Limit: {q.timeLimit} minutes</p>{bools.map(([k,l])=><p key={k}>{l}: {q[k]?'Yes':'No'}</p>)}<p>How Many Attempts: {q.multipleAttempts?q.allowedAttempts:1}</p>{faculty&&<p>Access Code: {q.accessCode||'None'}</p>}<p>Due: {q.due||'—'} | Available: {q.available||'—'} | Until: {q.until||'—'}</p>{faculty?<><button className="wd-qd-primary" onClick={()=>go('preview')}>Preview</button> <button onClick={()=>go('edit')}>Edit</button></>:<>{q.lastAttempt&&<><h3>Last score: {q.lastAttempt.score}/{q.lastAttempt.total}</h3><p>{q.lastAttempt.date}</p>{q.lastAttempt.results.map((r,i)=><p key={r.id} style={{color:r.correct?'green':'red'}}>{r.correct?'✓':'✗'} Question {i+1}: {r.answer}</p>)}</>}<button disabled={(q.lastAttempt?.count||0)>=(q.multipleAttempts?q.allowedAttempts:1)||!!(q.available&&Date.parse(q.available)>Date.now())||!!(q.until&&Date.parse(q.until)<Date.now())} onClick={()=>go('take')}>Take Quiz</button></>}</>}</div>}
function Rich({value,change}:{value:string;change:(s:string)=>void}){
        return <div className="wd-qd-rich">
        <div className="wd-qd-rich-toolbar">{['bold','italic','underline'].map(x=><button type="button" key={x} onMouseDown={e=>{e.preventDefault();document.execCommand(x);}}>{x}</button>)}</div><div className="wd-qd-rich-content" contentEditable suppressContentEditableWarning onBlur={e=>change(e.currentTarget.innerHTML)} dangerouslySetInnerHTML={{__html:value}}/></div>}
function QuestionForm({question:x,change,cancel,save}:{question:Question;change:(q:Question)=>void;cancel:()=>void;save:()=>void}){const patch=(v:Partial<Question>)=>change({...x,...v});return <div className="wd-qd-question-editor"><input placeholder="Question title" value={x.title} onChange={e=>patch({title:e.target.value})}/><select value={x.type} onChange={e=>{const type=e.target.value as Question['type'];patch({type,choices:type==='True/False'?['True','False']:['',''],correct:[]});}}>{['Multiple Choice','True/False','Fill in the Blank'].map(t=><option key={t}>{t}</option>)}</select><label>Points <input type="number" min="0" value={x.points} onChange={e=>patch({points:+e.target.value})}/></label><Rich value={x.text} change={text=>patch({text})}/>{x.type==='Fill in the Blank'?<>{x.correct.map((c,i)=><div key={i}><input value={c} onChange={e=>patch({correct:x.correct.map((v,j)=>j===i?e.target.value:v)})}/><button onClick={()=>patch({correct:x.correct.filter((_,j)=>j!==i)})}>Remove</button></div>)}<button onClick={()=>patch({correct:[...x.correct,'']})}>+ Possible Answer</button></>:<>{x.choices.map((c,i)=><div key={i}><input type="radio" name="correct" checked={x.correct.includes(c)&&c!==''} onChange={()=>patch({correct:[c]})}/><input readOnly={x.type==='True/False'} value={c} onChange={e=>patch({choices:x.choices.map((v,j)=>j===i?e.target.value:v),correct:x.correct.includes(c)?[e.target.value]:x.correct})}/>{x.type==='Multiple Choice'&&<button onClick={()=>patch({choices:x.choices.filter((_,j)=>j!==i),correct:x.correct.filter(v=>v!==c)})}>Remove</button>}</div>)}{x.type==='Multiple Choice'&&<button onClick={()=>patch({choices:[...x.choices,'']})}>+ Answer</button>}</>}<hr/><button onClick={cancel}>Cancel</button> <button onClick={save}>Update Question</button></div>}
