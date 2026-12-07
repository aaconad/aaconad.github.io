"use strict";

const cetPapers = {
  cet2312: {file:"cet4-2023-12-1.pdf", source:"https://xxgcxy.ztbu.edu.cn/attachment/sites/item/2024_11/05_17/82a15aabd4d54a0a.pdf"},
  cet2406: {file:"cet4-2024-06-1.pdf", source:"https://xxgcxy.ztbu.edu.cn/attachment/sites/item/2024_11/05_17/4d0b3f6a269e09ef.pdf"}
};

function addSet(type, material, part, rows, options) {
  rows.forEach(([stem, key, why, choices], index) => {
    choice(type, type+"-"+material+"-"+(index+1), "workshop", index+1, stem,
      choices || options, [key], why, material, part);
  });
}

addSet("listening", "shuttle", "长对话 · 末班校车", [
  ["Why does the last shuttle leave earlier this week?", 1, "Ben 先说桥在维修，再用 so 说明绕路带来的发车时间变化。", ["The library closes earlier.", "Repairs have lengthened the route.", "There are fewer evening passengers.", "The lab has changed its hours."]],
  ["Where should Nina board the shuttle after her lab?", 2, "图书馆晚间仍可下车。only picks them up 把上车地点限定在东门。", ["At the bridge", "Outside the library", "At the east gate", "Beside the lab"]],
  ["Why does Nina decide to take her bike to the lab?", 0, "她八点半下课，末班车八点四十发车，骑车是为了及时赶到东门。", ["To reach the pickup point in time", "To avoid riding the shuttle home", "To deliver a form to Ben", "To test the new route"]]
]);
addSet("listening", "repair", "长对话 · 维修咖啡馆", [
  ["What problem did visitors face at last month's event?", 3, "Maya 说两人离开，是因为没人能告诉他们要排多久。", ["No lamps could be repaired.", "They had to bring their own forms.", "The front desk opened late.", "They could not find out the waiting time."]],
  ["What should Leo do when someone brings a lamp?", 1, "straight to me first 表示应先交给 Maya 检查安全，再登记。", ["Put it at the end of the line.", "Direct the visitor to Maya.", "Try replacing the bulb.", "Offer a new lamp."]],
  ["What does Leo plan to do before the event?", 2, "最后一句把早到十五分钟和学习使用表格联系起来。", ["Call people who left last month.", "Practice repairing electrical items.", "Arrive early to learn the check-in process.", "Write a new safety checklist."]]
]);
addSet("listening", "pantry", "短篇新闻 · 自选食品", [
  ["What prompted the pantry to change its system?", 0, "志愿者反复收到未开封的罐头，说明固定搭配的食品可能没人想要。", ["Unopened food kept being returned.", "Households requested larger boxes.", "The shelves were too small.", "Volunteers needed a shorter shift."]],
  ["What will stay the same under the new system?", 2, "广播明确说每户可领取的总量保持相同，食品种类可以自选。", ["The contents of each box", "All Thursday opening times", "Each family's allowance", "The method of counting returns"]],
  ["How will volunteers judge whether the change reduces waste?", 1, "重点是 weigh returned food，每月称重，而不是统计来访人数。", ["By counting visitors every Thursday", "By weighing food that comes back", "By timing each visit", "By recording how many shelves are empty"]]
]);
addSet("listening", "fieldnotes", "听力短文 · 观鸟记录", [
  ["What did the speaker first think explained the difference between the two lists?", 3, "在搭档指出观察条件之前，他以为是鸟更喜欢树下的位置。", ["The partner could write faster.", "The path was too narrow.", "The class had counted some birds twice.", "More birds preferred the trees."]],
  ["What did the partners change on the second morning?", 0, "第二天同时开始，且中途交换位置，两个条件都要听全。", ["They began together and exchanged places.", "They recorded only birds on the path.", "They counted twice as many locations.", "They followed the class into the park."]],
  ["Why has the speaker kept the first page of his notebook?", 2, "结尾的 how I look 指观察方法和条件也值得记录。", ["It contains his longest list.", "It identifies the park's rarest bird.", "It reminds him to describe his method.", "It proves a pattern about the trees."]]
]);

