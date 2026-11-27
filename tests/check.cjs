const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const elements=new Map();const el=s=>{if(!elements.has(s))elements.set(s,{value:'',innerHTML:'',textContent:'',focus(){},classList:{add(){},remove(){},toggle(){}}});return elements.get(s);};
const local=new Map();const ctx=vm.createContext({console,Date,Math,JSON,Number,String,Array,Object,Map,Set,Blob,URL,document:{querySelector:el,querySelectorAll:()=>[],addEventListener(){}},window:{},location:{hash:''},history:{replaceState(){}},localStorage:{getItem:k=>local.get(k),setItem:(k,v)=>local.set(k,v)},setTimeout:()=>0,clearTimeout(){}});
vm.runInContext(fs.readFileSync('dist/data.js','utf8')+'\n'+fs.readFileSync('dist/practice.js','utf8')+'\n'+fs.readFileSync('dist/app.js','utf8'),ctx);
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

// Two-way typing accepts formatting variations and defined alternatives, never near-miss spelling.
assert.equal(run("isTypedCorrect(WORDS[0], 'en', '  WORRY   ABOUT! ')"), true);
assert.equal(run("isTypedCorrect(WORDS[0], 'en', 'wory about')"), false);
assert.equal(run("isTypedCorrect(WORDS[0], 'vi', 'lo lang ve')"), true);
assert.equal(run("isTypedCorrect(WORDS[96], 'vi', 'giải quyết')"), true);
assert.equal(run("isTypedCorrect(WORDS[158], 'en', 'get used to + noun')"), true);
assert.equal(run("isTypedCorrect(WORDS[0], 'en', '')"), false);
run("typing={items:[WORDS[0]],index:0,score:0,dir:'vi-en',answers:[],draft:'worry about',hint:false,result:null};submitTyping();submitTyping()");
assert.equal(run('typing.score'),1);run('nextTyping()');assert.equal(run('typing.answers[0].correct'),true);
run("typing={items:[WORDS[0]],index:0,score:0,dir:'en-vi',answers:[],draft:'lo lang ve',hint:true,result:null};submitTyping();nextTyping()");
assert.equal(run('typing.score'),0);assert.equal(run('typing.answers[0].correct'),false);
run("typing={items:[WORDS[0]],index:0,score:0,dir:'en-vi',answers:[],draft:'sợ hãi về',hint:false,result:null};submitTyping();acceptTyping();acceptTyping()");
assert.equal(run('typing.score'),1);
run("typing={items:[WORDS[0]],index:0,score:0,dir:'vi-en',answers:[],draft:'',hint:false,result:null};submitTyping(true);acceptTyping()");assert.equal(run('typing.score'),0);
for(let i=0;i<20;i++){run('var pairs=uniquePairs(WORDS,8)');assert.equal(run('pairs.length'),8);assert.equal(run("new Set(pairs.map(w=>cleanAnswer(w.en,'en'))).size"),8);assert.equal(run("new Set(pairs.map(w=>cleanAnswer(w.vi,'vi'))).size"),8);}
run("matching={items:WORDS.slice(0,2),right:WORDS.slice(0,2),matched:[],selected:null,mistakes:0,wrong:null,started:Date.now(),finished:null,message:''};attemptMatch(1,2)");assert.equal(run('matching.mistakes'),1);assert.equal(run('matching.matched.length'),0);
run('attemptMatch(1,1);attemptMatch(1,1)');assert.equal(run('matching.matched.length'),1);run('attemptMatch(2,2)');assert.equal(run('matching.matched.length'),2);assert.equal(run('typeof matching.finished'), 'number');
assert.equal(run('attemptMatch(999,999)'),false);
console.log('Passed: typing directions, normalization, aliases, scoring guards, hints, reveal/self-review, unambiguous matching rounds, mistakes, duplicate-drop guard, and completion.');
