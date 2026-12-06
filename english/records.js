"use strict";
const englishCourse = (() => {
  const byId=new Map(englishBank.map(item=>[item.id,item]));
  const chapters=new Map(englishChapters.map(item=>[item.id,item]));
  const patterns=new Map(englishGrammar.map(item=>[item.id,item]));
  const allowedRead=new Set([...chapters.keys()].map(id=>"chapter:"+id).concat([...patterns.keys()].map(id=>"grammar:"+id)));
  const get=(key,fallback={})=>atlasProgress.read("english",key,fallback);
  const set=(key,value)=>atlasProgress.write("english",key,value);
  const validWord=word=>typeof word==="string" && /^[a-z][a-z '’-]{0,64}$/.test(word) && !["constructor","prototype"].includes(word);
  function put(key,id,value) {
    const all=get(key);
    if (value===null) delete all[id];
    else all[id]=value;
    set(key,all);
  }
  function markRead(key) {
    const read=new Set(get("read",[]));
    if (read.has(key)) read.delete(key);
    else if (allowedRead.has(key)) read.add(key);
    set("read",[...read]);
  }
  function markAnswer(id,variant,correct,choice) {
    const mark=get("exercise-marks")[id] || {};
    const now=Date.now();
    const attempts=get("attempts")[id] || {};
    put("attempts",id,{...attempts,[variant]:{correct,choice,at:now}});
    if (correct && mark.wrong && mark.variant!==variant) return;
    put("exercise-marks",id,{master:correct,wrong:!correct,variant,
      wrongAt:correct?0:now,reason:correct?"":(mark.reason || "")});
  }
  function cleanOrigin(origin) {
    return byId.has(origin) || patterns.has(origin) ? origin : "";
  }
  function restore(data) {
    const merged=new Set(get("read",[]));
    for(const key of Array.isArray(data.read)?data.read:[]) if(allowedRead.has(key)) merged.add(key);
    set("read",[...merged]);
    const marks=get("exercise-marks"), attempts=get("attempts"), words=get("words"), grammar=get("grammar");
    for(const [id,item] of byId) {
      const mark=data["exercise-marks"]?.[id];
      if(mark && !marks[id]) marks[id]={wrong:mark.wrong===true,master:mark.wrong!==true && mark.master===true,
        wrongAt:Number.isFinite(mark.wrongAt)?mark.wrongAt:0,variant:mark.variant==="original"?"original":"study",
        reason:typeof mark.reason==="string"?mark.reason.slice(0,100):""};
      const saved=data.attempts?.[id];
      for(const variant of ["study","original"]) {
        const value=saved?.[variant];
        if (!value || typeof value.correct!=="boolean" || attempts[id]?.[variant]) continue;
        const choice=Number.isInteger(value.choice) && value.choice>=0 && value.choice<(item.options?.length || 0)?value.choice:null;
        (attempts[id]??={})[variant]={correct:value.correct,choice,at:Number.isFinite(value.at)?value.at:0};
      }
      const draft=data.drafts?.[id];
      if(typeof draft==="string" && get("draft:"+id,null)===null) set("draft:"+id,draft.slice(0,40000));
    }
    for(const [word,entry] of Object.entries(data.words || {})) {
      if(!validWord(word) || Object.hasOwn(words,word) || !entry || typeof entry.meaning!=="string") continue;
      words[word]={meaning:entry.meaning.slice(0,500),origin:cleanOrigin(entry.origin),
        context:typeof entry.context==="string"?entry.context.slice(0,1800):"",known:entry.known===true};
    }
    for(const [id,entry] of Object.entries(data.grammar || {})) {
      if(patterns.has(id) && !grammar[id] && entry && typeof entry.note==="string")
        grammar[id]={note:entry.note.slice(0,3500)};
    }
    set("exercise-marks",marks);set("attempts",attempts);set("words",words);set("grammar",grammar);
    if(!get("last",null) && byId.has(data.last?.id)) set("last",{id:data.last.id,variant:data.last.variant==="original"?"original":"study"});
  }
  function snapshot() {
    const marks=get("exercise-marks"), attempts=get("attempts");
    const wrong=englishBank.filter(item=>marks[item.id]?.wrong);
    const read=get("read",[]).filter(key=>allowedRead.has(key));
    return {done:englishBank.filter(item=>attempts[item.id]).length,mastered:englishBank.filter(item=>marks[item.id]?.master).length,
      wrong,read:read.length,noteTotal:allowedRead.size,words:Object.keys(get("words")).length,grammar:Object.keys(get("grammar")).length};
  }
  return {id:"english",name:"大学英语",byId,chapters,patterns,get,set,put,validWord,markRead,markAnswer,restore,snapshot};
})();
