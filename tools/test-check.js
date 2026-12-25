/* Quality of js/check.js: node tools/test-check.js [-v]
   False alarms: every sentence of the stories, model answers and word examples is correct English, so remarks there are counted against the rules.
   Hits: the wrong sentences in the grammar lessons ("Common mistakes") should get a remark. */
const fs = require('fs'), path = require('path'), vm = require('vm'), root = path.join(__dirname, '..'), verb = process.argv.includes('-v');
const ctx = { window: {}, console, localStorage: { getItem: () => null, setItem() {} } }; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx); run('js/core.js'); ctx.EI = ctx.window.EI; run('data/manifest.js');
const EI = ctx.EI; EI.files.filter(f => !f.startsWith('audio/')).forEach(run); EI.index(); run('js/check.js'); run('data/forms.js');
let n = 0, bad = 0; const by = {}; const say = (s, xs, tag) => xs.forEach(x => { bad++; const k = x.vi.replace(/“.*?”|: .*/g, ''); by[k] = (by[k] || 0) + 1; if (verb) console.log(tag + ' | ' + s.slice(0, x.i) + '[' + s.slice(x.i, x.i + x.n) + '→' + x.fix + ']' + s.slice(x.i + x.n) + ' | ' + x.vi.slice(0, 60)); });
EI.R.forEach(r => { r.S.forEach(o => { n++; say(o.plain, EI.check(o.plain).filter(x => x.n), r.id); }); n++; say(r.write.model, EI.check(r.write.model), r.id + ' model'); });
Object.values(EI.W).forEach(e => { n++; say(e.exPlain, EI.check(e.exPlain).filter(x => x.n), e.w); });
EI.PH.forEach(g => g.ls.forEach(l => { n++; const t = l[0].replace(/[[\]]/g, ''); say(t, EI.check(t).filter(x => x.n), 'phrase'); }));
console.log(Object.entries(by).sort((a, b) => b[1] - a[1]).map(x => x[1] + ' ' + x[0]).join('\n'));
let hit = 0, all = 0; EI.G.forEach(g => g.errors.forEach(e => { const s = e[0].replace(/\s*\(.*\)$/, ''); all++; const xs = EI.check(s).filter(x => x.n); if (xs.length) hit++; else if (verb) console.log('MISSED ' + g.id + ' | ' + s); }));
// common wrong sentences: the first remark must give exactly the right sentence; an empty right side means that the sentence is already correct
const PAIRS = `It depends of the size.|It depends on the size.
He is good in math.|He is good at math.
She is afraid from dogs.|She is afraid of dogs.
He is afraid for his son.|
This part is different with the drawing.|This part is different from the drawing.
I am responsible of the report.|I am responsible for the report.
I agree to you.|I agree with you.
They agree to the price.|
We are waiting to your answer.|We are waiting for your answer.
We are waiting to meet you.|
This belongs for me.|This belongs to me.
I am worry about the date.|I am worried about the date.
The two parts are similar with each other.|The two parts are similar to each other.
The kit consists in four parts.|The kit consists of four parts.
The customer is not satisfied about the result.|The customer is not satisfied with the result.
According with the drawing, it is OK.|According to the drawing, it is OK.
We must focus in the cause.|We must focus on the cause.
I will participate to the meeting.|I will participate in the meeting.
I will join to the meeting.|I will join the meeting.
There is no need of a new mold.|There is no need for a new mold.
Please pay attention for this point.|Please pay attention to this point.
There is a lack in material.|There is a lack of material.
I need access of the file.|I need access to the file.
I will contact with the supplier.|I will contact the supplier.
We are in contact with the supplier.|
He entered into the room.|He entered the room.
The report is on the attachment.|The report is in the attachment.
He asked to me a question.|He asked me a question.
We measured by a caliper.|We measured with a caliper.
The part is made by plastic.|The part is made of plastic.
The part is made by plastic injection.|
Please send me the file until Friday.|Please send me the file by Friday.
We are open until Friday.|
I cannot finish it until Friday.|
It is same as before.|It is the same as before.
I did the same with the next part.|
The size is over than the limit.|The size is over the limit.
Congratulations for your new job.|Congratulations on your new job.
I prefer tea than coffee.|I prefer tea to coffee.
I was born on 1998.|I was born in 1998.
See you in 3 o'clock.|See you at 3 o'clock.
She goes to home at five.|She goes home at five.
I go to shopping.|I go shopping.
Can you help me checking this?|Can you help me check this?
Let me to know.|Let me know.
Please let me know what do you think.|Please let me know what you think.
I don't know where is the file.|I don't know where the file is.
Do you know when does he arrive?|Do you know when he arrives?
How to fix this problem?|How do I fix this problem?
I very like this job.|I really like this job.
I have worked here since five years.|I have worked here for five years.
I am write to inform you about the result.|I am writing to inform you about the result.
I writing to ask about the drawing.|I am writing to ask about the drawing.
We are measure the part now.|We are measuring the part now.
The part have a burr.|The part has a burr.
The dimension 12 is out tolerance.|The dimension 12 is out of tolerance.
The dimension is out of the tolerance.|The dimension is out of tolerance.
Please help to check it.|Please check it.
I will back tomorrow.|I will be back tomorrow.
I will reply you soon.|I will reply to you soon.
I sent to you the report.|I sent you the report.
Please find attached the report file.|Please find attached the report.
We will improve it as soon as possible as.|We will improve it as soon as possible.
The sample was arrive yesterday.|The sample arrived yesterday.
We didn't received the file.|We didn't receive the file.
We don't have received your email.|We haven't received your email.
He don't know.|He doesn't know.
Did you received my email?|Did you receive my email?
When you will send the parts?|When will you send the parts?
What time you start?|What time do you start?
Why you change the drawing?|Why do you change the drawing?
How many cavity does the mold have?|How many cavities does the mold have?
There are 5 sample.|There are 5 samples.
I measured five sample.|I measured five samples.
We need more informations.|We need more information.
Thank you for your informations.|Thank you for your information.
Please give me an advice.|Please give me some advice.
This problem is happened yesterday.|This problem happened yesterday.
It is depend on the material.|It depends on the material.
The result is depends on the operator.|The result depends on the operator.
All dimension are OK.|All dimensions are OK.
Each parts has a number.|Each part has a number.
One of the part is broken.|One of the parts is broken.
Most of part is good.|Most of the part is good.
The quality is more better.|The quality is better.
This is the most best way.|This is the best way.
This tool is more cheap than that one.|This tool is cheaper than that one.
He is taller me.|He is taller than me.
The new mold is good than the old one.|The new mold is better than the old one.
I have 25 years old.|I am 25 years old.
I am 25 years.|I am 25 years old.
My company have 200 people.|My company has 200 people.
Yesterday I go to the customer.|Yesterday I went to the customer.
Last week we measure 20 parts.|Last week we measured 20 parts.
I am very interesting in this job.|I am very interested in this job.
I am boring with this work.|I am bored with this work.
We need confirm the size.|We need to confirm the size.
You should to check it.|You should check it.
He can speaks English.|He can speak English.
I must to go now.|I must go now.
I want go home.|I want to go home.
I want that you check it.|I want you to check it.
He made me to do it.|He made me do it.
The boss told me check the parts.|The boss told me to check the parts.
Although the part is OK but the customer rejected it.|Although the part is OK, the customer rejected it.
Because of the mold is worn, we stop.|Because the mold is worn, we stop.
Despite of the delay, we shipped it.|Despite the delay, we shipped it.
If the part will be NG, call me.|If the part is NG, call me.
I hope you will good health.|I hope you are in good health.
Wish you have a nice day.|Have a nice day.
I am student.|I am a student.
She is best worker.|She is the best worker.
I play the football.|I play football.
I go to the work by the bus.|I go to work by the bus.
In the last week, I was sick.|Last week, I was sick.
This is the drawing what you need.|This is the drawing that you need.
The man which works here is my friend.|The man who works here is my friend.
I look forward your reply.|I look forward to your reply.
Looking forward to receive your reply.|Looking forward to receiving your reply.
I am appreciate your help.|I appreciate your help.
We are apologize for the delay.|We apologize for the delay.
Sorry for my late reply you.|Sorry for my late reply to you.
Sorry about late.|Sorry for being late.
Please check and feedback to me.|Please check and give me feedback.
Please kindly to check.|Please check.
I already have sent it.|I have already sent it.
I just have finished.|I have just finished.
The measuring result is 12.05 millimeter.|The measuring result is 12.05 millimeters.
We use for measure the hole.|We use it to measure the hole.
The machine is not work.|The machine does not work.
This machine is using to measure holes.|This machine is used to measure holes.
I used CMM for check it.|I used CMM to check it.
He said me that it was OK.|He told me that it was OK.
I think so that it is OK.|I think that it is OK.
So that, we changed it.|So, we changed it.
Beside, the size is NG.|Besides, the size is NG.
In my opinion, I think it is OK.|In my opinion, it is OK.
According to me, it is OK.|In my opinion, it is OK.
The both parts are OK.|Both parts are OK.
Both of parts are OK.|Both parts are OK.
Another parts are OK.|Other parts are OK.
Other part is OK.|Another part is OK.
Every parts are checked.|Every part is checked.
Much parts are NG.|Many parts are NG.
A lot of part are NG.|A lot of parts are NG.
There is many problems.|There are many problems.
There are a problem.|There is a problem.
It has a problem in here.|It has a problem here.
Dear Mr. Kim, thank for your email.|Dear Mr. Kim, thank you for your email.
We have found the reason of the burr.|We have found the reason for the burr.
The mold will be repair before 20 May.|The mold will be repaired before 20 May.
We will send you new sample on next Monday.|We will send you new sample next Monday.
Please advice us what to do.|Please advise us what to do.
The customer didn't agree our proposal.|The customer didn't agree with our proposal.
I am not understand this note on the drawing.|I don't understand this note on the drawing.
What is the mean of this symbol?|What is the meaning of this symbol?
The gap is about 0.1 mm larger than drawing.|The gap is about 0.1 mm larger than the drawing.
We have to waiting for the result.|We have to wait for the result.
The parts are not same color.|The parts are not the same color.
Could you send again the file?|Could you send the file again?
I can't open file.|I can't open the file.
He asked me that where the report was.|He asked me where the report was.
It's depend on you.|It depends on you.
If we have more time, we can to do better.|If we have more time, we can do better.
I have two brother and one sister.|I have two brothers and one sister.
My wife is work in a bank.|My wife works in a bank.
I like very much this book.|I like this book very much.
Last night I sleep at 11.|Last night I slept at 11.
When I was child, I lived in a village.|When I was a child, I lived in a village.
There is a lot of people in the room.|There are a lot of people in the room.
I didn't went to the class yesterday.|I didn't go to the class yesterday.
She don't like coffee.|She doesn't like coffee.
Do you can help me?|Can you help me?
How much people work here?|How many people work here?
I have been to Hanoi last year.|I went to Hanoi last year.
All the parts was good.|All the parts were good.
We need to check it more careful.|We need to check it more carefully.
This machine is old, but it's still work well.|This machine is old, but it still works well.
Because he was sick so he stayed at home.|Because he was sick, he stayed at home.
He is the person who he designed the mold.|He is the person who designed the mold.
The size of hole is too big.|The size of the hole is too big.
We will have meeting tomorrow.|We will have a meeting tomorrow.
You need to pay more attention at the datum.|You need to pay more attention to the datum.
We are check the parts now, and I will report later.|We are checking the parts now, and I will report later.
The hole position is out from the tolerance.|The hole position is out of tolerance.
I have already told to my manager.|I have already told my manager.
The new gauge is more accuracy than the old one.|The new gauge is more accurate than the old one.
It is important that to check the datum first.|It is important to check the datum first.
Please response before noon.|Please respond before noon.
The box contain 50 parts.|The box contains 50 parts.
We hope that you can to understand our situation.|We hope that you can understand our situation.
The parts were sended by air.|The parts were sent by air.
I feel very tiring after work.|I feel very tired after work.
Nowaday, many people use phone to learn English.|Nowadays, many people use phone to learn English.
She is study at university.|She studies at university.
We are looking forward to see you.|We are looking forward to seeing you.
This part need to be rework.|This part needs to be rework.
Two of the five part failed.|Two of the five parts failed.
You are right, I made mistake.|You are right, I made a mistake.
My phone is out battery.|My phone is out of battery.
Can you speak more slow, please?|Can you speak more slowly, please?
I forgot bring my notebook.|I forgot to bring my notebook.
We have two option for this issue.|We have two options for this issue.
I will discuss it to my manager tomorrow.|I will discuss it with my manager tomorrow.
We found that some parts have scratch.|We found that some parts have scratches.
The dimension is fail at cavity 3.|The dimension fails at cavity 3.
All of dimension pass.|All dimensions pass.
The part is deform after 24 hours.|The part is deformed after 24 hours.
I am very exciting to join your team.|I am very excited to join your team.
Would you mind to send me the file again?|Would you mind sending me the file again?
We are not able finish it today.|We are not able to finish it today.
It is hard for measure this hole.|It is hard to measure this hole.
The operator didn't followed the MSOP.|The operator didn't follow the MSOP.
He used to working at night.|He used to work at night.
I have a good news for you.|I have good news for you.
Can I ask you question?|Can I ask you a question?
We should discuss about this in the meeting.|We should discuss this in the meeting.
I am thinking to change my job.|I am thinking about changing my job.
Thank you for send me the file.|Thank you for sending me the file.
We are sorry for the late.|We are sorry for the delay.
How is the weather look like?|What does the weather look like?
My boss said me to wait.|My boss told me to wait.
I have to do overtime in this weekend.|I have to do overtime this weekend.
We ship 500 parts yesterday.|We shipped 500 parts yesterday.
The report was sent since Monday.|The report was sent on Monday.
Don't forget to checking the gauge.|Don't forget to check the gauge.
We decided don't change the design.|We decided not to change the design.
These result are not reliable.|These results are not reliable.
It took me two hour to finish.|It took me two hours to finish.
The machine stop suddenly this morning.|The machine stopped suddenly this morning.
I will go to there next week.|I will go there next week.
There were a mistake in the table.|There was a mistake in the table.
He work as a engineer for Goodview.|He works as a engineer for Goodview.
Each cavity have five samples.|Each cavity has five samples.
The parts which made in China are cheaper.|The parts made in China are cheaper.
We have a lots of problems.|We have a lot of problems.
I am a quality engineer, and my work is measure plastic part.|I am a quality engineer, and my work is to measure plastic part.
In my free time, I am often read book.|In my free time, I often read book.
My company is in a industrial zone near Hanoi.|My company is in an industrial zone near Hanoi.
I called to the mold maker and he told that he will fix it.|I called the mold maker and he told that he will fix it.
He come to our factory in the afternoon.|He comes to our factory in the afternoon.
We checked the pin together, and we saw that it was wear.|We checked the pin together, and we saw that it was worn.
The new pin will be arrive on Monday.|The new pin will arrive on Monday.
I hope the result will better than last time.|I hope the result will be better than last time.
I learn English because of my job need it.|I learn English because my job needs it.
Everyday I read one story and write three sentence.|Every day I read one story and write three sentence.
Sometime I don't know how to say a word.|Sometimes I don't know how to say a word.
My daughter like the story about the ducks.|My daughter likes the story about the ducks.
I feel happy when I can understand everythings.|I feel happy when I can understand everything.
Our boss is not in office today.|Our boss is not in the office today.
This morning I have a meeting with supplier.|This morning I have a meeting with the supplier.
The mold is under repairing.|The mold is under repair.
I have checked it already yesterday.|I checked it already yesterday.
We will do the FAI after receive the samples.|We will do the FAI after receiving the samples.
Before send the report, please check it.|Before sending the report, please check it.
The parts are packed in the box careful.|The parts are packed in the box carefully.
The result of today is better yesterday.|The result of today is better than yesterday.
I don't sure about this dimension.|I am not sure about this dimension.
Are you agree with this method?|Do you agree with this method?
Do you available tomorrow?|Are you available tomorrow?
We have not enough samples.|We don't have enough samples.
The drawing is lack of tolerance.|The drawing lacks tolerance.
The hole is smaller 0.02 mm than the tolerance.|The hole is 0.02 mm smaller than the tolerance.
We suggest customer accept this deviation.|We suggest the customer accept this deviation.
We must wait the parts cool down.|We must wait for the parts to cool down.
The operator measure wrong.|The operator measure incorrectly.
He asked me why did I late.|He asked me why I was late.
I am a man like football.|I am a man who likes football.
There are some peoples in the office.|There are some people in the office.
My job is very hardly.|My job is very hard.
I live with my parent.|I live with my parents.
It have many error in this file.|It has many error in this file.
The number of defect is increase.|The number of defect increases.
We hope receive your order soon.|We hope to receive your order soon.
Thank you very much for your supporting.|Thank you very much for your support.
I will try my best for finish it on time.|I will try my best to finish it on time.
We usually meets on Monday.|We usually meet on Monday.
The meeting was cancel.|The meeting was canceled.
You can see it at the picture.|You can see it in the picture.
I put it on the attached file.|I put it in the attached file.
We need to discuss more detail.|We need to discuss in more detail.
All the cavity have the same problem.|All the cavities have the same problem.
The size is not stable, it is change every shot.|The size is not stable, it changes every shot.
The tool is not enough hard.|The tool is not hard enough.
The new one is same to the old one.|The new one is the same as the old one.
We only have two CMM machine.|We only have two CMM machines.
I am used to work at night.|I am used to working at night.
She is good at to speak English.|She is good at speaking English.
In here we have many trees.|Here, we have many trees.
Hello Tom, sorry I reply late.|Hello Tom, sorry for the late reply.
The FAI report is finish but I need my manager sign.|The FAI report is finished but I need my manager sign.
We measure 32 cavity and all result is pass.|We measure 32 cavities and all result is pass.
Only cavity 5 is little bigger.|Only cavity 5 is a little bigger.
I don't know the customer accept it or not.|I don't know if the customer accepts it or not.
Can you tell me the meaning of this word is what?|Can you tell me what this word means?
The supplier promise ship on Friday but they did not.|The supplier promise to ship on Friday but they did not.
Until now we don't receive any part.|Until now, we haven't received any part.
I must to work overtime for complete the report.|I must work overtime for complete the report.
The CMM is broke so we use VMM instead of.|The CMM is broken so we use VMM instead of.
I have experience in measure plastic part 5 years.|I have experience in measuring plastic part 5 years.
My responsible is check quality of product.|My responsibility is to check quality of product.
I joined the company from 2021.|I joined the company in 2021.
I want improve my English for talk with customer.|I want to improve my English for talk with customer.
After the lunch, I go to workshop.|After lunch, I go to workshop.
The noise in there is very loud.|The noise there is very loud.
My colleague he is very friendly.|My colleague is very friendly.
We often go eat together.|We often go out to eat together.
In the weekend I stay home with family.|On the weekend I stay home with family.
My daughter is 5 year old.|My daughter is 5 years old.
She like watching cartoon very much.|She likes watching cartoon very much.
Last month we have a trip to beach.|Last month we had a trip to beach.
The weather was very hot but we feel happy.|The weather was very hot but we felt happy.
I hope next year I will can speak English better.|I hope next year I will be able to speak English better.
Please give me an advice how to learn new word.|Please give me some advice how to learn new word.
I forget many word after one week.|I forget many words after one week.
Listening is most difficult for me.|Listening is the most difficult for me.
I never been to other country.|I have never been to other country.
I dream to visit Japan one time.|I dream of visiting Japan one time.
If I have money, I will buy new car.|If I have money, I will buy a new car.
He looks like tired today.|He looks tired today.
This phone is belong to who?|This phone belongs to who?
Yesterday was rain all day.|Yesterday it rained all day.
There is no body in the room.|There is nobody in the room.
I need your support to checking the drawing again.|I need your support to check the drawing again.
The position of hole 5 is not correct with the drawing.|The position of hole 5 is different from the drawing.
Please inform me if you have any change.|Please inform me if you have any changes.
We already fixed the mold and make new sample.|We already fixed the mold and made new sample.
The flash is appear at the parting line.|The flash appears at the parting line.
The gate mark is too high, need to cut it.|The gate mark is too high, so we need to cut it.
We think that the reason come from the cooling time.|We think that the reason comes from the cooling time.
Cooling time is not enough so the part shrink a lot.|Cooling time is not enough so the part shrinks a lot.
How about your opinion?|What is your opinion?
We can not ship because waiting for your approval.|We cannot ship because waiting for your approval.
We used pin gauge to checking the hole.|We used a pin gauge to checking the hole.
After discuss with the mold team, we decided to polishing the core.|After discussing with the mold team, we decided to polishing the core.
The dimension change from 10.02 to 10.08 after one day.|The dimension changed from 10.02 to 10.08 after one day.
It is mean the part is still shrinking.|It means the part is still shrinking.
I suggest we should wait 24 hours before measure.|I suggest we should wait 24 hours before measuring.
All the data is in the file which I attached it.|All the data is in the file which I attached.
There is a different between two report.|There is a difference between two report.
Could you explain more clearly for me?|Could you explain it to me more clearly?
We are not understand the note number 3.|We don't understand the note number 3.
Is the tolerance apply for all holes?|Does the tolerance apply for all holes?
The surface has many scratch and it look not good.|The surface has many scratch and it looks not good.
Please remind the operator wear gloves.|Please remind the operator to wear gloves.
The meeting will start on 9 am tomorrow.|The meeting will start at 9 am tomorrow.
Who is join the meeting?|Who will join the meeting?
I can't join because I'm busy with other job.|I can't join because I'm busy with another job.
Let discuss about it next week.|Let discuss it next week.
During I am away, please contact Mr. Nam.|While I am away, please contact Mr. Nam.
He will support you instead me.|He will support you instead of me.
It's my pleasure to working with you.|It's my pleasure to work with you.
Dear Laura, I got your email and I will reply you detail tomorrow.|Dear Laura, I got your email and I will reply to you detail tomorrow.
We received 3 box of parts this morning.|We received 3 boxes of parts this morning.
One box is damage because the shipping company drop it.|One box is damaged because the shipping company drop it.
I took some photo and attached in this email.|I took some photos and attached in this email.
Please help me contact to the shipping company.|Please help me contact the shipping company.
Do we need return the parts to you?|Do we need to return the parts to you?
I think someone was mixed the labels.|I think someone mixed the labels.
We will sort all part and report you the quantity.|We will sort all parts and report you the quantity.
If you need more information, feel free contact me.|If you need more information, feel free to contact me.
The new inspector is still learn how to use the CMM.|The new inspector is still learning how to use the CMM.
He make many mistakes when he read the drawing.|He makes many mistakes when he read the drawing.
I trained him three hour every day.|I trained him three hours every day.
Next month he will take the exam for get the certificate.|Next month he will take the exam for getting the certificate.
I am proud about him.|I am proud of him.
In the meeting, the manager said us that sales is going down.|In the meeting, the manager told us that sales is going down.
Every department have to save cost.|Every department has to save cost.
We are not allow to buy new tools this year.|We are not allowed to buy new tools this year.
Therefore we must careful with the old ones.|Therefore we must be careful with the old ones.
Can you give me some suggest?|Can you give me some suggestions?
My phone was stolen in last night.|My phone was stolen last night.
I was very angry and don't know what to do.|I was very angry and didn't know what to do.
The police asked me many question.|The police asked me many questions.
They said they will call me when they will find it.|They said they will call me when they find it.
I am waiting since two weeks.|I am waiting for two weeks.
Life is not easy as we think.|Life is not as easy as we think.
Anyway, thank you for listening me.|Anyway, thank you for listening to me.`.split('\n').map(l => l.split('|')); let miss = 0;
PAIRS.forEach(([w, r]) => { const x = EI.check(w).filter(q => q.n), got = x.length ? EI.checkFix(w, x[0]) : ''; if (got !== r) { miss++; console.log('PAIR ' + w + ' -> ' + (got || '(no remark)') + ' ; expected ' + (r || '(no remark)')); } });
console.log(PAIRS.length - miss + ' of ' + PAIRS.length + ' typical sentences');
console.log('false alarms ' + bad + ' in ' + n + ' correct sentences (' + (bad / n * 100).toFixed(2) + '%), hits ' + hit + ' of ' + all + ' wrong sentences');
if (miss || bad / n > 0.005 || hit / all < 0.3) process.exit(1);
