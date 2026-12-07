"use strict";
const phrases={
  "resort to":"不得已采用；to 是介词，后接名词或动名词。","cater to":"迎合；满足某人的需要。","give rise to":"导致，引起。","date back to":"可追溯到；接过去的时间点。",
  "go back to":"可追溯到；回到。","on the horizon":"即将出现；可望发生。","in advance":"预先，提前。","take advantage of":"利用某机会、资源或条件。",
  "boil down to":"归结为，实质上是。","tap into":"利用已经存在的信息、知识或资源。","cushion the blow":"缓和打击，减轻不利影响。","refrain from":"克制自己不做某事，后接动名词。",
  "set aside":"留出、拨出（金钱或时间）。","look after":"照料；管理。","be limited to":"仅限于，to 后接范围。","be deprived of":"失去；被剥夺。","as long as":"只要；引导条件从句。",
  "work through":"逐步处理、克服（情绪或困难）。","stem from":"起源于，由……引起。","pull over":"车辆靠边停车。","identify with":"认同，对……产生共鸣。",
  "take lightly":"轻视，不认真对待。","be capable of":"有能力做……，后接名词或动名词。","derive from":"源于；从……中获取。","in a way":"在某种程度上。",
  "for effect":"为了产生某种效果。","equate with":"等同于，与……相当。","set up":"建立；安排；set someone up for 表示为某人创造条件。","rely on":"依靠，依赖。",
  "put pressure on":"给……造成压力。","come under the spotlight":"受到公众关注。","in turn":"依次；转而。","rather than":"而非；用于对比两种可能。"
};
const cetFocus=["access","anxiety","appeal","assume","capacity","circumstance","claim","commitment","community","consciousness","contrast","convince","derive","discipline","distinguish","economic","effective","evidence","expand","expert","flexible","focus","function","grant","impact","income","individual","influence","maintain","obtain","opportunity","perspective","potential","pressure","previous","promote","purchase","recover","reflect","region","regret","resource","response","restrict","significant","source","specific","structure","survey","transfer","transport","unique","vision"];
const dialog=document.getElementById("dictionary"),lookupInput=document.getElementById("lookup-input"),lookupResult=document.getElementById("lookup-result");
let lexiconPromise=null,lookupContext={origin:"",context:""},lookupRevision=0;
function lexicon() {
  if(!lexiconPromise) lexiconPromise=fetch("lexicon.json").then(response=>{if(!response.ok)throw Error();return response.json();}).catch(error=>{lexiconPromise=null;throw error;});
  return lexiconPromise;
}
function safeWord(text) {return text.trim().toLowerCase().replace(/’/g,"'").replace(/^[^a-z]+|[^a-z]+$/g,"").replace(/\s+/g," ");}
function saveWord(word,meaning) {
  const old=englishCourse.get("words")[word];
  if(!old) englishCourse.put("words",word,{meaning,origin:lookupContext.origin,context:lookupContext.context.slice(0,1800),known:false});
  notice("已加入生词本");
}
function wordSaveControl(word,meaning) {
  return englishCourse.get("words")[word]?el("span","已在生词本","hint"):action("加入生词本",event=>{
    saveWord(word,meaning);event.currentTarget.replaceWith(el("span","已在生词本","hint"));
  },"primary");
}
async function findWord(value) {
  const version=++lookupRevision,query=safeWord(value);
  if(!query){lookupResult.replaceChildren(el("p","输入英文；也可点题干或阅读材料中的单词。","hint"));return;}
  lookupResult.replaceChildren(el("p","正在查词…","hint"));
  let dictionary;
  try{dictionary=await lexicon();}catch{if(version===lookupRevision)lookupResult.replaceChildren(el("p","词库暂时无法加载。","hint"),action("重试",()=>findWord(value)));return;}
  if(version!==lookupRevision)return;
  const allowed=englishCourse.validWord(query);
  if(!allowed){lookupResult.replaceChildren(el("p","请输入一个英文单词或短语。","hint"));return;}
  const base=Object.hasOwn(dictionary.forms,query)?dictionary.forms[query]:query;
  const key=Object.hasOwn(dictionary.words,base)?base:query;
  const record=Object.hasOwn(dictionary.words,key)?dictionary.words[key]:null;
  const meaning=Object.hasOwn(phrases,query)?phrases[query]:record?.[1];
  lookupResult.replaceChildren();
  if(meaning) {
    const word=Object.hasOwn(phrases,query)?query:key;
    lookupResult.append(el("h3",word,"dict-word"),el("p",[query!==word?"词形 "+query:"",record?.[0]?"/"+record[0]+"/":"",record?.[2]?"四级":""].filter(Boolean).join("　"),"hint"),el("p",meaning,"dict-sense"));
    if(lookupContext.context) lookupResult.append(el("p",lookupContext.context,"context-line"));
    lookupResult.append(group("actions",wordSaveControl(word,meaning)));return;
  }
  const stored=englishCourse.get("words")[query];
  if(stored){lookupResult.append(el("h3",query,"dict-word"),el("p",stored.meaning),el("p","我的释义 · 已在生词本","hint"));return;}
  const wrapper=el("div"),meaningInput=el("input");meaningInput.type="text";meaningInput.maxLength=300;meaningInput.placeholder="添加自己的中文释义";meaningInput.setAttribute("aria-label","自定义词义");
  wrapper.append(el("p","词库未收录「"+query+"」。可填入自己的释义。","hint"),group("actions",meaningInput,action("保存到生词本",()=>{
    if(!meaningInput.value.trim()){meaningInput.focus();return;}saveWord(query,meaningInput.value.trim());findWord(query);
  })));
  const matches=Object.keys(dictionary.words).filter(word=>word.startsWith(query) && word!==query).slice(0,4);
  if(matches.length)wrapper.append(group("actions",...matches.map(word=>action(word,()=>{lookupInput.value=word;findWord(word);},"pill"))));
  lookupResult.append(wrapper);
}
function openLookup(value="",origin="",context="") {
  lookupContext={origin,context};lookupInput.value=value;
  if(!dialog.open)dialog.showModal();
  lookupInput.focus();lookupInput.select();findWord(value);
}
function closeLookup(){dialog.close();if(location.hash.startsWith("#words"))showWords(new URLSearchParams(location.hash.split("?")[1]));}
document.getElementById("lookup-open").onclick=()=>openLookup();
document.getElementById("lookup-close").onclick=closeLookup;
document.getElementById("lookup-form").onsubmit=event=>{event.preventDefault();findWord(lookupInput.value);};
dialog.addEventListener("click",event=>{if(event.target===dialog && (event.clientX<dialog.getBoundingClientRect().left || event.clientX>dialog.getBoundingClientRect().right || event.clientY<dialog.getBoundingClientRect().top || event.clientY>dialog.getBoundingClientRect().bottom))closeLookup();});
mainView.addEventListener("click",event=>{
  const word=event.target.closest("[data-word]");
  if(!word || window.getSelection()?.toString().trim())return;
  const context=word.closest("[data-context]");openLookup(word.dataset.word,context.dataset.origin,context.dataset.context);
});
mainView.addEventListener("dblclick",event=>{
  const selection=window.getSelection()?.toString().trim(),context=event.target.closest("[data-context]");
  if(selection && context && englishCourse.validWord(safeWord(selection)))openLookup(selection,context.dataset.origin,context.dataset.context);
});
function originLink(id) {
  const item=englishCourse.byId.get(id);
  if(item)return anchor("回到题目 · "+sourceLabel(item),exerciseAddress(id));
  const pattern=englishCourse.patterns.get(id);
  if(pattern)return anchor("回到句法 · "+pattern.title,"#grammar/"+id);
  return null;
}
function showWords(params) {
  const mode=params.get("show") || "all",words=englishCourse.get("words"),entries=Object.entries(words);
  const page=el("div",null,"notes-wrap");
  page.append(pageHeading("生词本",entries.length+" 个生词 · "+entries.filter(([,entry])=>entry.known).length+" 个已记住"));
  const lookup=action("快捷查词",()=>openLookup(),"primary");
  page.append(group("actions",lookup,anchor("四级题内词表","#cet","outline")));
  const unseen=entries.filter(([,entry])=>!entry.known);
  if(unseen.length)page.append(anchor("用词卡复习 · "+unseen.length+" 词","#cards"));
  const strip=el("div",null,"tabstrip");
  for(const [key,name] of [["all","全部"],["learning","待复习"],["known","已记住"]]){
    const tab=anchor(name,address("words",{show:key}),"pill");if(key===mode)tab.setAttribute("aria-current","page");strip.append(tab);
  }
  page.append(strip);
  const list=entries.filter(([,entry])=>mode==="all" || (mode==="known"?entry.known:!entry.known));
  if(!list.length)page.append(el("p",entries.length?"当前分类没有单词。":"点题干、文稿或句法例句中的英文，查到释义后即可加入生词本。","empty"));
  for(const [word,entry] of list.reverse()) {
    const row=el("article",null,"entry"),title=action(word,()=>openLookup(word,entry.origin,entry.context),"text-link");
    const strong=el("strong");strong.append(title);title.style.fontSize="inherit";
    row.append(group("entry-top",strong,el("span",entry.known?"已记住":"待复习","hint")),el("p",entry.meaning));
    if(entry.context)row.append(el("blockquote",entry.context));
    row.append(group("actions",originLink(entry.origin),action(entry.known?"重新复习":"标为记住",()=>{
      englishCourse.put("words",word,{...englishCourse.get("words")[word],known:!entry.known});showWords(params);
    },"text-link"),action("移除",()=>{englishCourse.put("words",word,null);showWords(params);},"text-link")));
    page.append(row);
  }
  mainView.replaceChildren(page);
}
function showCards() {
  const pending=Object.entries(englishCourse.get("words")).filter(([,entry])=>!entry.known).reverse();let index=0,remembered=0;
  const page=el("div",null,"notes-wrap");mainView.replaceChildren(page);
  function draw() {
    page.replaceChildren(pageHeading("词卡复习",null,["← 生词本","#words"]));
    if(index>=pending.length) {page.append(el("p","本轮已复习 "+pending.length+" 词，记住 "+remembered+" 词。","empty"),anchor("回到生词本","#words","primary"));return;}
    const [word,entry]=pending[index],card=el("div",null,"flash");
    card.append(el("p",(index+1)+" / "+pending.length,"hint"),el("h2",word,"big"));
    if(entry.context)card.append(el("p",entry.context,"context-line"));
    const controls=group("actions");controls.append(action("显示释义",()=>{
      controls.before(el("p",entry.meaning));
      controls.replaceChildren(action("记住了",()=>{englishCourse.put("words",word,{...entry,known:true});remembered++;index++;draw();},"primary"),action("还不熟",()=>{index++;draw();}));
    },"primary"));card.append(controls,studyAsk.control({topic:"大学英语 · 词卡复习",question:word,
      material:entry.context,instruction:"请结合语境解释这个词，标注美式发音，给出一个自然的例句。"},"text-link"));page.append(card);
  }draw();
}
async function showCet() {
  const page=el("div",null,"notes-wrap");
  page.append(pageHeading("四级词汇",null,["← 生词本","#words"]));mainView.replaceChildren(page);
  let data;try{data=await lexicon();}catch{page.append(el("p","词库暂时无法加载。"),action("重试",showCet));return;}
  if(!page.isConnected)return;
  const form=el("form",null,"inline-form"),input=el("input");input.type="search";input.placeholder="在四级词库中搜索";input.setAttribute("aria-label","搜索四级词汇");
  const list=el("div"),count=el("p",null,"hint");
  let visible=20;
  function render() {
    const term=safeWord(input.value);
    const keys=term?Object.keys(data.words).filter(word=>data.words[word][2]&&word.includes(term)):cetFocus.filter(word=>data.words[word]?.[2]);
    count.textContent=term?"匹配 "+keys.length+" 个四级词":"先复习题内重点词；搜索覆盖词库中标注四级的 "+Object.values(data.words).filter(entry=>entry[2]).length+" 个词。";
    list.replaceChildren();
    for(const key of keys.slice(0,visible)){
      const matching=englishBank.find(item=>new RegExp("\\b"+key+"\\b","i").test([item.stem,...(item.options || [])].join(" ")));
      const row=el("div",null,"entry");
      row.append(group("entry-top",el("strong",key),action("查词与收藏",()=>openLookup(key,matching?.id || "",matching?.stem || ""),"text-link")),el("p",data.words[key][1],"hint"));
      list.append(row);
    }
    if(!keys.length)list.append(el("p","没有匹配的四级词。","empty"));
    if(keys.length>visible)list.append(action("显示更多",()=>{visible+=20;render();}));
  }
  form.onsubmit=event=>{event.preventDefault();render();};input.oninput=()=>{visible=20;render();};
  form.append(input);page.append(form,count,list);render();
}
function showGrammar(id) {
  const item=englishCourse.patterns.get(id);if(!item){showNotes(new URLSearchParams());return;}
  const saved=englishCourse.get("grammar")[id];
  const page=el("div",null,"reading-view"),paper=el("article",null,"paper prose");
  page.append(pageHeading(item.title,null,["← 句法笔记","#notes"]));
  const chunks=el("dl",null,"analysis-pieces");
  for(const [role,text] of item.segments)chunks.append(group("",el("dt",role),el("dd",text)));
  paper.append(group("prompt",readable(item.example,id,"")),el("p",item.meaning,"muted"),el("h3","拆句"),chunks,el("h3","怎样判断"),el("p",item.rule),el("h3","容易误读的地方"),el("p",item.pitfall),el("h3","换一句试试"),group("example",readable(item.transfer,id)));
  const controls=group("actions",readButton("grammar:"+id),anchor("做一道对应题",exerciseAddress(item.question)));
  controls.prepend(action(saved?"移出笔记":"收藏句法",()=>{
    if(saved && saved.note && !window.confirm("移出后会删除你为这条例句写的笔记。继续吗？"))return;
    englishCourse.put("grammar",id,saved?null:{note:""});showGrammar(id);
  },"primary"));paper.append(controls);
  if(saved) {
    const label=el("label","我的造句与笔记"),area=el("textarea");area.rows=3;area.maxLength=3500;area.placeholder="仿写一句，或记下容易看错的地方……";area.value=saved.note;
    area.oninput=()=>englishCourse.put("grammar",id,{note:area.value});label.append(area);paper.append(group("subtools",label,el("p","输入时自动保存","hint")));
  }
  page.append(paper);mainView.replaceChildren(page);
}
function showNotes(params) {
  const saved=englishCourse.get("grammar"),only=params.get("show")==="saved";
  const page=el("div",null,"notes-wrap");
  page.append(pageHeading("句法笔记",englishGrammar.length+" 个拆句示例 · 已收藏 "+Object.keys(saved).length+" 条"));
  page.append(group("tabstrip",anchor("全部例句","#notes",only?"pill":"primary"),anchor("我的收藏","#notes?show=saved",only?"primary":"pill")));
  for(const pattern of englishGrammar.filter(item=>!only || saved[item.id])) {
    const row=el("article",null,"entry");
    row.append(group("entry-top",anchor(pattern.title,"#grammar/"+pattern.id,""),el("small",saved[pattern.id]?"已收藏":"")),el("p",pattern.example,"example"));
    if(saved[pattern.id]?.note)row.append(el("blockquote",saved[pattern.id].note));page.append(row);
  }
  if(only && !Object.keys(saved).length)page.append(el("p","打开例句，点「收藏句法」即可在此积累自己的造句。","empty"));
  mainView.replaceChildren(page);
}
function showErrors(params) {
  const marks=englishCourse.get("exercise-marks"),state=englishCourse.snapshot(),type=params.get("type") || "";
  const items=state.wrong.filter(item=>!type || item.type===type).sort((first,second)=>marks[second.id].wrongAt-marks[first.id].wrongAt);
  const page=el("div",null,"notes-wrap");page.append(pageHeading("英语错题本",items.length+" 道待重做"),
    group("filterbar",selectField("题型",[["","全部题型"],...englishChapters.map(chapter=>[chapter.id,chapter.name])],type,value=>{location.hash=address("errors",{type:value});})));
  for(const item of items){
    const mark=marks[item.id],row=el("article",null,"entry");
    const original=mark.variant==="original"?englishCourse.get("originals")[item.id]:null;
    const present=original?{...item,...original}:item;
    const redo=exerciseAddress(item.id,{scope:"wrong",variant:mark.variant});
    row.append(el("small",englishCourse.chapters.get(item.type).name+" · "+sourceLabel(item)+(mark.reason?" · "+mark.reason:"")),
      anchor(present.stem,redo,""),group("actions",anchor("重做 →",redo),askEnglish(present,original?"original":"study")));
    page.append(row);
  }
  if(!items.length)page.append(el("p","这里没有待重做的题目。客观题答错后会自动收录，翻译、写作和口语可在对照参考后自评。","empty"),anchor("回到题型目录","#chapters","primary"));
  mainView.replaceChildren(page);
}
