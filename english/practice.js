"use strict";
function listeningControls(material) {
  const current=mainView.querySelector(".listening-controls");
  if(current?.dataset.material===material) return current;
  const player=el("audio");
  player.controls=true;player.preload="metadata";player.src="audio/"+material+".wav";
  player.setAttribute("aria-label","英语练习录音");
  const speed=selectField("播放速度",[["0.85","0.85×"],["1","1×"],["1.15","1.15×"],["1.3","1.3×"]],
    String(englishCourse.get("audio-rate",1)),value=>{
      player.defaultPlaybackRate=player.playbackRate=Number(value);englishCourse.set("audio-rate",player.playbackRate);
    });
  player.defaultPlaybackRate=player.playbackRate=Number(speed.querySelector("select").value) || 1;
  const controls=group("listening-controls",player,speed);controls.dataset.material=material;
  return controls;
}
function makeMaterial(item) {
  if (!item.material) return null;
  const lines=englishTexts[item.material],box=el("div");
  const material=el("details",null,"passage");
  const listening=item.type==="listening";
  if(listening) {
    const voices=new Set(englishListening[item.material].map(turn=>turn.voice));
    box.append(listeningControls(item.material),el("p",voices.size>1?"美音 · 男女对话":"美音 · 独白","hint"));
  }
  material.open=!listening;
  material.append(el("summary",listening?"听后核对文稿":"阅读材料"));
  for(const line of lines) {
    const row=el("p");
    if(item.type==="bank") {
      for(const part of line.split(/(\[\d+\])/g)) {
        if(/^\[\d+\]$/.test(part)) row.append(el("span",part,part==="["+item.number+"]"?"blank":"muted"));
        else row.append(readable(part,item.id));
      }
    } else row.append(readable(line,item.id));
    material.append(row);
  }
  box.append(material);return box;
}
function showPractice(params) {
  const explicit=englishCourse.byId.get(params.get("id"));
  const type=params.get("type") || explicit?.type || "structure",chapter=englishCourse.chapters.get(type);
  if(!chapter){mainView.querySelector("audio")?.pause();showChapters();return;}
  const items=englishBank.filter(item=>item.type===type),sources=[...new Set(items.map(item=>item.source))];
  const source=sources.includes(params.get("source"))?params.get("source"):"";
  const scope=params.get("scope") || "",marks=englishCourse.get("exercise-marks"),attempts=englishCourse.get("attempts");
  const only=items.filter(item=>(!source || item.source===source) && (!scope || (scope==="wrong"?marks[item.id]?.wrong:scope==="new"?!attempts[item.id]:true)));
  const originals=type==="structure"?englishCourse.get("originals"):{};
  const requestedVariant=params.get("variant") || englishCourse.get("variant","study");
  const item=only.find(item=>item.id===explicit?.id) || only[0];
  const previous=mainView.querySelector(".listening-controls");
  if(previous && previous.dataset.material!==item?.material) previous.querySelector("audio").pause();
  const variant=requestedVariant==="original" && item && originals[item.id]?"original":"study";
  const filters={type,source,scope,variant:type==="structure"?variant:""};
  const gotoFilter=values=>{location.hash=address("practice",{...filters,...values});};
  const toolbar=group("filterbar",
    selectField("来源",[["","全部来源"],...sources.map(code=>[code,englishSources[code]])],source,value=>gotoFilter({source:value})),
    selectField("范围",[["","全部题目"],["new","未练"],["wrong","待重做"]],scope,value=>gotoFilter({scope:value})));
  if(type==="structure" && Object.keys(originals).length) toolbar.append(selectField("题面",[["study","同考点练习"],["original","本机原题"]],variant,value=>{
    englishCourse.set("variant",value);gotoFilter({variant:value,id:item?.id});
  }));
  const container=el("div",null,"practice-wrap");container.append(pageHeading(chapter.name,null,["← 本章方法","#chapter/"+type]),toolbar);
  if(!item) {
    container.append(el("p",scope==="wrong"?"这一范围的错题已清空。":"这个范围暂时没有题目。","empty"),anchor("查看本章全部题目",address("practice",{type}),"outline"));
    mainView.replaceChildren(container);return;
  }
  const pos=only.indexOf(item),present=variant==="original"?{...item,...originals[item.id]}:item;
  history.replaceState(null,"",exerciseAddress(item.id,filters));
  englishCourse.set("last",{id:item.id,variant});
  const jump=selectField("跳题",only.map((current,index)=>[current.id,(index+1)+" / "+only.length+"　"+(current.type==="structure"?englishSources[current.source]+" · "+current.number:(current.part || current.number))]),item.id,id=>gotoFilter({id}));
  toolbar.append(jump);
  const card=el("article",null,"question"),paper=cetPapers[item.source];
  const category=englishCategory(item,variant);
  const meta=group("question-meta",el("p",sourceLabel(item)+(item.source==="workshop"?"":"　·　"+category),"source"));
  if(paper) {
    const page=item.type==="reading"?6:item.type==="translation"?8:1;
    const original=anchor("查看对应原卷",paper.file+"#page="+page);
    original.target="_blank";original.rel="noopener";meta.append(original);
  }
  meta.append(askEnglish(present,variant));card.append(meta);
  const material=makeMaterial(item);if(material)card.append(material);
  const prompt=el("h2",null,"prompt");
  if(/[a-z]/i.test(present.stem)) prompt.append(readable(present.stem,item.id,""));
  else prompt.textContent=present.stem;
  card.append(prompt);
  const feedback=el("div");feedback.setAttribute("aria-live","polite");
  const buttons=group("actions"),reasonBox=el("div",null,"recent-result");
  let selected=null,locked=false;
  function reasonField() {
    reasonBox.replaceChildren();
    const mark=englishCourse.get("exercise-marks")[item.id];
    if(mark?.wrong) reasonBox.append(selectField("记录错因",[["","选择错因"],...["词义混淆","固定搭配","句法判断","漏听信息","定位失误","表达不全"].map(value=>[value,value])],mark.reason || "",reason=>{
      const current=englishCourse.get("exercise-marks")[item.id];
      if(current?.wrong) englishCourse.put("exercise-marks",item.id,{...current,reason});notice("错因已保存");
    }));
  }
  function result(correct) {
    englishCourse.markAnswer(item.id,variant,correct,selected);
    feedback.className="feedback"+(correct?"":" incorrect");
    const title=el("h3",correct?"已掌握":"已加入错题本");
    feedback.replaceChildren(title);
    if(present.options) {
      const keys=present.answers.map(index=>String.fromCharCode(65+index)+" · "+present.options[index]).join(" / ");
      feedback.append(el("p","参考答案　"+keys));
    }
    feedback.append(el("p",present.why));
    reasonField();
  }
  if(present.options) {
    const choices=el("div",null,"option-list"+(present.options.length>6?" word-bank":""));
    const submit=action("提交答案",()=>{
      if(selected===null || locked)return;
      locked=true;
      [...choices.children].forEach((button,index)=>{
        button.disabled=true;
        if(present.answers.includes(index))button.dataset.result="correct";
        else if(index===selected)button.dataset.result="wrong";
      });
      result(present.answers.includes(selected));
      buttons.replaceChildren(action("重新作答",()=>showPractice(new URLSearchParams({...filters,id:item.id}))));
    },"primary");
    submit.disabled=true;
    present.options.forEach((option,index)=>{
      const button=action("",()=>{
        if(locked)return;
        selected=index;submit.disabled=false;
        [...choices.children].forEach((child,number)=>child.setAttribute("aria-pressed",String(number===index)));
      },"option");
      button.setAttribute("aria-pressed","false");
      button.append(el("span",String.fromCharCode(65+index),"letter"),el("span",option));
      choices.append(button);
    });
    buttons.append(submit);card.append(choices,buttons,feedback,reasonBox);
    const previously=attempts[item.id]?.[variant];
    if(previously) card.append(el("p",previously.correct?"上次作答已掌握，可再次练习。":"上次作答待重做。","hint recent-result"));
  } else {
    const draft=el("textarea",null,"draft");draft.rows=item.type==="writing"?7:4;draft.maxLength=40000;
    draft.setAttribute("aria-label",item.type==="speaking"?"口语提纲":"我的作答");draft.placeholder=item.type==="speaking"?"写下关键词，或先开口回答……":"写下你的答案……";
    draft.value=englishCourse.get("draft:"+item.id,"");
    const counter=el("p",null,"hint");
    const count=()=>{const num=(draft.value.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g)||[]).length;counter.textContent=item.type==="writing"?num+" 个英文词 · 草稿在本机保存":"草稿在本机保存";};
    count();draft.oninput=()=>{englishCourse.set("draft:"+item.id,draft.value);count();};
    const review=el("div",null,"feedback");review.hidden=true;
    review.append(el("h3",item.type==="writing"?"示范段落":"参考表达"),group("readable",readable(item.sample,item.id)),el("p",item.why));
    const checklist=el("div",null,"checklist");
    for(const text of item.checks) {const label=el("label"),check=el("input");check.type="checkbox";label.append(check,el("span",text));checklist.append(label);}
    review.append(checklist,group("actions",action("自评已掌握",()=>{result(true);review.hidden=true;},"primary"),action("加入错题本",()=>{result(false);review.hidden=true;})));
    const reveal=action("对照参考与自评",()=>{review.hidden=false;review.scrollIntoView({block:"nearest"});},"primary");
    buttons.append(reveal);card.append(draft,counter,buttons,review,feedback,reasonBox);
  }
  const tools=el("details",null,"subtools");tools.append(el("summary","查题内词 · 关联句法"));
  if(present.options && item.type!=="matching") {
    const list=el("p",null,"readable");
    present.options.forEach((option,index)=>{if(index)list.append("　");list.append(readable(option,item.id));});tools.append(list);
  }
  tools.append(action("输入单词或短语",()=>openLookup("",item.id,present.stem),"text-link"));
  const patterns=englishGrammar.filter(pattern=>pattern.question===item.id);
  const related=patterns.length?patterns:chapter.grammar.slice(0,2).map(id=>englishCourse.patterns.get(id));
  for(const entry of related)tools.append(group("",anchor(entry.title,"#grammar/"+entry.id)));
  card.append(tools);container.append(card);
  if(requestedVariant==="original" && variant==="study" && type==="structure") container.append(anchor("导入原题后可查看原题面","#sources"));
  const back=pos>0?anchor("← 上一题",exerciseAddress(only[pos-1].id,filters)):anchor("← 本章方法","#chapter/"+type);
  const next=pos<only.length-1?anchor("下一题 →",exerciseAddress(only[pos+1].id,filters),"outline"):anchor("返回本章","#chapter/"+type,"outline");
  container.append(group("pager",back,el("span",(pos+1)+" / "+only.length,"hint"),next));
  mainView.replaceChildren(container);
}
