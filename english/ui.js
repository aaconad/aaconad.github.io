"use strict";
const mainView=document.getElementById("main");
function el(tag,text,cls) {
  const node=document.createElement(tag);
  if(text!==undefined && text!==null) node.textContent=text;
  if(cls) node.className=cls;
  return node;
}
function group(cls,...children) {
  const node=el("div",null,cls); node.append(...children.filter(Boolean)); return node;
}
function anchor(label,href,cls="text-link") {
  const node=el("a",label,cls);node.href=href;return node;
}
function action(label,callback,cls="outline") {
  const node=el("button",label,cls);node.type="button";node.addEventListener("click",callback);return node;
}
function notice(message) {
  const node=document.getElementById("status");node.textContent=message;
  clearTimeout(notice.timer);notice.timer=setTimeout(()=>{node.textContent="";},2600);
}
function address(view,params={}) {
  const query=new URLSearchParams();
  for(const [key,value] of Object.entries(params)) if(value) query.set(key,value);
  return "#"+view+(query.size?"?"+query:"");
}
function exerciseAddress(id,params={}) {
  const item=englishCourse.byId.get(id);
  return address("practice",{type:item?.type,...params,id});
}
function pageHeading(title,subtitle,crumb) {
  document.title=title+" · 大学英语";
  const head=el("header",null,"page-head");
  if(crumb) head.append(anchor(crumb[0],crumb[1],"crumb"));
  head.append(el("h1",title,"page-title"));
  if(subtitle) head.append(el("p",subtitle,"measure"));
  return head;
}
function readable(text,origin,cls="readable") {
  const node=el("span",null,cls);node.lang="en";node.dataset.context=text;node.dataset.origin=origin || "";
  const tokens=text.match(/[A-Za-z]+(?:[’'-][A-Za-z]+)*|[^A-Za-z]+/g) || [];
  for(const token of tokens) {
    if(/^[A-Za-z]/.test(token)){
      const word=el("span",token,"lookup-word");word.dataset.word=token;node.append(word);
    } else node.append(token);
  }
  return node;
}
function selectField(label,choices,selected,onChange) {
  const wrapper=el("label",label);const select=el("select");
  select.setAttribute("aria-label",label);
  for(const [value,title] of choices) {const option=el("option",title);option.value=value;select.append(option);}
  select.value=selected;select.onchange=()=>onChange(select.value);wrapper.append(select);return wrapper;
}
function readButton(key) {
  const btn=action("",()=>{englishCourse.markRead(key);refresh();});
  function refresh(){const read=englishCourse.get("read",[]).includes(key);btn.textContent=read?"已读 ✓":"标为已读";btn.setAttribute("aria-pressed",String(read));}
  refresh();return btn;
}
function section(title,right) {
  const header=el("div",null,"section-head");header.append(el("h2",title));if(right)header.append(right);return header;
}
function showChapters() {
  document.title="大学英语 · 题型目录";
  const state=englishCourse.snapshot(),last=englishCourse.get("last",null);
  const hero=el("header",null,"hero hero-layout"),left=el("div"),right=el("div",null,"hero-aside");
  left.append(el("p","大一上学期 · 慢班英语","eyebrow"),el("h1","大学英语"),el("p","按考试题型练习，从一道题积累一个词、一种句法。","hero-copy"));
  const first=last && englishCourse.byId.has(last.id)?exerciseAddress(last.id,{variant:last.variant}):"#chapter/listening";
  left.append(group("actions",anchor(last?"继续上次练习":"从听力开始",first,"primary"),anchor("查看错题","#errors")));
  const num=el("p",String(state.done),"headline-number");num.append(el("span"," / "+englishBank.length+" 题"));
  const bar=el("progress");bar.max=englishBank.length;bar.value=state.done;bar.setAttribute("aria-label","已练习题数");
  right.append(num,el("p","已完成练习","hint"),bar);hero.append(left,right);
  const directory=el("div",null,"chapter-list"),attempts=englishCourse.get("attempts");
  for(const chapter of englishChapters) {
    const items=englishBank.filter(item=>item.type===chapter.id),done=items.filter(item=>attempts[item.id]).length;
    const row=anchor("","#chapter/"+chapter.id,"chapter-row");
    row.append(group("",el("strong",chapter.name),el("small",chapter.summary)),el("span",done+" / "+items.length+"　→","count"));directory.append(row);
  }
  mainView.replaceChildren(hero,section("题型目录"),directory);
}
function showChapter(id) {
  const chapter=englishCourse.chapters.get(id);
  if(!chapter){showChapters();return;}
  const items=englishBank.filter(item=>item.type===id),attempts=englishCourse.get("attempts");
  const unread=items.find(item=>!attempts[item.id]) || items[0];
  const total=items.filter(item=>attempts[item.id]).length;
  const panel=el("section",null,"panel");panel.append(el("h2","解题方法"),el("p",chapter.method),group("actions",anchor("开始练习",exerciseAddress(unread.id),"primary"),readButton("chapter:"+id)));
  const sources=el("div",null,"route-list");
  for(const source of new Set(items.map(item=>item.source))) {
    const set=items.filter(item=>item.source===source);
    sources.append(anchor(englishSources[source]+"　"+set.length+" 题",exerciseAddress(set[0].id,{source})));
  }
  const patterns=el("aside",null,"chapter-side"),rows=el("div",null,"route-list");
  for(const key of chapter.grammar) rows.append(anchor(englishCourse.patterns.get(key).title,"#grammar/"+key));
  patterns.append(el("h2","本章句法"),rows);
  const body=group("",panel,section("按来源练习"),sources);
  mainView.replaceChildren(pageHeading(chapter.name,chapter.summary+"　·　已练 "+total+" / "+items.length+" 题",["← 题型目录","#chapters"]),group("chapter-shell",body,patterns));
}
function showSources() {
  const panel=el("section",null,"panel prose");
  panel.append(el("h2","本机原题"),el("p","三份往年卷的第 36–75 题和两组课堂测验，共 132 题。导入配套 JSON 后，可在「词汇与结构」切换原题与同考点练习。题面保存在这个浏览器，两种版本共用考点进度。","measure"));
  const label=el("label","导入本机原题包","outline"),input=el("input");input.type="file";input.accept=".json,application/json";input.className="sr";label.append(input);
  const status=el("p",Object.keys(englishCourse.get("originals")).length+" 道原题已在本机就绪","hint");status.setAttribute("role","status");
  input.onchange=async()=>{
    try {
      const file=input.files[0];if(!file)return;
      if(file.size>2000000) throw Error();
      const data=JSON.parse(await file.text());
      if(data.format!=="atlas-english-originals" || data.version!==1 || !Array.isArray(data.items)) throw Error();
      const local={};
      for(const item of data.items) {
        if(!item || englishCourse.byId.get(item.id)?.type!=="structure" || local[item.id] || typeof item.stem!=="string" || !item.stem.trim()
          || item.stem.length>3500 || !Array.isArray(item.options) || item.options.length!==4 || !item.options.every(word=>typeof word==="string" && word.length>0 && word.length<500)
          || !Array.isArray(item.answers) || !item.answers.length || !item.answers.every(key=>Number.isInteger(key)&&key>=0&&key<4)
          || typeof item.why!=="string" || item.why.length>2500) throw Error();
        local[item.id]={stem:item.stem,options:item.options,answers:item.answers,why:item.why};
      }
      const count=Object.keys(local).length;if(!count)throw Error();
      const combined={...englishCourse.get("originals"),...local};
      englishCourse.set("originals",combined);englishCourse.set("variant","original");
      status.textContent="已导入 "+count+" 道原题，可进入词汇与结构练习。";
    }catch{status.textContent="无法导入。请选择配套的「慢班英语原题包.json」。";}
    input.value="";
  };
  panel.append(group("actions",label,anchor("进入词汇与结构","#chapter/structure")),status);
  const refs=el("ul",null,"source-list");
  for(const txt of ["2018 级 B 卷、2010–2011 A 卷、2012–2013 试卷及 Unit 4、6 测验逐题对应。选择题答案及解析为本站编校，合理的多解会同时接受。",
    "2024–2025 学年第一学期《大学交际英语3》考试说明用于选词填空、信息匹配和翻译的题型设计。该说明列出听力 35%、阅读 35%、翻译 15%、写作 15%。",
    "课后翻译对应教材第 10、41、72、102、163 页。听力练习按课堂文稿主题改写，配有英语合成录音。写作与口语分别对应往年作文和 2020 级口语话题。",
    "站内英汉释义来自 ECDICT，四级标签沿用该词库。重点短语、句法拆解和例句由本站编写。"]) refs.append(el("li",txt));
  const papers=el("div",null,"route-list");
  for(const [code,paper] of Object.entries(cetPapers)) {
    const download=anchor("下载原卷",paper.file);
    download.download=paper.file;
    const source=anchor("高校来源",paper.source);source.target="_blank";source.rel="noopener";
    const read=anchor(englishSources[code],paper.file);read.target="_blank";read.rel="noopener";
    papers.append(group("paper-links",read,download,source));
  }
  mainView.replaceChildren(pageHeading("资料与本机原题",null,["← 题型目录","#chapters"]),
    group("reading-view",section("四级历年真题"),papers,panel,section("资料出处"),refs));
}
