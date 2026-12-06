"use strict";
const englishSources = {
  e18:"2018 级期末 B 卷", e10:"2010–2011 A 卷", e12:"2012–2013 试卷",
  u4:"课堂 Quiz · Unit 4", u6:"课堂 Quiz · Unit 6", guide:"2024–2025 考试说明",
  trans:"课堂课后翻译", audio:"课堂补充听力文稿", writing:"往年作文题", oral:"2020 级口语题"
};

const englishChapters = [
  {id:"listening",name:"听力理解",summary:"短篇新闻、长对话、听力短文",method:"先读问题，判断要听人物、原因还是行动。第一遍完整听，第二遍在转折或数字处停下，再打开听力稿核对证据。",grammar:["focus","contrast"]},
  {id:"bank",name:"选词填空",summary:"词性定位、搭配与上下文",method:"先通读全文，再看空格两侧。情态动词后填原形，程度副词常修饰形容词。最后把词代回原句，检查意思和搭配。",grammar:["limited","reduced"]},
  {id:"matching",name:"段落信息匹配",summary:"定位段落、识别同义改写",method:"把陈述拆成对象、动作和限制条件。回到段落核对三者，允许多题对应同一段。相同话题词只是定位线索。",grammar:["relative","although"]},
  {id:"reading",name:"仔细阅读",summary:"主旨、推断与细节证据",method:"先找作者想回答的问题。细节题要落到原句，推断题只多走一步，留心把 some 换成 all 的选项。",grammar:["finding","emphasis"]},
  {id:"judgment",name:"阅读判断",summary:"是、否与未提及",method:"先找陈述中的对象和限制词。能找到同义证据选 Yes，有相反证据选 No，文章无法判定选 Not Given。留意 only、all 和具体设备名称。",grammar:["finding","relative"]},
  {id:"structure",name:"词汇与结构",summary:"历年选择题、四级词汇与语法",method:"遮住选项先判断空格词性，再连读左右搭配。区分近义词时，用句中能排除干扰项的一处证据解释自己的选择。",grammar:["inversion","where","whatever","perfect","appeal","deprive"]},
  {id:"translation",name:"汉译英",summary:"课后段落、搭配与信息完整度",method:"先确定各句主语和谓语。长定语可以后置，再逐项检查动作承担者、时态和信息是否齐全。参考译文只是可行写法之一。",grammar:["relative","parallel","purpose","participle"]},
  {id:"en-zh",name:"英译汉",summary:"长句主干、修饰范围与语序",method:"圈出谓语，确认主句传递的动作。先译主干，再按中文习惯放回定语、条件和例子，检查代词所指。",grammar:["emphasis","finding","condition"]},
  {id:"writing",name:"短文写作",summary:"提纲作文、论证与段落衔接",method:"把题目改写成一个要回答的问题。首段表态，中段用具体例子支持一个理由，末段回到立场。写完核对主谓一致和字数。",grammar:["although","contrast","condition"]},
  {id:"speaking",name:"口语表达",summary:"观点陈述、理由与个人经历",method:"先用一句话回答，再用一次亲身经历支持观点。说完检查例子有没有解释原因，可按题内提示换一个立场再说一遍。",grammar:["focus","purpose"]}
];

