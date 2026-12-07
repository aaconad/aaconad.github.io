"use strict";
function englishCategory(item,variant) {
  if(variant==="original") return "本机原题";
  if(cetPapers[item.source]) return "四级真题主题改编";
  return item.source==="workshop"?"原创练习":"同考点改编";
}
function askEnglish(item, variant="study", className="text-link") {
  const chapter=englishCourse.chapters.get(item.type);
  const label=item.type==="listening"?"听力文稿":"阅读材料";
  const material=item.material && label+"\n"+englishTexts[item.material].join("\n\n");
  const guidance={
    listening:"从听力文稿中找出关键原句，解释听辨线索和干扰项。",
    bank:"结合空格编号、词性、搭配和上下文解释选词理由。",
    matching:"指出相应段落并解释题目与原文之间的同义改写。",
    reading:"引用材料中的定位句，逐项分析选项与证据之间的关系。",
    judgment:"判断陈述与文章是否一致，并区分被原文否定和文中未提及。",
    structure:"讲清考查的词义、搭配或语法，并解释选项的区别。",
    translation:"先提示句子主干和难点，再给出一版自然的英文译文，解释关键表达。",
    "en-zh":"先拆解英文句子主干和修饰语，再给出自然的中文译文。",
    writing:"分析写作要求，给出符合字数限制的提纲、一个可展开的例子和自查要点。",
    speaking:"帮我组织一段自然的美式英语口头回答，提示重读，并给我一个追问。"
  };
  return studyAsk.control({
    topic:["大学英语",chapter.name,sourceLabel(item),englishCategory(item,variant)].join(" · "),
    question:item.stem, options:item.options, material, instruction:"请用中文辅导我完成这道题。"+guidance[item.type]
  },className);
}