englishTexts.seedbank = [
  "A library started lending packets of vegetable seeds. At first, a volunteer kept the packets near a sunny window. After a week she noticed that the shelf was unusually [26]. She moved the seeds to a cooler cupboard to [27] them from heat. Each packet carried a [28] showing the plant's name and the month for planting.",
  "Borrowers could take three packets without paying a [29]. In return, they were invited to bring back seeds after the harvest. Returning seeds was entirely [30]; no one lost access for failing to grow a crop. The librarian hoped this rule would [31] beginners to try.",
  "Several gardeners brought back more seeds than the library could use. Staff shared the [32] with a school. At the end of the season they asked borrowers to [33] which varieties had grown well. Their notes helped staff [34] suitable seeds for the following spring. The project could now draw on the [35] of a whole neighborhood."
];
const seedWords = ["charge","compare","encourage","experience","formal","label","protect","record","regularly","select","steady","surplus","voluntary","warm","width"];
[
  [26,"warm","窗边温度高，下一句的 cooler 和 heat 解释了搬动的原因。"],
  [27,"protect","protect something from heat 表示使种子免受高温影响。"],
  [28,"label","不定冠词 a 后需单数名词，能标示名称和种植月份的是标签。"],
  [29,"charge","pay a charge 是付费，without paying 说明借种子免费。"],
  [30,"voluntary","分号后解释即使没有收获也保留借用权，说明归还是自愿的。"],
  [31,"encourage","encourage somebody to try 是鼓励某人尝试。"],
  [32,"surplus","上一句的 more seeds than the library could use 指多余的种子。"],
  [33,"record","下一句的 their notes 表明工作人员请借用者把结果记下来。"],
  [34,"select","根据记录为来年春季挑选合适的种子，动词 select 与 suitable seeds 搭配。"],
  [35,"experience","draw on the experience of… 是利用邻里积累的种植经验。"]
].forEach(([n, word, why]) => choice("bank","bank-seeds-"+n,"workshop",n,"为第 "+n+" 空选择最合适的词。",seedWords,[seedWords.indexOf(word)],why,"seedbank","种子图书馆"));

englishTexts.heatmap = [
  "A. A city asked residents to mark the hottest streets on a paper map. Its weather station stood in a grassy field beside the airport. Its readings told the city little about the pavement outside a grocery store or a school gate.",
  "B. For the first walk, volunteers set off whenever they were free. Their readings varied widely. On the next walk, every group started at two o'clock and carried its thermometer at the same height. Now differences between streets were easier to interpret.",
  "C. A shaded bus stop looked cool on the map, yet several riders said waiting there was uncomfortable. A volunteer returned at five and found that the roof only blocked the midday sun. The city added the time of each reading to the public map.",
  "D. The city could afford new trees on only two streets that year. Residents asked it to give priority to routes used by children and older people on foot. A very hot industrial road received a lower priority because almost everyone there traveled inside a vehicle.",
  "E. A shop owner watered two young trees outside her door every morning. Others offered to take her turn when she went on vacation. A year later the project team found that trees with a named local caretaker were more likely to survive their first summer."
];
addSet("matching","heatmap","街区热力图",[
  ["A second visit explained why passengers disagreed with an earlier measurement.",2,"C 段在同一车站傍晚复查，发现遮阳效果随时间改变。"],
  ["A station's location limited its ability to describe people's daily surroundings.",0,"A 段把机场草地与商店门口、学校门前的路面作对照。"],
  ["Whether people were exposed on foot affected the order of an investment.",3,"D 段的步行路线优先，而炎热的工业道路因多为车内通行而靠后。"],
  ["Volunteers made observations easier to compare by agreeing on a common procedure.",1,"B 段统一测量时间和温度计高度，使街道间的读数可比较。"],
  ["Residents arranged cover for a neighbor's absence.",4,"E 段说店主休假时由邻居接手给树浇水。"],
  ["The public display was revised to include a detail missing from the first version.",2,"C 段末句点出新增字段是每次测量的时间。"],
  ["Survival was associated with assigning responsibility for a particular tree.",4,"E 段观察到有指定照看人的树更容易度过第一个夏天。"],
  ["A limited budget forced the city to choose between different routes.",3,"D 段开头说当年预算只够两条街种树。"]
],paragraphOptions);