const englishTexts = {
  journey:[
    "An editor offered me a reporting trip. Although I had visited Europe before, I could hardly [26] to know the smaller towns. My French was [27] to a few phrases, and I was [28] unfamiliar with the bus system. How would I arrange [29] with local people?",
    "With some [30], I began to write a refusal. Then I accepted. There were difficult [31], especially when trains were cancelled. Later I learned to make [32] bookings before leaving a town.",
    "Something unfamiliar can seem [33] at first. Years later, when I stepped into a [34] for a flight over a river, I remembered that trip. By taking one small risk, I had learned how much I could [35]."
  ],
  screens:[
    "A. At a workshop about children’s apps, a small helicopter flew above the audience. Several children glanced up, then bent over their tablets again. One designer argued that touching and moving things can support thinking.",
    "B. A child specialist asked the adults to distinguish watching from responding. When an adult reacts to a baby’s sounds, the baby receives a response that a recorded programme cannot give in the same way.",
    "C. A researcher attending the event wanted practical guidance for families. She asked designers how much screen time they allowed at home. One limited it to journeys, another to two afternoons a week.",
    "D. Even parents who used digital tools at work described doubts about using them at home. They wanted their children to learn useful skills, yet worried that long hours alone with screens might displace conversations with real people.",
    "E. Asked whether one particular app could raise every child’s reading score, the specialist said the evidence available at the time did not justify such a promise. The type of activity and the people involved mattered."
  ],
  slow:[
    "When Wei noticed that she was skipping whole sentences, she started a lunchtime reading group. Members put their phones away for fifteen minutes and read one page twice. On the second reading they marked a word or a shift in tone that they had missed.",
    "The group never set a target for the number of pages. A quicker reader could finish a book first, but speed alone would not show whether she had noticed a narrator’s change of mind. At the end of each session, each reader explained one detail to a partner."
  ],
  port:[
    "A museum placed three objects from an old trading vessel beside a map of coastal ports. The objects had been made in different regions. Together they suggested that the vessel carried goods through a network of markets.",
    "The map showed several possible routes in pale ink. A visitor asked why there was no single bold line. The guide explained that the objects supported the idea of exchange, but could not establish every stop on one journey. A stronger claim would require a different kind of evidence."
  ],
  budget:["Arney: My loan covers tuition. It’s the little things that leave me short each month.","Adviser: Keep a record for one week before you cut anything. Once you know where the money goes, choose one expense you can change.","Arney: So I’ll start by writing things down, even the coffee I buy between lectures."],
  news:["A company employee received a video call that seemed to come from a friend. The caller requested a transfer and sent a picture of a payment. The employee later learned the picture was false. Local officers advised listeners to check urgent requests through a separate, familiar contact number."],
  uniform:["I used to spend too much time choosing clothes before meeting clients. Eventually I bought the same comfortable outfit in several colours. The decision saved time every morning. I still change what I wear for special events, because different meetings call for different clothes."]
};

