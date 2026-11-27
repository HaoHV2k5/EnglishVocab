const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const elements=new Map();const el=s=>{if(!elements.has(s))elements.set(s,{value:'',innerHTML:'',textContent:'',options:[{},{},{}],focus(){},classList:{add(){},remove(){},toggle(){}}});return elements.get(s);};
const local=new Map();const ctx=vm.createContext({console,Date,Math,JSON,Number,String,Array,Object,Map,Set,Blob,URL,document:{querySelector:el,querySelectorAll:()=>[],addEventListener(){}},window:{},location:{hash:''},history:{replaceState(){}},localStorage:{getItem:k=>local.get(k),setItem:(k,v)=>local.set(k,v)},setTimeout:()=>0,clearTimeout(){}});
vm.runInContext(fs.readFileSync('dist/data.js','utf8')+'\n'+fs.readFileSync('dist/vocabulary700.js','utf8')+'\n'+fs.readFileSync('dist/practice.js','utf8')+'\n'+fs.readFileSync('dist/app.js','utf8'),ctx);
function run(s){return vm.runInContext(s,ctx);}
assert.equal(run('WORDS.length'),1043);
assert.equal(run('SOURCE_WORDS.length'),1060);
run("changeDeck('phrases360')");
assert.equal(run('SOURCE_WORDS.every((w,i)=>w.id===i+1&&w.en&&w.vi)'),true);
assert.equal(run("SOURCE_WORDS[246].en"),'letter of recommendation');
run("search='trang bi'; view='library'");assert.equal(run('filteredWords()[0].id'),360);
run("search=''; record(SOURCE_WORDS[0],'again')");assert.equal(run('due(SOURCE_WORDS[0])'),false);assert.ok(run('progress(1).due-Date.now()')>590000);assert.equal(run('daily().new.length'),1);
run("record(SOURCE_WORDS[0],'good')");assert.equal(run('daily().new.length'),1);assert.equal(run('daily().reviews'),2);assert.equal(run('progress(1).level'),1);
run("record(SOURCE_WORDS[0],'good');record(SOURCE_WORDS[0],'good')");assert.equal(run('mastered(SOURCE_WORDS[0])'),true);assert.ok(run('progress(1).due-Date.now()')>6.9*86400000);
run('toggleMark(360)');assert.equal(run('marked(SOURCE_WORDS[359])'),true);run("view='saved'");assert.equal(run('filteredWords().length'),1);
assert.equal(run('validState(state)'),true);assert.equal(run("validState({words:{1061:{star:true}},days:{}})"),false);assert.equal(run("validState({words:{1:{due:'wrong'}},days:{}})"),false);
run("view='study';startSession('new')");assert.equal(run('session.ids[0]'),2);assert.equal(run('session.ids.length'),10);
el('#quiz-source').value='all';el('#quiz-dir').value='en';run('startQuiz()');assert.equal(run('quiz.items.length'),10);assert.equal(run("quiz.items.every(q=>new Set(q.options.map(w=>w.vi)).size===4)"),true);
run('answerQuiz(quiz.items[0].w.id)');assert.equal(run('quiz.score'),1);run('answerQuiz(quiz.items[0].w.id)');assert.equal(run('quiz.score'),1);
assert.ok(local.has('cumtu-progress-v1'));
console.log('Passed: all 360 records, source anchors, accent-free search, SRS intervals, daily deduplication, mastery, favorites, import validation, session selection, unique quiz options, answer guard and persistence.');