englishTexts.archive = [
  "A neighborhood archive invited residents to record stories about old shops. Volunteers first interviewed twelve people who had lived on the same street for at least ten years. Each person chose one shop to describe. The archive kept the original audio as well as a written version.",
  "One interviewee later asked to remove a shopkeeper's phone number. The team removed it from the public recording and the public transcript. Visitors may listen online, but they need separate written permission to use a recording in a film. The archive plans another round of interviews next spring."
];
addSet("judgment","archive","街坊口述史",[
  ["The first group of interviewees were all long-term residents of one street.",0,"首段限定同一条街、至少十年。"],
  ["The volunteers assigned a different shop to each participant.",1,"文中说 Each person chose one shop，店铺由受访者自己选择。"],
  ["The written versions were prepared by professional historians.",2,"材料说明保存了文字版，没有说明由谁整理。"],
  ["The phone number can still be heard in the public recording.",1,"第二段说公开音频和文字稿均删去了号码。"],
  ["Online access by itself gives a visitor permission to use an interview in a film.",1,"用于影片还需要单独的书面许可。"],
  ["The archive has decided how many people to interview next spring.",2,"文中只给出下一轮访谈时间，没有给出人数或决定人数的情况。"],
  ["People can hear the interviews without visiting the archive in person.",0,"Visitors may listen online 直接支持这条陈述。"]
],["Yes","No","Not Given"]);

const cetReadingSets = [
  {
    source:"cet2312", material:"busy", part:"忙碌与工作文化",
    lines:[
      "In an office where a full calendar looks impressive, even someone with a quiet afternoon may tell a colleague that work is hectic. Researchers found that people who expect effort to lead to social advancement are especially likely to read a packed schedule as a sign of importance. Being thought important, however, tells us little about the quality of the work.",
      "The writer began saying plainly when he would be away. An email tool helped his colleagues do the same. He also argued that supervisors who want staff to rest should take vacations themselves and avoid filling weekend inboxes. Otherwise their behavior gives louder instructions than their words."
    ],
    rows:[
      ["Why might an employee with a quiet afternoon still describe work as hectic?",1,"首段把满日程同地位联系起来，员工想表现得像受到重视的人。",["To request fewer assignments","To give an impression of importance","To report a recent promotion","To avoid taking a holiday"]],
      ["Which belief makes a full calendar seem like a mark of high status?",3,"努力可能带来社会地位提升，才会把忙碌看成成功的信号。",["Supervisors work shorter hours.","Employees choose their supervisors.","Leisure leads to better health.","Effort offers a path to advancement."]],
      ["What distinction does the first paragraph make?",0,"末句指出看上去重要，无法反映工作质量。",["Impression and performance can differ.","Working alone is more productive.","All busy people perform poorly.","Status depends entirely on job titles."]],
      ["What change did the email tool support?",2,"第二段说工具让同事能像作者一样直接交代离岗时间。",["Ranking colleagues by email volume","Answering weekend messages faster","Communicating time away more openly","Checking whether employees were online"]],
      ["Which supervisor best follows the writer's advice?",1,"休假并避免周末发送工作邮件，才用行为支持员工休息。",["One who praises rest but emails on Sundays","One who takes leave and respects weekends","One who hides the dates of every trip","One who measures performance by response time"]]
    ]
  },
  {
    source:"cet2406", material:"habits", part:"意志力与习惯",
    lines:[
      "The writer argues that self-control can grow through regular use. Talent may give a person a good start, yet everyday practice helps turn an intention into a routine. Once an action becomes familiar, people can perform it without making a fresh decision each morning.",
      "A personal reason can keep a routine going when its rewards are distant. Someone might go for a daily walk because she wants enough energy to play with her children. The benefit does not arrive after a single walk. A manageable action repeated today gives her something concrete to do while she waits for the larger result."
    ],
    rows:[
      ["How does the writer suggest strengthening self-control?",2,"首句的 grow through regular use 说明应持续练习。",["By avoiding difficult tasks","By waiting for talent to develop","By exercising it regularly","By setting a new goal each day"]],
      ["What changes after an action becomes routine?",0,"首段末句说熟悉的动作无需每天重新决定。",["It needs less conscious decision-making.","It becomes valuable to everyone.","Its reward becomes immediate.","It requires a different motive every day."]],
      ["Why does the writer mention playing with children?",3,"与孩子玩耍是散步者重视的长期结果，让坚持有了个人理由。",["To describe an alternative to walking","To compare adults with children","To show that talent runs in families","To illustrate a personally meaningful reason"]],
      ["What difficulty does the walking example illustrate?",1,"一次散步就期待最终回报，会忽略文中说的等待过程。",["Choosing a safe route","Continuing before the benefit is obvious","Remembering several goals at once","Finding a walking partner"]],
      ["Which action is closest to the writer's advice?",2,"把有意义的长期目标落实成今天可执行的小行动。",["Wait until progress is guaranteed.","Replace the routine after each setback.","Practice a small step linked to a valued goal.","Make the first step as demanding as possible."]]
    ]
  }
];
for (const set of cetReadingSets) {
  englishTexts[set.material] = set.lines;
  set.rows.forEach(([stem,key,why,options],i) =>
    choice("reading",set.source+"-reading-"+(i+1),set.source,46+i,stem,options,[key],why,set.material,set.part));
}