const englishExtra = [];
function choice(type,id,source,number,stem,options,answers,why,material,part) {
  englishExtra.push({type,id,source,number,stem,options,answers,why,material,part});
}
englishTexts.computers=[
  "When a college talks about computer literacy, it means being able to use a computer to get things done. In a writing class, for instance, a student can move one sentence or remove a whole paragraph without typing the paper again. An easier revision process can encourage another round of editing.",
  "Language students can repeat an exercise at their own pace. In science, an image can help a student explore the structure of the body. An accounts class uses spreadsheets to compare costs. Each of these examples points to the same conclusion: the value of a computer lies in what students learn with it."
];
englishTexts.tea=[
  "A host sometimes leaves the leaves in the pot too long while answering a call. A guest who usually drinks green tea may receive black tea instead. In both cases, the writer suggests adjusting to what is available and enjoying the act of brewing and drinking.",
  "To give each guest tea of similar strength, the host can mix the brew in a common pitcher before pouring it into individual cups. Without a pitcher, the host can divide the pour into several rounds. A steady, continuous movement helps keep the strength even. For the writer, how tea is prepared can express an attitude of fairness."
];
englishTexts.gallery=[
  "During the war, the National Gallery kept paintings in an old slate mine in North Wales. A team studying the collection there learned more about storing paintings under controlled conditions. Those observations influenced the gallery’s later arrangements.",
  "Another institution also moved objects to Wales. Its books were kept in a different place from the gallery’s paintings. The account mentions a special heating system for the books. It gives no inventory of the instruments used inside the painting store."
];
[
  [21,"computers","What does computer literacy mean here?",["The ability to write a novel","The ability to use a computer","The history of languages","The study of literature"],1,"开头把 literacy 解释为用计算机完成实际任务的能力，不能只按 read and write 的字面义作答。"],
  [22,"computers","What is the main point of the passage?",["Computers help learning in several subjects.","All students should become programmers.","Computers are useful only in science.","Learning languages takes the most time."],0,"两个段落都举了学生借助电脑学习的例子，答案要覆盖写作、语言以及理科。"],
  [23,"computers","Which part of writing becomes easier?",["Choosing a course","Printing every draft","Revising an existing paper","Finding a publisher"],2,"move one sentence or remove a whole paragraph 都是修改已有文稿的具体动作。"],
  [24,"computers","How does the writer mainly support the argument?",["By describing a timeline","By quoting a debate","By comparing two colleges","By giving classroom examples"],3,"写作、语言、科学和会计四种场景用来支持同一论点，写法是举例。"],
  [25,"computers","What is presented as the goal of using these tools at college?",["Owning more devices","Learning the subject matter","Avoiding all revision","Finishing exercises before others"],1,"最后一句将工具的价值落到 what students learn with it 上。"],
  [26,"tea","Where does the passage locate the attitudes it describes?",["Only in historical accounts","In brewing and drinking tea","Only in the design of cups","In selling expensive leaves"],1,"第一段结尾明确把态度落实到 brewing and drinking 这个日常过程。"],
  [27,"tea","Which statement conflicts with the passage?",["A caller can distract the host.","A guest may receive an unfamiliar tea.","The host in the example deliberately makes the tea too strong.","A guest can adjust to what is available."],2,"while answering a call 说明茶泡浓源于分心，deliberately 把无意行为改成了有意行为。"],
  [28,"tea","Why does the host use a common pitcher?",["To give guests comparable servings","To make the tea colder at once","To serve a favourite guest first","To remove every tea leaf"],0,"第二段开头把 pitcher 和 each guest、similar strength 联系起来。"],
  [29,"tea","What does a steady movement help achieve?",["Exactly the same number of leaves","A higher price for the tea","A darker colour in the first cup","Similar strength in the cups"],3,"keep the strength even 是原意。不要把浓淡程度替换为茶叶片数。"],
  [30,"tea","What broader idea does the writer draw from the way tea is served?",["Every pot must be expensive.","Tea should always taste strong.","A practical routine can express fairness.","Guests should choose identical cups."],2,"文章从分茶的实际操作推到 an attitude of fairness，答案须保留这层联系。"]
].forEach(([num,material,stem,opts,key,why])=>choice("reading","e18r-"+num,"e18",num,stem,opts,[key],why,material,num<26?"计算机与大学学习":"泡茶与分享"));
[
  [31,"Moving the paintings gave the gallery a chance to learn about storage.",0,"第一段讲述观察所得影响后来的保存安排，与陈述一致。"],
  [32,"The books described in the second paragraph shared the paintings’ storage site.",1,"a different place from… 明确指出两批藏品的地点不同。"],
  [33,"The gallery used a former mining site to protect paintings.",0,"an old slate mine 对应 a former mining site。"],
  [34,"The gallery was the only institution that moved objects to Wales.",1,"Another institution also moved objects… 直接反驳 only。"],
  [35,"A thermometer in the painting store controlled both temperature and humidity.",2,"文章说明环境受控，未列出绘画库内使用的仪器。缺少对具体设备的证据，选 Not Given。"]
].forEach(([num,stem,key,why])=>choice("judgment","e18r-"+num,"e18",num,stem,["Yes","No","Not Given"],[key],why,"gallery","战时藏画"));
const travelOptions = ["accomplish","advance","balloon","claim","constantly","declare","interviews","limited","manufacture","moments","news","reduced","regret","scary","totally"];
[
  [26,3,"情态动词 could 后填原形。claim to know 表示声称了解，和 hardly 搭配表达不敢自称熟悉。"],
  [27,7,"be limited to a few phrases 表示语言能力仅限于少数表达。be reduced to 强调原有状态下降，文中没有这个变化。"],
  [28,14,"空格修饰 unfamiliar，totally 表程度。constantly 表频率，与这里的状态不搭。"],
  [29,6,"arrange 后需要可安排的事情，和当地人约采访用 arrange interviews with。"],
  [30,12,"with some regret 表遗憾的心情，正好解释写信准备推辞。"],
  [31,9,"There were 后需要复数名词。火车取消属于旅行中的困难时刻，填 moments。"],
  [32,1,"advance bookings 是提前预订。原说明词库作 advanced，表示提前时惯用 advance，公开练习采用这一写法。"],
  [33,13,"seem 后填表语形容词。初次尝试带来不安，因此用 scary。"],
  [34,2,"a 和 for a flight over a river 限定为能飞行的可数物体，填 balloon。"],
  [35,0,"could 后需要动词原形。how much I could accomplish 表示自己能做到多少。"]
].forEach(([num,key,why])=>choice("bank","bank-"+num,"guide",num,"为第 "+num+" 空选择最合适的词。",travelOptions,[key],why,"journey","旅行任务"));

