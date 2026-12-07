"use strict";
function renderEnglish() {
  const [hash,query]=location.hash.slice(1).split("?"),[view,id]=(hash || "chapters").split("/"),params=new URLSearchParams(query);
  if(view!=="practice")mainView.querySelector("audio")?.pause();
  if(dialog.open)dialog.close();
  const tab=["words","cards","cet"].includes(view)?"words":["notes","grammar"].includes(view)?"notes":view==="errors"?"errors":"chapters";
  for(const node of document.querySelectorAll("[data-tab]")){
    if(node.dataset.tab===tab)node.setAttribute("aria-current","page");else node.removeAttribute("aria-current");
  }
  if(view==="chapter") showChapter(id);
  else if(view==="practice") showPractice(params);
  else if(view==="words") showWords(params);
  else if(view==="cards") showCards();
  else if(view==="cet") showCet();
  else if(view==="notes") showNotes(params);
  else if(view==="grammar") showGrammar(id);
  else if(view==="errors") showErrors(params);
  else if(view==="sources") showSources();
  else showChapters();
}
window.addEventListener("hashchange",()=>{renderEnglish();window.scrollTo(0,0);mainView.focus({preventScroll:true});});
atlasProgress.watch(["english"],()=>{
  if(location.hash.startsWith("#practice") || dialog.open || document.activeElement.matches("textarea,input"))return;
  renderEnglish();
});
renderEnglish();