function addWritten(type, slug, source, number, part, stem, sample, checks, why) {
  written(type,type+"-"+slug,source,number,part,stem,sample,checks,why);
}
addWritten("writing","campus-feature","cet2312",1,"校报征文 · 120–180 词",
  "Your campus newspaper wants a student essay on what has impressed you most at university. Choose one feature or experience, describe it in detail, and explain its impact on you. Write 120–180 words.",
  "The place that surprised me most was a table outside the physics lab. Every Friday, students leave unfinished projects there with a handwritten question. I once stopped to suggest a different hinge for a cardboard bridge. A week later the builder invited me back to see what had changed.",
  ["具体写出校园中的一件事","用可观察的细节说明影响","全文 120–180 词"],"示范段用一张桌子引出经历。后文可以解释这次交流怎样改变了自己对学习的理解。");
addWritten("writing","public-library","cet2406",1,"大学图书馆开放 · 120–180 词",
  "Your college is collecting views on opening its library to the public. Write a 120–180 word essay stating your position and explaining how the policy would affect students and local residents.",
  "I would welcome local readers on weekends outside the exam period. A neighbor studying for a professional exam could use reference books that are hard to find elsewhere. Reserving some desks for students would make the arrangement easier to support.",
  ["提出明确立场","用实例说明开放的影响","全文 120–180 词"],"示范段写了开放时段、受益者和座位安排。可用反方担忧引出具体限制。");
addWritten("translation","healthy-diet","cet2312",1,"健康饮食",
  "在一些社区，居民可以参加讲座，了解如何安排均衡的饮食。当地市场也开始提供更清楚的食品信息，帮助顾客在购买前作出选择。越来越多的人把日常饮食视为照顾自己健康的一种方式。",
  "In some communities, residents can attend talks on how to plan a balanced diet. Local markets have also begun to provide clearer information about food so that shoppers can make informed choices before buying it. More and more people see their daily diet as a way to take care of their health.",
  ["译出均衡饮食和讲座的关系","用目的结构交代信息的用途","保留趋势和购物的时间顺序"],"a balanced diet 和 make informed choices 可分别表达饮食结构和在了解情况后作选择。");
addWritten("translation","courtyard","cet2406",1,"四合院与家庭生活",
  "在北京的一些老街上，人们还能看到围绕院子建成的传统住宅。过去，一家几代人常在同一个院子里生活。今天，一些院子经过修缮重新开放，使游客有机会了解当地家庭过去的生活方式。",
  "On some old streets in Beijing, people can still see traditional homes built around a courtyard. In the past, several generations of a family often lived in the same courtyard. Today, some courtyards have been restored and reopened, giving visitors a chance to learn how local families once lived.",
  ["围绕院子修饰住宅","准确处理过去与现在的时态","译出重新开放的结果"],"built around a courtyard 作后置修饰。giving visitors a chance 可以连接修缮开放和游客体验。");