const paragraphOptions=["A","B","C","D","E"];
[
  ["The researcher went to the workshop hoping to find rules that families could use.",2,"C 段的 practical guidance for families 对应 rules that families could use，描述的是参会目的。"],
  ["Children gave an electronic device more attention than a flying toy.",0,"A 段的 glanced up 和 bent over their tablets again 形成行为对照。"],
  ["An adult can respond to a baby in a way a recording cannot.",1,"B 段用对婴儿声音的即时回应解释两种互动的差别。"],
  ["Some technically experienced parents were uneasy about screens interrupting face-to-face contact.",3,"D 段同时出现工作中使用工具和担心真实交谈被挤占两个条件。"],
  ["The specialist questioned a claim about a guaranteed improvement in reading.",4,"E 段的 could not justify such a promise 对应 questioned a claim，every 提示绝对化承诺。"],
  ["Different designers described different limits for their own children.",2,"C 段对比了出行时使用和平时每周两个下午，是家庭规则的两个实例。"]
].forEach(([stem,key,why],idx)=>choice("matching","match-"+(idx+1),"guide",idx+1,stem,paragraphOptions,[key],why,"screens","屏幕与童年"));

[
 ["slow","慢阅读","What was the main aim of Wei’s group?",["To read more titles each month","To pay closer attention to meaning","To avoid discussing books","To train the fastest reader"],1,"反复读同一页、标出遗漏的词并解释细节，三处行为共同指向仔细理解。"],
 ["slow","慢阅读","How did the readers finish a session?",["They compared their reading speeds.","They voted for a narrator.","They shared one detail with a partner.","They selected the next book."],2,"第二段最后一句的 explained one detail to a partner 是直接证据。"],
 ["slow","慢阅读","What can be inferred about a reader who finishes first?",["She may still have missed a change in attitude.","She must understand every sentence.","She has reread the last page twice.","She is responsible for the group."],0,"speed alone would not show whether… 只支持「可能遗漏」，其余选项引入额外事实。"],
 ["port","港口与物证","What do the objects most directly support?",["The exact day of the voyage","The name of the captain","A single route without stops","Trade between a number of regions"],3,"产地不同的货物支持跨地域贸易，不能直接证明船长、日期或唯一航线。"],
 ["port","港口与物证","Why were several routes drawn in pale ink?",["The museum did not own a darker pen.","The precise route was uncertain.","The ship never reached a port.","The visitor had chosen the wrong map."],1,"导览员指出器物不足以确定每一站。浅色和多条路径表示推测。"],
 ["port","港口与物证","Which statement best captures the guide’s reasoning?",["Maps are always more reliable than objects.","All old ships followed the same route.","A conclusion should stay within the evidence.","Visitors should avoid asking questions."],2,"两段都在界定物证的解释范围。结尾 a different kind of evidence 对应更强结论需要更多证据。"]
].forEach(([material,part,stem,opts,key,why],idx)=>choice("reading","read-"+(idx+1),"audio",idx+1,stem,opts,[key],why,material,part+" · 主题改编"));

[
 ["budget","长对话","What does Arney find difficult to manage?",["The price of tuition","The amount of a bank loan","Small everyday purchases","The cost of a new computer"],2,"首句 My loan covers tuition 排除学费，真正的困难出现在 It’s the little things…。"],
 ["budget","长对话","What will Arney do first?",["Stop buying all coffee","Record his spending","Ask for a bigger loan","Change his timetable"],1,"顾问要求先记录一周，学生以 start by writing things down 确认。"],
 ["news","短篇新闻","What made the request appear trustworthy?",["A call that seemed familiar and a payment image","A letter signed by a bank","A visit from an officer","A receipt checked in person"],0,"似乎熟悉的来电者和付款截图是两个线索。后文明确图片是假的。"],
 ["news","短篇新闻","What did the officers advise?",["Reply immediately to the original message","Use the number supplied by the caller","Send a smaller payment first","Verify through a separate known number"],3,"末句 separate, familiar contact number 对应独立的已知联系方式。"],
 ["uniform","听力短文","Why did the speaker buy similar outfits?",["To stop meeting clients","To save preparation time","To start a clothing brand","To follow an office rule"],1,"saved time every morning 是做法带来的直接结果，开头交代了耗时的问题。"],
 ["uniform","听力短文","When does the speaker still change outfits?",["When a meeting calls for different clothes","Whenever a colleague buys a jacket","Only when working at home","Every morning without exception"],0,"末句 special events 和 different meetings 明确给出例外情况。"]
].forEach(([material,part,stem,opts,key,why],idx)=>choice("listening","listen-"+(idx+1),"audio",idx+1,stem,opts,[key],why,material,part));

