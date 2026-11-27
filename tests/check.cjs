const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const elements=new Map();const el=s=>{if(!elements.has(s))elements.set(s,{value:'',innerHTML:'',textContent:'',classList:{add(){},remove(){},toggle(){}}});return elements.get(s);};
const local=new Map();const ctx=vm.createContext({console,Date,Math,JSON,Number,String,Array,Object,Map,Set,Blob,URL,document:{querySelector:el,querySelectorAll:()=>[],addEventListener(){}},window:{},location:{hash:''},history:{replaceState(){}},localStorage:{getItem:k=>local.get(k),setItem:(k,v)=>local.set(k,v)},setTimeout:()=>0,clearTimeout(){}});
vm.runInContext(fs.readFileSync('dist/data.js','utf8')+'\n'+fs.readFileSync('dist/app.js','utf8'),ctx);
function run(s){return vm.runInContext(s,ctx);}
assert.equal(run('WORDS.length'),360);
assert.equal(run('WORDS.every((w,i)=>w.id===i+1&&w.en&&w.vi)'),true);
assert.equal(run("WORDS[246].en"),'letter of recommendation');
run("search='trang bi'; view='library'");assert.equal(run('filteredWords()[0].id'),360);
run("search=''; record(WORDS[0],'again')");assert.equal(run('due(WORDS[0])'),false);assert.ok(run('progress(1).due-Date.now()')>590000);assert.equal(run('daily().new.length'),1);
run("record(WORDS[0],'good')");assert.equal(run('daily().new.length'),1);assert.equal(run('daily().reviews'),2);assert.equal(run('progress(1).level'),1);
run("record(WORDS[0],'good');record(WORDS[0],'good')");assert.equal(run('mastered(WORDS[0])'),true);assert.ok(run('progress(1).due-Date.now()')>6.9*86400000);
run('toggleMark(360)');assert.equal(run('marked(WORDS[359])'),true);run("view='saved'");assert.equal(run('filteredWords().length'),1);
assert.equal(run('validState(state)'),true);assert.equal(run("validState({words:{361:{star:true}},days:{}})"),false);assert.equal(run("validState({words:{1:{due:'wrong'}},days:{}})"),false);
run("view='study';startSession('new')");assert.equal(run('session.ids[0]'),2);assert.equal(run('session.ids.length'),10);
el('#quiz-source').value='all';el('#quiz-dir').value='en';run('startQuiz()');assert.equal(run('quiz.items.length'),10);assert.equal(run("quiz.items.every(q=>new Set(q.options.map(w=>w.vi)).size===4)"),true);
run('answerQuiz(quiz.items[0].w.id)');assert.equal(run('quiz.score'),1);run('answerQuiz(quiz.items[0].w.id)');assert.equal(run('quiz.score'),1);
assert.ok(local.has('cumtu-progress-v1'));
console.log('Passed: all 360 records, source anchors, accent-free search, SRS intervals, daily deduplication, mastery, favorites, import validation, session selection, unique quiz options, answer guard and persistence.');