[
  ["night-bus","夜班公交","为方便晚班工人回家，这座城市延长了两条公交线路的运营时间。司机还会在乘客下车前提醒他们换乘地点。","To help people get home after late shifts, the city has extended service hours on two bus routes. Drivers also remind passengers where to transfer before they get off.",["交代延长运营的目的","区分线路和班次","译出下车前的时间关系"],"service hours 指运营时段，where to transfer 可作 remind 的补足成分。"],
  ["paper-cuts","剪纸课","老师先把红纸对折，再剪去边上的小三角。等学生展开纸张时，他们才看清刚刚剪出的图案。","The teacher first folded the red paper in half and then cut small triangles out of its edges. Only when the students unfolded the paper could they see the pattern they had just cut.",["写出折、剪、展开的顺序","保留「才」的语气","正确处理纸和图案的指代"],"也可写 The students could not see the pattern until they unfolded the paper。"],
  ["market","周末集市","这个集市每周六上午开放。附近的农户直接向居民出售蔬菜，顾客还可以询问蔬菜是怎样种出来的。","The market opens every Saturday morning. Farmers from nearby villages sell vegetables directly to residents, who can also ask how the vegetables were grown.",["表达每周六上午","说明交易双方","间接疑问句使用陈述语序"],"how the vegetables were grown 是宾语从句。"],
  ["canal","河道步道","旧河道旁新建了一条步道。自步道开放以来，越来越多的居民选择步行去车站，沿途也能看到河上的老桥。","A walking path has been built beside the old canal. Since it opened, more and more residents have chosen to walk to the station, passing an old bridge over the canal along the way.",["完成时表达建成或持续变化","译出目的地","说明桥的位置"],"since 从句用一般过去时，主句可用现在完成时。"]
].forEach(([id,part,stem,sample,checks,why],i)=>addWritten("translation",id,"workshop",i+1,part,stem,sample,checks,why));

[
  ["label","产品标签","What made the label useful was the small drawing that showed how to open the lid without spilling the soup.","这张标签之所以有用，是因为上面有一幅小图，说明怎样打开盖子才不会把汤洒出来。",["抓住 What 从句","说明图示内容","保留 without 的含义"],"先找 was 两边，再把 that 从句放回 drawing 后面。"],
  ["quiet","安静车厢","Although the sign asked passengers to speak softly, it was the conductor's quiet example that changed the mood of the car.","尽管标牌提醒乘客轻声说话，真正改变车厢气氛的是乘务员自己轻声说话的示范。",["识别让步从句","译出强调对象","car 在此指车厢"],"it was…that 强调示范者的行为。"],
  ["keys","交还钥匙","By the time the last visitor left, the volunteer had already checked every door except the one that led to the garden.","最后一位访客离开时，志愿者已经检查了每一扇门，唯有通向花园的那扇门除外。",["两个动作的先后","保留 except 的范围","the one 指门"],"by the time 引出的过去时间是检查动作的参照点。"],
  ["lamp","台灯设计","The lamp can be adjusted with one hand, a feature that matters to readers who often hold a book in the other.","这盏灯用一只手就能调节。对于经常用另一只手拿书的读者来说，这一设计很重要。",["指出可单手调节","说清 feature 所指","译出读者的具体情况"],"a feature 概括前面整件事，译成独立一句更自然。"],
  ["weather","预报的条件","Unless the wind drops before noon, the boats that usually take visitors across the lake will remain at the dock.","除非中午前风势减弱，否则那些平时载游客渡湖的船将继续停在码头。",["unless 的否定条件","保留中午前","定语从句修饰船"],"drop 描述风势减弱，remain 指继续停留。"],
  ["notice","公告时间","It was only after the meeting ended that the students realized the notice referred to next Friday rather than this Friday.","直到会议结束后，学生们才意识到公告指的是下周五，而不是本周五。",["译出时间强调","区分两个周五","交代学生意识到的内容"],"先译 realize 的宾语，再用「直到……才……」连接。"]
].forEach(([id,part,stem,sample,checks,why],i)=>addWritten("en-zh",id,"workshop",i+1,part,stem,sample,checks,why));