function written(type,id,source,number,part,stem,sample,checks,tip) {
  englishExtra.push({type,id,source,number,part,stem,sample,checks,why:tip});
}
written("translation","tr-10","trans",10,"理财与节俭","父母每月先算清必要开支，再把一部分收入留给意外情况。这让我学会了管理自己的生活费。","My parents first worked out their essential expenses each month and then set aside part of their income for emergencies. This habit taught me to manage my own living expenses.",["译出「先……再……」的顺序","set aside 表留出，expenses 表开支","过去事件使用一致的时态"],"可将紧急开支写成 unexpected costs。manage my money 也自然。");
written("translation","tr-41","trans",41,"小说与视角","读小说让我有机会从别人的角度观察世界。与我有相似经历的人物，常常使我重新思考自己的选择。","Reading fiction gives me a chance to see the world through other people’s eyes. Characters who have had experiences similar to mine often make me rethink my choices.",["动名词作主语时谓语用单数","定语从句修饰 characters","make me rethink 使用动词原形"],"先写 Characters make me rethink my choices，再把人物的修饰语放回去。");
written("translation","tr-72","trans",72,"衣着的变化","如今，人们选择衣服既看重舒适，也希望体现个性。面料和款式的多样化反映了这种变化。","People today choose clothes both for comfort and to express their individuality. The growing variety of fabrics and styles reflects this change.",["保留两个选择衣服的理由","用 fabrics 表达面料","variety 作主语时谓语用单数"],"也可用更整齐的并列形式 to stay comfortable and to express their individuality。");
written("translation","tr-102","trans",102,"智慧城市","城市扩张带来了交通压力。为了缓解拥堵，一些城市利用人工智能改善公交服务。","Urban expansion has put pressure on transport. To ease congestion, some cities are using artificial intelligence to improve bus services.",["城市扩张的影响译完整","不定式引出目的","注意 artificial intelligence 通常不可数"],"put pressure on 和 ease congestion 是一对可迁移到城市议题的搭配。");
written("translation","tr-163","trans",163,"丝路上的敦煌","敦煌曾是中外商人聚集的贸易中心。研究人员正在合作，希望更好地了解这座城市在丝绸之路上的作用。","Dunhuang was once a trading centre where Chinese and foreign merchants gathered. Researchers are working together to better understand the city’s role on the Silk Road.",["保留「曾经」与「正在」的时间差","where 表聚集的地点","研究的目的是了解城市的作用"],"可用 at which 替换 where，也可拆成两句说明商人聚集。");
written("translation","tr-guide","guide",1,"考试说明 · 段落翻译","许多古老的疾病已得到有效控制。人们也能更快地获得有关新疾病的信息。","Many long-established diseases have been brought under control. People can also obtain information about new diseases more quickly.",["第一句强调结果，用完成时被动","把「信息」译成不可数名词 information","译出更快这个比较义"],"bring something under control 的被动式可写为 something has been brought under control。");
written("en-zh","zh-1","e18",76,"智能技术","The spread of smart tools has changed the way we plan our journeys, even when we travel only a short distance.","即使只是短途出行，智能工具的普及也改变了我们规划行程的方式。",["主句是普及改变了方式","the way 后说明哪种方式","even when 保留让步语气"],"不要把 the way 和 we plan 当成两个并列动作。按中文习惯可把让步条件提前。");
written("en-zh","zh-2","guide",2,"阅读与屏幕","Parents who use digital tools every day may still wonder whether those tools help a child learn.","每天使用数字工具的家长，仍可能想知道这些工具是否有助于孩子学习。",["who 从句修饰家长","may still 保留可能性","whether 引出疑问内容"],"wonder 后接间接疑问句，汉语可用「想知道……是否……」。");
written("en-zh","zh-3","audio",3,"海上贸易","What the objects reveal is a network of exchange, rather than the exact route taken by a single ship.","这些物件揭示的是一个贸易网络，而非某一艘船航行的确切路线。",["What 从句是主语","辨认 rather than 对比的两个名词短语","taken by… 修饰 route"],"先问「揭示了什么」，再补出对路线证据的限制。");
written("writing","write-1","writing",1,"传统文化 · 150 词","Some traditions are becoming less visible in daily life. Write at least 150 words about one example, why it is changing and what students can do.","One tradition I rarely see on campus is handwritten festival greetings. A message on a screen travels faster, but writing by hand makes the sender choose words with care. A college club could invite students to exchange cards and explain the sayings they use.",["具体写出一种传统","解释变化背后的原因并举例","提出可行做法，全文至少 150 词"],"参考段示范如何从现象写到做法。接写个人经历和结尾即可扩展论证。");
written("writing","write-2","writing",2,"大小企业 · 150 词","Would you start your career in a large company or a small one? Compare the two and support your choice in at least 150 words.","I would choose a small team for my first job. In a large firm, training may be more systematic. In a small one, however, I could follow a project from the first conversation to the final delivery.",["比较维度一致","给出明确立场和一个具体场景","至少 150 词并留出结尾"],"可先比较培训，再比较承担的任务。参考段示范同一维度的比较。");
written("writing","write-3","writing",3,"手机与生活 · 150 词","How have mobile phones changed one part of your life? Describe the change and evaluate it in at least 150 words.","My phone has changed how I travel across the city. A live timetable helps me choose a route, yet I sometimes follow it without noticing the streets around me. The most useful habit I have learned is to put the phone away once I know the next turn.",["限定一个生活场景","举出变化前后的例子","写出自己的判断并达到字数"],"参考段用 yet 引出代价。可再用一次具体行程证明判断。");
written("speaking","speak-1","oral",1,"传统文化","Choose one tradition you would like to pass on. What could young people do to keep it alive?","I would like to pass on the habit of making festival food together. Last winter my grandmother showed me how to fold dumplings. I recorded her instructions so I could teach my roommate.",["说清习俗","给出个人经历","提出一件能做到的事"],"可从 what、why、one action 三步组织一段回答。");
written("speaking","speak-2","oral",4,"公益与大学生","How can a student help a community without giving money? Give an example.","A student can offer time or a skill. Last term I helped a neighbour practise using the local bus app. By the end of the week she could plan a trip on her own.",["先直接回答","描述具体行动","说明行动给别人带来的结果"],"说完可追问搭档：Which skill could you offer?");
written("speaking","speak-3","oral",6,"线上学习","Compare one online learning experience with a classroom lesson. Which suited that task better?","I preferred the online lesson for pronunciation practice because I could replay a short passage. For conversation, I learned more in class, where a partner could respond immediately.",["交代比较的任务","理由联系具体体验","比较两种学习方式"],"把笼统的 convenient 具体化为 pause、replay 或 get an immediate reply。");
written("speaking","speak-4","oral",8,"旅行经历","Describe a journey that went differently from your plan. What did you learn?","I missed my train on a trip to the coast. While waiting, I spoke to a local shopkeeper who suggested a quieter beach. That unexpected conversation became the best part of the journey.",["使用过去时交代经历","说出一个转折","给出自己的体会"],"可以再说一句 If I went again, I would…，把过去经历接到今后的选择。");

const englishBank = [
  ...englishQuestions.map(question=>({...question,type:"structure"})),
  ...englishExtra
];
function sourceLabel(item) {
  const source=englishSources[item.source];
  if(item.type==="structure" || item.id.startsWith("e18r-") || item.type==="bank") return source+" · 第 "+item.number+" 题";
  if(item.type==="translation" && item.source==="trans") return source+" · 教材第 "+item.number+" 页";
  return source+" · "+(item.part || "第 "+item.number+" 题");
}