// Two-way typing accepts formatting variations and defined alternatives, never near-miss spelling.
assert.equal(run("isTypedCorrect(SOURCE_WORDS[0], 'en', '  WORRY   ABOUT! ')"), true);
assert.equal(run("isTypedCorrect(SOURCE_WORDS[0], 'en', 'wory about')"), false);
assert.equal(run("isTypedCorrect(SOURCE_WORDS[0], 'vi', 'lo lang ve')"), true);
assert.equal(run("isTypedCorrect(SOURCE_WORDS[96], 'vi', 'giải quyết')"), true);
assert.equal(run("isTypedCorrect(SOURCE_WORDS[158], 'en', 'get used to + noun')"), true);
assert.equal(run("isTypedCorrect(SOURCE_WORDS[0], 'en', '')"), false);
run("typing={items:[SOURCE_WORDS[0]],index:0,score:0,dir:'vi-en',answers:[],draft:'worry about',hint:false,result:null};submitTyping();submitTyping()");
assert.equal(run('typing.score'),1);run('nextTyping()');assert.equal(run('typing.answers[0].correct'),true);
run("typing={items:[SOURCE_WORDS[0]],index:0,score:0,dir:'en-vi',answers:[],draft:'lo lang ve',hint:true,result:null};submitTyping();nextTyping()");
assert.equal(run('typing.score'),0);assert.equal(run('typing.answers[0].correct'),false);
run("typing={items:[SOURCE_WORDS[0]],index:0,score:0,dir:'en-vi',answers:[],draft:'sợ hãi về',hint:false,result:null};submitTyping();acceptTyping();acceptTyping()");
assert.equal(run('typing.score'),1);
run("typing={items:[SOURCE_WORDS[0]],index:0,score:0,dir:'vi-en',answers:[],draft:'',hint:false,result:null};submitTyping(true);acceptTyping()");assert.equal(run('typing.score'),0);
for(let i=0;i<20;i++){run('var pairs=uniquePairs(WORDS,8)');assert.equal(run('pairs.length'),8);assert.equal(run("new Set(pairs.map(w=>cleanAnswer(w.en,'en'))).size"),8);assert.equal(run("new Set(pairs.map(w=>cleanAnswer(w.vi,'vi'))).size"),8);}
run("matching={items:WORDS.slice(0,2),right:WORDS.slice(0,2),matched:[],selected:null,mistakes:0,wrong:null,started:Date.now(),finished:null,message:''};attemptMatch(1,2)");assert.equal(run('matching.mistakes'),1);assert.equal(run('matching.matched.length'),0);
run('attemptMatch(1,1);attemptMatch(1,1)');assert.equal(run('matching.matched.length'),1);run('attemptMatch(2,2)');assert.equal(run('matching.matched.length'),2);assert.equal(run('typeof matching.finished'), 'number');
assert.equal(run('attemptMatch(999,999)'),false);
console.log('Passed: typing directions, normalization, aliases, scoring guards, hints, reveal/self-review, unambiguous matching rounds, mistakes, duplicate-drop guard, and completion.');

assert.equal(run('VOCABULARY_PAGES.length'),14);
assert.equal(run("VOCABULARY_PAGES.every(page=>page.split('\\n').length===50)"),true);
assert.equal(run('NEW_VOCABULARY.length'),700);
assert.equal(run('new Set(NEW_VOCABULARY.map(w=>w.en)).size'),698);
assert.equal(run('NEW_VOCABULARY.every((w,i)=>w.id===361+i&&w.sourceNumber===i+1&&w.page===Math.floor(i/50)+1&&w.row===i%50+1&&w.en&&w.vi&&w.pos)'),true);
const anchors=[['heavy-duty','congestion'],['exhibition','fragile'],['housekeeping','approach'],['wary','dimension'],['on the right foot','work environment'],['compact','unload'],['getaway','scramble'],['densely','homey'],['boast','right'],['revenue','stimulating'],['tryout','streamer'],['beverage','disinfection'],['come with','referee'],['commemorate','on board']];
anchors.forEach(([first,last],p)=>{assert.equal(run(`NEW_VOCABULARY[${p*50}].en`),first);assert.equal(run(`NEW_VOCABULARY[${p*50+49}].en`),last);});
run("changeDeck('vocabulary700')");assert.equal(run('activeWords().length'),698);assert.equal(run('session.ids[0]'),361);
assert.equal(run("practicePool('all').every(w=>w.decks.includes('vocabulary700'))"),true);
run("view='library';search='700'");assert.equal(run('filteredWords()[0].en'),'on board');
run("search='ensemble'");assert.equal(run('filteredWords()[0].vi'),'nhóm nhạc, đoàn biểu diễn');
run("state.words[1060]={star:true,reviews:1,due:Date.now()+DAY,level:1};state.days[dateKey()].new.push(1060)");assert.equal(run('validState(state)'),true);
run("changeDeck('phrases360')");assert.equal(run('progress(1).reviews'),4);assert.equal(run('activeWords().length'),348);
run("changeDeck('all')");assert.equal(run('activeWords().length'),1043);
console.log('Passed: 14 × 50 records, 700 source positions, 698 distinct headwords, all page boundaries, 1060 stable IDs, deck isolation, corrected rows, old progress and expanded backup validation.');

assert.equal(run('DUPLICATE_GROUPS.length'),17);
assert.equal(run('new Set(WORDS.map(duplicateKey)).size'),1043);
run("var legacy={words:{12:{reviews:2,level:1,due:2000,star:false},291:{reviews:3,level:4,due:1000,star:true}},days:{'2026-11-28':{new:[12,291],reviews:5}}};var merged=mergeProgress(legacy)");
assert.equal(run('merged.words[12].reviews'),5);assert.equal(run('merged.words[12].star'),true);assert.equal(run('merged.words[12].due'),1000);assert.equal(run('merged.words[12].level'),4);assert.equal(run("merged.days['2026-11-28'].new.length"),1);assert.equal(run('Object.keys(merged.words).length'),1);
assert.equal(run('JSON.stringify(mergeProgress(merged))===JSON.stringify(merged)'),true);
assert.equal(run("WORDS.filter(w=>w.en==='set up').length"),2);
assert.equal(run("WORDS.find(w=>w.en==='work environment').decks.length"),2);
console.log('Passed: 17 duplicate pairs merged into 1043 cards; different meanings kept; canonical IDs, star/review merge, earliest due date, daily deduplication, idempotent migration and cross-deck visibility.');