[
  ["study-room","预约自习室","Should your college introduce a booking system for quiet study rooms? Write 120–180 words for the student council, supporting your view with a likely benefit and a practical difficulty.","Last month I carried my notes between three buildings before finding a desk. A reservation could have saved that time. Yet a chair should not stand empty for an hour because someone forgot to cancel. A short check-in period would keep unused seats available.",["写给学生会","讨论好处和实施难点","全文 120–180 词"],"可以用一次找座位的经历说明动机，再用签到规则回应反方。"],
  ["reading-circle","读书会邀请","Write a 120–180 word invitation to an English reading circle. Tell first-year students what happens at one meeting and why a hesitant reader might enjoy it.","You do not need to finish a novel before you join us. At our next meeting, each pair will read the same short scene and choose one line to discuss. I joined last spring because I wanted to listen before speaking; that is still welcome here.",["读者是新生","交代活动内容和参加方式","全文 120–180 词"],"用一次活动的流程减少陌生感，结尾补上时间、地点和报名方法。"],
  ["repair-report","活动报道","Write a 120–180 word report for a campus newsletter about a student repair event. Describe what happened and one lesson for the next event.","On Saturday morning a student brought in a lamp that had been dark for two years. A volunteer traced the problem to a loose switch while its owner watched. By noon people were still waiting outside, so next time the organizers plan to offer appointments.",["用过去时报道事件","写一个具体事例","全文 120–180 词"],"报道中可交代时间、现场细节以及下一次的改进。"],
  ["orientation","新生建议","Write 120–180 words advising a new student how to get comfortable in an unfamiliar city. Develop one suggestion with an example from daily life.","My first familiar place was a bus stop. I chose one route on Saturday, rode it to the last stop, and walked part of the way back. The next week, landmarks on that route helped me give directions to a classmate.",["围绕一个建议展开","例子能够支持建议","全文 120–180 词"],"可以补写如何选择安全可行的路线，以及熟悉城市带来的改变。"]
].forEach(([id,part,stem,sample,checks,why],i)=>addWritten("writing",id,"workshop",i+1,part,stem,sample,checks,why));

[
  ["lost-item","失物招领","You find a notebook on a bus. Explain to a classmate how you would try to return it and how you would check who owns it.","I'd leave it with the driver and tell my class group where I found it. I would ask anyone claiming it to describe the drawing on the first page.",["交代第一步","说明联系途径","设计核实方式"],"用 I'd… 组织行动，ask someone to describe… 给出核实细节。"],
  ["schedule","协商排期","Your group can meet only twice before a presentation. Suggest how to use each meeting and respond to a teammate who wants to skip rehearsal.","I'd use the first meeting to agree on one message and divide the work. In the second, we could time just the opening and the handovers. That short rehearsal would catch gaps without taking the whole evening.",["说明两次会议的用途","回应同伴顾虑","解释排练价值"],"用一个短排练方案回应时间压力。"],
  ["directions","校园指路","A visitor cannot find a lecture hall. Give directions using two landmarks, then check that the visitor understands.","Go past the bookstore and turn left at the clock. The hall is the glass building just behind it. Would you like me to show you the turn on this map?",["使用两个地标","说明转向","确认对方是否理解"],"先确定行动顺序，再用问题确认。"],
  ["skill","教一项技能","Describe a skill you learned from someone outside class. What did the person do that helped you improve?","My uncle taught me how to sharpen a pencil with a knife for sketching. He let me watch his grip, then asked me to copy it slowly. His feedback was about one movement at a time, so I knew exactly what to change.",["讲清技能","描述教学动作","说明进步原因"],"少用笼统的 helpful，多说一个你改变了的动作。"],
  ["recording","语音留言","Leave a short voice message for a roommate. Explain a change to your evening plan and offer an alternative.","Hi Jo, the workshop is running late, so I won't make the six o'clock show. I can meet you outside the theater at eight, or we could go tomorrow. Let me know which works for you.",["交代变更原因","给出可行备选","邀请对方回复"],"留言中时间要听得清楚，最后留出对方回应的空间。"],
  ["choice","比较社团","Compare two campus clubs for a friend who is shy about speaking English. Recommend one first step and explain why.","The debate club gives you longer turns, but the film club lets people start with a single comment. I'd try the film club first and prepare one question about a scene. That gives you a reason to speak without memorizing a speech.",["比较同一维度","考虑朋友的性格","提出具体起步动作"],"把推荐与对方的实际困难联系起来。"]
].forEach(([id,part,stem,sample,checks,why],i)=>addWritten("speaking",id,"workshop",i+1,part,stem,sample,checks,why));

const englishBank = [...englishQuestions.map(question => ({...question, type:"structure"})), ...englishExtra];
