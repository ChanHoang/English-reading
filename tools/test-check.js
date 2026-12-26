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
const PAIRS = `Paris defined it, and its copies slowly became different.|
Is half past five possible?|
Can we agree before the next build?|
Nobody knows if it will still be there.|
What do you need to measure it?|
He wanted to have more light in the evening.|
This is the first time I have worked with this machine.|
This is the first time I see it.|This is the first time I have seen it.
He dared to not follow the rule.|He dared not to follow the rule.
He had only five minutes for decide.|He had only five minutes to decide.
This makes me remember about my first day.|This makes me remember my first day.
The alarm rang but there is no fire.|The alarm rang but there was no fire.
I was busying with my report.|I was busy with my report.
He told me that must go out.|He told me that I had to go out.
The lesson is that don't believe the computer.|The lesson is that we should not believe the computer.
My eyes is not good.|My eyes are not good.
Nowadays, people travel by plane is very common.|Nowadays, traveling by plane is very common.
It is cheaper than before many times.|It is many times cheaper than before.
In the past, a letter need one month to arrive.|In the past, a letter needs one month to arrive.
Technology is helpful, but it also have some bad effects.|Technology is helpful, but it also has some bad effects.
Children play phone too much.|Children play on the phone too much.
He can play for 30 minutes one day.|He can play for 30 minutes a day.
There was 28 men on the ice.|There were 28 men on the ice.
I like this story than the last one.|I like this story more than the last one.
I recommend you should read it.|I recommend that you read it.
A ticket cost one dollar.|
Please forgive if I wrong.|Please forgive me if I am wrong.
We must wait it cool down.|We must wait for it to cool down.
I need to know what dimension are important.|I need to know what dimensions are important.
The drawing is very complicate.|The drawing is very complicated.
I use the CMM because it more accurate.|I use the CMM because it is more accurate.
I found that all the parts was small.|I found that all the parts were small.
We waited one day and measure it again.|We waited one day and measured it again.
Every day have a new problem.|Every day there is a new problem.
There is always new thing to learn.|There is always something new to learn.
The customer needs the report hurry.|The customer needs the report urgently.
I want to become to a team leader.|I want to become a team leader.
I want to be a team leader and can speak English well.|I want to be a team leader and be able to speak English well.
The part comes out from the mold.|The part comes out of the mold.
We now have a monthly check.|
I'm write to you about the samples.|I'm writing to you about the samples.
Our team was check the parts.|Our team was checking the parts.
Please send us the old sample for compare.|Please send us the old sample for comparison.
Please open box carefully.|Please open the box carefully.
Our boss very worry about this project.|Our boss is very worried about this project.
Please see in the attached.|Please see the attached file.
Dimension 7 was failed.|Dimension 7 failed.
The operator use wrong tool.|The operator uses wrong tool.
There is no enough time.|There is not enough time.
I think it better to meet online.|I think it is better to meet online.
I am little nervous.|I am a little nervous.
My English is not enough good.|My English is not good enough.
There is not enough cheap housing.|
The part is bigger compare with last time.|The part is bigger compared with last time.
She is very kindness.|She is very kind.
I will stay home and learning English.|I will stay home and learn English.
I helped my mother cooked dinner.|I helped my mother cook dinner.
It was delicious more than the soup in the restaurant.|It was more delicious than the soup in the restaurant.
This box is big more than that one.|This box is bigger than that one.
I should be more brave.|I should be braver.
I am afraid about the future.|I am afraid of the future.
My parents don't allow because it is dangerous.|My parents don't allow it because it is dangerous.
They are getting old and older.|They are getting older and older.
I am very good in chess.|I am very good at chess.
I have played it since I am 10 years old.|I have played it since I was 10 years old.
This is a park where I often go there.|This is a park where I often go.
I met his son who work in Japan.|I met his son who works in Japan.
He was afraid for his family.|
That why the value was bigger.|That's why the value was bigger.
He put the part into fixture not correctly.|He did not put the part into the fixture correctly.
The value is bigger than real.|The value is bigger than the real value.
We re-trained for him yesterday.|We re-trained him yesterday.
The measurement system is not accept.|The measurement system is not accepted.
Each part measure 3 times.|Each part will be measured 3 times.
We want to change the way of measure.|We want to change the way of measuring.
Please check it before run T1.|Please check it before running T1.
Datum B is too short for make a line.|Datum B is too short to make a line.
Can you support us to clarify this note?|Can you help us clarify this note?
In note 5 of drawing said that burrs are not allowed.|Note 5 of the drawing says that burrs are not allowed.
All radius are 0.5 max.|All radii are 0.5 max.
We must fix it by clamp before measuring.|We must fix it with a clamp before measuring.
If the part not flat, the result is wrong.|If the part is not flat, the result is wrong.
We need your agree to use the clamp.|We need your agreement to use the clamp.
The diameter is increase 0.03 mm.|The diameter has increased by 0.03 mm.
Due to the holiday so we can't answer you.|Due to the holiday, we can't answer you.
I am in charge for this project.|I am in charge of this project.
Please contact directly to me.|Please contact me directly.
We need it soon to can start on time.|We need it soon so that we can start on time.
We suggest that the customer open the tolerance.|
He asked that the part be measured again.|
Please find the attached is updated report.|Please find attached the updated report.
We changed it follow your comment.|We changed it according to your comment.
We can't promise that no burr.|We can't promise that there is no burr.
Please let us know your thinking.|Please let us know what you think.
If you need we do 100% inspection, tell us.|If you need us to do 100% inspection, tell us.
The sample will be delay two days.|The sample will be delayed by two days.
I call to confirm about the meeting.|I am calling to confirm the meeting.
Please tell her call me back.|Please tell her to call me back.
My name is Kai, 28 years old.|My name is Kai, and I am 28 years old.
I have experience 5 years in quality.|I have 5 years of experience in quality.
I have experience in measurement plastic parts.|I have experience in measuring plastic parts.
I can use Excel good.|I can use Excel well.
I also know read drawings.|I also know how to read drawings.
My strong point is careful.|My strong point is that I am careful.
I want to apply this position.|I want to apply for this position.
It is a shark which live 400 years.|It is a shark which lives 400 years.
They looked at it eyes.|They looked at its eyes.
It is a place, where is very cold.|It is a place where it is very cold.
It lives long because it live slowly.|It lives long because it lives slowly.
It swims very slow.|It swims very slowly.
We want to make people life better.|We want to make people's lives better.
I wonder what do it eat.|I wonder what it eats.
But he read it again with a friend.|
I sent it two days ago but still not get your reply.|I sent it two days ago but I still have not received your reply.
We can't scan it because of the clamp blocks the way.|We can't scan it because the clamp blocks the way.
Our suggestion is scan it two times.|Our suggestion is to scan it two times.
The attached is some pictures.|Attached are some pictures.
The certificate will expired next week.|The certificate will expire next week.
There are different between your result and our result.|There is a difference between your result and our result.
You was right.|You were right.
I started working here since 2021.|I started working here in 2021.
My duty is handle the documents.|My duty is to handle the documents.
We must handle the customer complain.|We must handle the customer complaint.
The job was so stress.|The job was so stressful.
I like measure things.|I like measuring things.
The most difficult thing for me is communicate by English.|The most difficult thing for me is communicating in English.
My friend advised me to not translate every word.|My friend advised me not to translate every word.
I understand about 70 percents of the story.|I understand about 70 percent of the story.
I hope I can get a salary higher.|I hope I can get a higher salary.
Let go to the park.|Let's go to the park.
I know a coffee shop have a nice view.|I know a coffee shop that has a nice view.
The room has very nice view.|The room has a very nice view.
When customers complain, they are often right.|
I will talk about the result of new project.|I will talk about the result of the new project.
First part is about the drawing.|The first part is about the drawing.
We have total 45 dimensions.|We have a total of 45 dimensions.
This dimension is difficult control.|This dimension is difficult to control.
We suggest customer to open the tolerance.|We suggest that the customer open the tolerance.
Anyone have question?|Does anyone have any questions?
If no, I will continue.|If not, I will continue.
Let's go to next page.|Let's go to the next page.
I couldn't hear you clear.|I couldn't hear you clearly.
I need to ask idea from my manager.|I need to ask my manager for ideas.
Could you speak more slower?|Could you speak more slowly?
Thank you for understand.|Thank you for understanding.
The problem will solve before Friday.|The problem will be solved before Friday.
Our engineers are try their best.|Our engineers are trying their best.
The meeting will start from 9 o'clock.|The meeting will start at 9 o'clock.
He lived alone in island for four years.|He lived alone on an island for four years.
He almost couldn't speak.|He could hardly speak.
If it was me, I can't live there.|If it was me, I couldn't live there.
I was happy but it just a dream.|I was happy but it was just a dream.
I have two childrens.|I have two children.
They both likes music.|They both like music.
I read a story for them every night.|I read a story to them every night.
It has been a long time I don't visit my hometown.|It has been a long time since I visited my hometown.
Think about it for a moment.|
Sorry because reply late.|Sorry for the late reply.
The line is in the middle, so it not affect to the appearance.|The line is in the middle, so it does not affect the appearance.
They can finish modify the mold in 7 days.|They can finish modifying the mold in 7 days.
We will start if you approval the plan.|We will start if you approve the plan.
In attachment file, you can see the result.|In the attached file, you can see the result.
The red color mean out of spec.|The red color means out of spec.
We will replace it by other sample.|We will replace it with another sample.
We can wait for next shipment.|We can wait for the next shipment.
Please be noted that our company will close tomorrow.|Please note that our company will close tomorrow.
Have nice weekend!|Have a nice weekend!
The story was so interested that I read it again.|The story was so interesting that I read it again.
There were about 80 thousands people cross the bridge.|There were about 80 thousand people crossing the bridge.
They spent five million pound to fix it.|They spent five million pounds to fix it.
It is more expensive than I think.|It is more expensive than I thought.
I like these stories, especially are the mistakes.|I like these stories, especially the mistakes.
My brother is taller me 5 cm.|My brother is 5 cm taller than me.
He is not strong as me.|He is not as strong as me.
If I am you, I will study harder.|If I were you, I would study harder.
The wound was kept clean.|
We have an urgent issue need to discuss.|We have an urgent issue to discuss.
There are some point need to improve.|There are some points to improve.
Please feedback to me before 5 pm.|Please give me feedback before 5 pm.
We need to know who responsible about this.|We need to know who is responsible for this.
We should change to other type of box.|We should change to another type of box.
He goes to the warehouse for check all the parts.|He goes to the warehouse to check all the parts.
Please check the remain stock.|Please check the remaining stock.
If find any broken parts, tell me.|If you find any broken parts, tell me.
Why did these problem happen?|Why did these problems happen?
The pins is used to locate the part.|The pins are used to locate the part.
Don't use hammer to hit it.|Don't use a hammer to hit it.
Keep it between 20 to 25 degrees.|Keep it between 20 and 25 degrees.
The temperature must keep between 20 and 25 degrees.|The temperature must be kept between 20 and 25 degrees.
Compare to last month, it is better.|Compared to last month, it is better.
The reject rate decrease from 5% to 2%.|The reject rate decreased from 5% to 2%.
How can I register this course?|How can I register for this course?
My English skill still limited.|My English skills are still limited.
Please write in simple way.|Please write in a simple way.
We have been worked together for 5 years.|We have worked together for 5 years.
I always satisfied with your service.|I am always satisfied with your service.
I would like to thank everyone who support me.|I would like to thank everyone who supports me.
Learning the marks is important.|
In that night, he was in a small room.|That night, he was in a small room.
The computer told that they were in danger.|The computer said that they were in danger.
He thought America was attack them.|He thought America was attacking them.
Five is not enough for start a war.|Five is not enough to start a war.
The world would destroyed.|The world would be destroyed.
What I like most in this story is he not a hero.|What I like most in this story is that he is not a hero.
He saved a lot of people life.|He saved a lot of people's lives.
I understand how tired is it.|I understand how tired it is.
Sometimes the light is red but nothing wrong.|Sometimes the light is red but nothing is wrong.
When the alarm ring, we must stop.|When the alarm rings, we must stop.
We should not trust to the machine.|We should not trust the machine.
I want to tell this story for my friends.|I want to tell this story to my friends.
We talk in the lunch time.|We talk at lunchtime.
I with my wife went to the park.|My wife and I went to the park.
I want to buy some thing for Tet.|I want to buy something for Tet.
There were very crowded so we waited.|It was very crowded so we waited.
The price of everything are high.|The price of everything is high.
We bought two kilograms orange.|We bought two kilograms of oranges.
At evening, my friend came to my house.|In the evening, my friend came to my house.
I am writing this diary by English.|I am writing this diary in English.
I will try better next time.|I will try harder next time.
I have ever worked at night.|I have worked at night.
On that evening, he was at home.|
I hope you doing well.|I hope you are doing well.
The average is near to upper limit.|The average is near the upper limit.
The main reason come from the mold.|The main reason comes from the mold.
We changed the tolerance from 0.05 become 0.08.|We changed the tolerance from 0.05 to 0.08.
This dimension is not effect to the function.|This dimension does not affect the function.
It is not critical, so no need to measure it.|It is not critical, so there is no need to measure it.
We are waiting the approval from our customer.|We are waiting for the approval from our customer.
We are waiting the approval from our customer since last week.|We have been waiting for the approval from our customer since last week.
Please support to push the supplier.|Please help us push the supplier.
We will push them reply sooner.|We will push them to reply sooner.
Production will start in the begin of March.|Production will start at the beginning of March.
Please review it and give comment if have.|Please review it and give us your comments if you have any.
We doubt about the fixture.|We have doubts about the fixture.
It was bend when it fell.|It was bent when it fell.
He promised finish it before the weekend.|He promised to finish it before the weekend.
At the present, we use the new one.|At present, we use the new one.
We use the new one to instead of the old one.|We use the new one instead of the old one.
What is the different between position and profile?|What is the difference between position and profile?
As I know, this is correct.|As far as I know, this is correct.
Runout is combine of roundness and concentricity.|Runout is a combination of roundness and concentricity.
Put it in the box which have a label.|Put it in the box which has a label.
My teacher is a friendly people.|My teacher is a friendly person.
I don't have enough time for practice speaking.|I don't have enough time to practice speaking.
I can learn many new vocabulary.|I can learn a lot of new vocabulary.
She teaches very interesting.|She teaches in a very interesting way.
The mold needed repair.|
We have finish measuring the part.|We have finished measuring the part.
There are 2 dimension are not pass.|There are 2 dimensions that do not pass.
It is hard to assembly the cover.|It is hard to assemble the cover.
They said it take five days.|They said it took five days.
Please help us sign on the waiver.|Please help us sign the waiver.
Our team has no the color sample.|Our team has no color sample.
The mean of this symbol is not clear.|The meaning of this symbol is not clear.
It is the distance to the theory center.|It is the distance to the theoretical center.
This part is thicker than other area.|This part is thicker than other areas.
We changed the pressure but it's not effect.|We changed the pressure but it is not effective.
The sink mark still appear on the surface.|The sink mark still appears on the surface.
Please tell us which datum we should use it.|Please tell us which datum we should use.
Let me introduce about my company.|Let me introduce my company.
We are specialize in plastic parts.|We specialize in plastic parts.
We clean it one time per month.|We clean it once a month.
She is the person who responsible for this.|She is the person who is responsible for this.
I read about a man who he walked in front of the car.|I read about a man who walked in front of the car.
I was very nervous and can't say anything.|I was very nervous and couldn't say anything.
I want to speak English fluent.|I want to speak English fluently.
I had to stand until come to the office.|I had to stand until I came to the office.
Yours faithful,|Yours faithfully,
I am Kai, quality engineer from Goodview.|I am Kai, a quality engineer from Goodview.
The part is bad because the mold temperature too high.|The part is bad because the mold temperature is too high.
We already discuss the problem.|We have already discussed the problem.
Can you check this drawing have the new revision or not?|Can you check whether this drawing has the new revision?
We need two days to prepare for ship the parts.|We need two days to prepare to ship the parts.
If we will not receive your answer, we will stop.|If we do not receive your answer, we will stop.
Thank you for your quickly reply.|Thank you for your quick reply.
The two result is different.|The two results are different.
I think the CMM only touch 8 points.|I think the CMM only touches 8 points.
Yesterday have 3 parts with flash.|Yesterday there were 3 parts with flash.
We will more careful with this problem.|We will be more careful with this problem.
Are you free on that time?|Are you free at that time?
Yesterday I have a meeting with the customer.|Yesterday I had a meeting with the customer.
My boss told me rewrite it.|My boss told me to rewrite it.
Please check it and send to me.|Please check it and send it to me.
I can't understand all what they say.|I can't understand everything they say.
If I had more time, I will study every day.|If I had more time, I would study every day.
They are farmers and they work hard.|
Clean the part by dry cloth.|Clean the part with a dry cloth.
Do not press too strong.|Do not press too hard.
The part need keep in the room.|The part needs to be kept in the room.
I am learning English since two months ago.|I have been learning English for two months.
We stayed in there for two nights.|We stayed there for two nights.
We ate many delicious food.|We ate a lot of delicious food.
When I am child, I lived in Hue.|When I was a child, I lived in Hue.
My parents is farmers.|My parents are farmers.
They work hard for give me money.|They work hard to give me money.
The customer requested us improve the surface.|The customer requested us to improve the surface.
The price is not change.|The price does not change.
We will send a car to pick up you.|We will send a car to pick you up.
We have some difficult to measure this radius.|We have some difficulty measuring this radius.
Please tell us how to do.|Please tell us how to do it.
We have re-measure the part.|We have re-measured the part.
The result still same as before.|The result is still the same as before.
We went to the market and eat many good things.|We went to the market and ate many good things.
Many food companies use this machine.|
The mold needs repair.|
When I arrived, everybody already in the meeting room.|When I arrived, everybody was already in the meeting room.
It was the best film I ever see.|It was the best film I have ever seen.
The food was not expensive as in the city.|The food was not as expensive as in the city.
There were some games between the department.|There were some games between the departments.
We helped him to found her.|We helped him to find her.
The director gave gift for the best workers.|The director gave gifts for the best workers.
I have never late.|I have never been late.
I wish the company will organize a trip.|I wish the company would organize a trip.
We known each other for ten years.|We have known each other for ten years.
Nam help me a lot.|Nam helps me a lot.
A good friend is who always listen to you.|A good friend is someone who always listens to you.
We don't meet often like before.|We don't meet as often as before.
I like autumn because weather is cool.|I like autumn because the weather is cool.
The leafs are yellow.|The leaves are yellow.
I like walking in the park and see the trees.|I like walking in the park and seeing the trees.
My wife prefers summer than autumn.|My wife prefers summer to autumn.
She likes swim in the sea.|She likes swimming in the sea.
They eat ice cream even it is cold.|They eat ice cream even when it is cold.
There was no electricity so we used candle.|There was no electricity so we used candles.
He asked me why I late.|He asked me why I was late.
I said sorry to him and start work.|I said sorry to him and started work.
There were eight people joined the meeting.|There were eight people who joined the meeting.
The wall can broken easily.|The wall can break easily.
After meeting, I called the supplier.|After the meeting, I called the supplier.
I got an email of a supplier.|I got an email from a supplier.
We ate noodle in the canteen.|We ate noodles in the canteen.
She told me about her trip in Japan.|She told me about her trip to Japan.
I measured twenty part this morning.|I measured twenty parts this morning.
One part was failed.|One part failed.
My son was already slept.|My son was already asleep.
We moved here since two months ago.|We moved here two months ago.
The children play with they friends.|The children play with their friends.
One of my friend cannot come.|One of my friends cannot come.
Please bring light clothe.|Please bring light clothes.
There was a lot of plate in the kitchen.|There was a lot of plates in the kitchen.
He never went to foreign country.|He never went to a foreign country.
My town is very quiet and have many trees.|My town is very quiet and has many trees.
I like there because the air is fresh.|I like it there because the air is fresh.
My mother cooked many food for us.|My mother cooked a lot of food for us.
I very miss my parents.|I really miss my parents.
I want to thanks everyone in the team.|I want to thank everyone in the team.
I listen to the story in 20 minutes every night.|I listen to the story for 20 minutes every night.
The machine is broken since last week.|The machine has been broken since last week.
My son likes dinosaur.|My son likes dinosaurs.
I bought for him a new book.|I bought him a new book.
We found that the part is too small.|We found that the part was too small.
The supplier promised to fixing the mold.|The supplier promised to fix the mold.
It takes two hours to finished the report.|It takes two hours to finish the report.
My wife cook dinner every day.|My wife cooks dinner every day.
My friend advised me should listen more.|My friend advised me to listen more.
I hope I can speak same him one day.|I hope I can speak like him one day.
We are plan to visit Da Nang.|We are planning to visit Da Nang.
We will test it on next Monday.|We will test it next Monday.
She asked me the sea is how big.|She asked me how big the sea was.
I was on business trip last week.|I was on a business trip last week.
In additional, the box was broken.|In addition, the box was broken.
Please check that this is latest version.|Please check that this is the latest version.
His father dead when he was five.|His father died when he was five.
There had many people in the room.|There were many people in the room.
They found a box of gold and become rich.|They found a box of gold and became rich.
He plays game every night.|He plays games every night.
I come from a small city of Vietnam.|I come from a small city in Vietnam.
He was lived in England for ten years.|He lived in England for ten years.
The machine was stop suddenly.|The machine stopped suddenly.
You cannot go in without ticket.|You cannot go in without tickets.
He broke both his leg.|He broke both his legs.
He fell from the tower and broken his arm.|He fell from the tower and broke his arm.
Sometime I forget a word.|Sometimes I forget a word.
She asks me what does this word mean.|She asks me what this word means.
They check the cable and found the problem.|They checked the cable and found the problem.
The people in the past were very brave.|
The people in the past was very brave.|The people in the past were very brave.
What should I do for improve my speaking?|What should I do to improve my speaking?
I hope you enjoyed the party last night.|
I think the train left an hour ago.|
Two thief ran away.|Two thieves ran away.
After fifty year, he died.|After fifty years, he died.
He sent letters to all doctor in Britain.|He sent letters to all doctors in Britain.
A doctor send letters to people.|A doctor sends letters to people.
In 1951, a doctor send letters to people.|In 1951, a doctor sent letters to people.
One man stop running.|One man stops running.
A teacher feel sad.|A teacher feels sad.
A women lives here.|A woman lives here.
She borrows money for buy bamboo.|She borrows money to buy bamboo.
I hope he can stop smoke soon.|I hope he can stop smoking soon.
Everybody angry with him.|Everybody is angry with him.
Other man is outside.|Another man is outside.
She wrote a story call Frankenstein.|She wrote a story called Frankenstein.
The company does not hire woman.|The company does not hire women.
I want to know they smoke or not.|I want to know if they smoke or not.
The man who make it was rich.|The man who made it was rich.
Ellen Church want to be a pilot.|Ellen Church wants to be a pilot.
It rain every day.|It rains every day.
The story is about spider.|The story is about spiders.
I like drink black coffee.|I like to drink black coffee.
He has ten year experience.|He has ten years of experience.
Reading is more fun than learn grammar.|Reading is more fun than learning grammar.
She tells me a lot of story.|She tells me a lot of stories.
Today I very tired.|Today I am very tired.
I think he is very brave man.|I think he is a very brave man.
We should not afraid of failure.|We should not be afraid of failure.
The hole position out of tolerance.|The hole position is out of tolerance.
Most of tourist come from Korea.|Most tourists come from Korea.
After three years he success.|After three years he succeeds.
He gave me a lot money.|He gave me a lot of money.
I felt inspire by him.|I felt inspired by him.
Every weekend she visits her sister and other doctor.|Every weekend she visits her sister and other doctors.
In the end nobody believe him.|In the end nobody believes him.
They do two things at the same time.|
People say that it is true.|
The boy and the girl fall in love.|
A move like this can save a building.|
A mold insert can be damaged.|
The safety rule was broken.|
Our customer from Germany visit our factory last week.|Our customer from Germany visited our factory last week.
It is a cake name banh dau xanh.|It is a cake named banh dau xanh.
There not many things to do.|There are not many things to do.
The street is full with motorbikes.|The street is full of motorbikes.
Most people here works in factories.|Most people here work in factories.
I don't want move.|I don't want to move.
It was my first times abroad.|It was my first time abroad.
This word is difficult for spell.|This word is difficult to spell.
My company sent me for learn about CMM.|My company sent me to learn about CMM.
Some words are easy remember.|Some words are easy to remember.
I bought it three years before.|I bought it three years ago.
I had bought it three years before.|
I take pictures about people.|I take pictures of people.
I like the faces of old person.|I like the faces of old people.
I spend too much money for it.|I spend too much money on it.
I asked how often do they check the parts.|I asked how often they check the parts.
The gauge was not calibrate.|The gauge was not calibrated.
The battery is run out fast.|The battery runs out fast.
I wait for your answer.|I am waiting for your answer.
Today I learned 15 new word.|Today I learned 15 new words.
Some word is easy.|Some words are easy.
Two country built it.|Two countries built it.
My job is measure too.|My job is measuring too.
The train never late.|The train is never late.
Yesterday we visited a supplier. The factory is clean. We ask many questions.|Yesterday we visited a supplier. The factory is clean. We asked many questions.
In 2019 I go to Japan.|In 2019 I went to Japan.
I lost my wallet in the bus.|I lost my wallet on the bus.
I never forget him.|I will never forget him.
Everybody looked to me.|Everybody looked at me.
I was the only person know the machine.|I was the only person who knows the machine.
If something break in my house, I fix it.|If something breaks in my house, I fix it.
Everyone do the same job.|Everyone does the same job.
Something like that happened last year.|
I learned it from my father when I small.|I learned it from my father when I was small.
Hanoi and Hue is very different.|Hanoi and Hue are very different.
Hanoi is colder as Hue in winter.|Hanoi is colder than Hue in winter.
The gaps get wider as the wind gets stronger.|
I prefer live in Hanoi.|I prefer living in Hanoi.
It has many old street.|It has many old streets.
My head was hurt.|My head hurt.
He gave me some medicines for my cold.|He gave me some medicine for my cold.
He told me to drink water and don't work.|He told me to drink water and not to work.
I stayed at home and watching films.|I stayed at home and watched films.
My job is first article inspect.|My job is first article inspection.
When a new mold arrive, we measure five parts.|When a new mold arrives, we measure five parts.
If one dimension is not pass, I tell him.|If one dimension does not pass, I tell him.
This work need a lot of time.|This work needs a lot of time.
The work needs patient.|The work needs patience.
It is a story about a woman who she lived alone.|It is a story about a woman who lived alone.
I think her is very strong.|I think she is very strong.
I will be bore if I live there.|I will be bored if I live there.
Many traveler visit the town.|Many travelers visit the town.
I recommend this story for my friend.|I recommend this story to my friend.
Do you want come?|Do you want to come?
The party start at 6 p.m.|The party starts at 6 p.m.
There will have food and music.|There will be food and music.
My house is opposite with the school.|My house is opposite the school.
Tell me if you can't coming.|Tell me if you can't come.
We cannot bring the parts today.|
When I am a child, I lived in a village.|When I was a child, I lived in a village.
When I was a child, I live in a small village.|When I was a child, I lived in a small village.
When I was a child, I lived in a village. Every summer we swim in the river.|When I was a child, I lived in a village. Every summer we swam in the river.
When I was a child, we lived near a river. We don't have a phone.|When I was a child, we lived near a river. We didn't have a phone.
When I was a child, I lived in a village. Now I live in the city.|
I use to climb trees.|I used to climb trees.
Many year later, he found the book.|Many years later, he found the book.
He never late.|He is never late.
The man not angry.|The man is not angry.
My mother wants me bring some fruit.|My mother wants me to bring some fruit.
I want ask for a day off.|I want to ask for a day off.
I write to inform you about a problem.|I am writing to inform you about a problem.
The hole out of tolerance.|The hole is out of tolerance.
It is out of tolerance about 0.05 mm.|It is out of tolerance by 0.05 mm.
In my opinion, learn English is important.|In my opinion, learning English is important.
It is a well job.|It is a good job.
Some people says that grammar is boring.|Some people say that grammar is boring.
The number of people is small.|
My house near a river.|My house is near a river.
I am missing the old days.|I miss the old days.
They asked about the measure method.|They asked about the measurement method.
We know each other for ten years.|We have known each other for ten years.
He works like a teacher.|He works as a teacher.
He always helps other.|He always helps others.
He has short hair and wear glasses.|He has short hair and wears glasses.
I am luck to have a friend.|I am lucky to have a friend.
I am happy to have a friend as him.|I am happy to have a friend like him.
My son is having a fever.|My son has a fever.
I already finish the report.|I have already finished the report.
She will check the rest part.|She will check the rest of the parts.
I think cats is cute.|I think cats are cute.
One of the machines is new.|
Many company need people.|Many companies need people.
We found 3 NG part in the box.|We found 3 NG parts in the box.
There is danger in the old mine.|
It depends of the size.|It depends on the size.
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
In my free time, I am often read book.|In my free time, I am often read books.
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
We already fixed the mold and make new sample.|We have already fixed the mold and make new sample.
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
We are not understand the note number 3.|We do not understand the note number 3.
Is the tolerance apply for all holes?|Does the tolerance apply for all holes?
The surface has many scratch and it look not good.|The surface has many scratches and it look not good.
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
I am waiting since two weeks.|I have been waiting for two weeks.
Life is not easy as we think.|Life is not as easy as we think.
Anyway, thank you for listening me.|Anyway, thank you for listening to me.
I very like this movie.|I really like this movie.
Yesterday I go to the hospital with my mother.|Yesterday I went to the hospital with my mother.
We must to finish it today.|We must finish it today.
Please explain me this drawing.|Please explain this drawing to me.
I am working here for two years.|I have been working here for two years.
The parts is not meet the requirement.|The parts do not meet the requirement.
There are many burr on the edge.|There are many burrs on the edge.
I will contact with the supplier tomorrow.|I will contact the supplier tomorrow.
The hole is more bigger than the pin.|The hole is bigger than the pin.
We need discuss about the schedule.|We need to discuss the schedule.
My company have 200 workers.|My company has 200 workers.
I am agree with your opinion.|I agree with your opinion.
She is good in math.|She is good at math.
He said me that the mold was ready.|He told me that the mold was ready.
The result depend on the temperature.|The result depends on the temperature.
I have not receive your email.|I have not received your email.
Which day do you can come?|Which day can you come?
We are lack of time.|We lack time.
This is the first time I see this problem.|This is the first time I have seen this problem.
If I will have time, I will call you.|If I have time, I will call you.
I look forward to hear from you.|I look forward to hearing from you.
The report was sent yesterday by I.|The report was sent yesterday by me.
She don't know how to use the gauge.|She doesn't know how to use the gauge.
I did not went to work.|I did not go to work.
There is two ways to measure it.|There are two ways to measure it.
He has a experience of five years.|He has an experience of five years.
The surface is very smooth, but it have a scratch.|The surface is very smooth, but it has a scratch.
The information are not correct.|The information is not correct.
We received the goods in Friday.|We received the goods on Friday.
Please reply me soon.|Please reply to me soon.
I used to working at night.|I used to work at night.
It is easy for understand.|It is easy to understand.
I want that you check it again.|I want you to check it again.
The customer complain about the color.|The customer complains about the color.
Despite of the rain, we went out.|Despite the rain, we went out.
I am sure he will comes.|I am sure he will come.
What does this word means?|What does this word mean?
He is the most tall person in our team.|He is the tallest person in our team.
We can not found the root cause.|We cannot find the root cause.
My English is not good enough for join the meeting.|My English is not good enough to join the meeting.
After finish the test, please send me the data.|After finishing the test, please send me the data.
All of parts are passed.|All the parts are passed.
How to solve this problem?|How do I solve this problem?
The size is bigger compare with last time.|The size is bigger compared with last time.
We have many works to do this week.|We have a lot of work to do this week.
The operator forgot to turned off the machine.|The operator forgot to turn off the machine.
I will send you the report when I will finish it.|I will send you the report when I finish it.
Because the mold is old, so we need to repair it.|Because the mold is old, we need to repair it.
She told that the parts were good.|She said that the parts were good.
I have worked here since three years.|I have worked here for three years.
Could you please to confirm the date?|Could you please confirm the date?
The box is weight 12 kg.|The box weighs 12 kg.
The new gauge cost is too much expensive.|The new gauge cost is too expensive.
Dear Mr. Smith, I am write to inform you about the delay.|Dear Mr. Smith, I am writing to inform you about the delay.
They said that the lid can not close tight.|They said that the lid cannot close tight.
All of them has the same problem.|All of them have the same problem.
The gap is bigger than drawing 0.15 mm.|The gap is 0.15 mm bigger than the drawing.
We think the reason is come from the cooling time.|We think the reason comes from the cooling time.
Our mold team will repair the mold in next Monday.|Our mold team will repair the mold next Monday.
During this time, we will stop to ship the goods.|During this time, we will stop shipping the goods.
We are very sorry about make you inconvenient.|We are very sorry for the inconvenience.
Please let us know if you need more informations.|Please let us know if you need more information.
The new sample will be send to you before 5 January.|The new sample will be sent to you before 5 January.
Could you tell me what is your opinion?|Could you tell me what your opinion is?
I hope you can understand for us.|I hope you can understand.
Who will responsible for this action?|Who will be responsible for this action?
We should make a training for all operators.|We should do some training for all operators.
I think this plan is reasonable, how do you think?|I think this plan is reasonable, what do you think?
The tolerance is so tight, it make the mold very expensive.|The tolerance is so tight, it makes the mold very expensive.
If you agree, please sign the drawing and send back us.|If you agree, please sign the drawing and send it back to us.
We don't have any CMM report from supplier, only have the photo.|We don't have any CMM report from the supplier, only have the photo.
The photo is not clear enough to seeing the crack.|The photo is not clear enough to see the crack.
The hotel is near from the factory.|The hotel is near the factory.
Every morning I walked to there with my coworker.|Every morning I walked there with my coworker.
The food was delicious but quite expensive than Vietnam.|The food was delicious but more expensive than Vietnam.
People there is very friendly and helpful.|People there are very friendly and helpful.
They always smile to me.|They always smile at me.
I tried to speak English with them, but my pronounce is bad.|I tried to speak English with them, but my pronunciation is bad.
Sometimes they did not understand what do I mean.|Sometimes they did not understand what I mean.
After three days, I can hear more better.|After three days, I can hear better.
I want to improve my English for have a better job.|I want to improve my English to have a better job.
My teacher advised me read a short story every day.|My teacher advised me to read a short story every day.
I hope that next year I can speaking confident.|I hope that next year I can speak confident.
The customer asked how many percent of parts are NG.|The customer asked what percentage of parts are NG.
I answered that about 2 percents.|I answered that about 2 percent.
He was not satisfy with this number.|He was not satisfied with this number.
He asked us must reduce it to under 0.5%.|He asked us to reduce it to under 0.5%.
So we have to find out solution as soon as possible.|So we have to find a solution as soon as possible.
My boss suggest to use a new material.|My boss suggest using a new material.
But the price of it is higher two times.|But the price of it is twice as high.
We are still consider about this.|We are still considering this.
The deadline is coming, so everybody is very stress.|The deadline is coming, so everybody is very stressed.
I didn't sleep enough in three days.|I didn't sleep enough for three days.
But the last result make us very happy.|But the last result makes us very happy.
It is one of the best project I have ever joined.|It is one of the best projects I have ever joined.
I learned a lot of thing from my colleagues.|I learned a lot of things from my colleagues.
Beside that, I also learned how to work under pressure.|Besides that, I also learned how to work under pressure.
To do that, I must to study harder.|To do that, I must study harder.
Thank you for read my story.|Thank you for reading my story.
I wish you have a nice day.|Have a nice day.
We found this problem when we measuring the first shot.|We found this problem when we were measuring the first shot.
The mold maker said it because of the core was bent.|The mold maker said it because the core was bent.
Do you have any question until now?|Do you have any question so far?
Next, I will present about our plan.|Next, I will present our plan.
First, we will stop the production until have new core.|First, we will stop the production until we have new core.
There have 5000 parts in total.|There are 5000 parts in total.
It will takes about 8 hours with four people.|It will take about 8 hours with four people.
Who can support us to sort the parts?|Who can help us sort the parts?
From now on, each mold must be check every 10,000 shots.|From now on, each mold must be checked every 10,000 shots.
I also propose buy a new thickness gauge.|I also propose buying a new thickness gauge.
The old one is not accuracy anymore.|The old one is not accurate anymore.
Its price is around 2,000 dollar.|Its price is around 2,000 dollars.
They will answer me in the afternoon today.|They will answer me this afternoon.
If you don't agree, please let me know your reason why.|If you don't agree, please let me know why.
Before I worked for a Japanese company.|Before that, I worked for a Japanese company.
Working there was hard but I learned many knowledge.|Working there was hard but I learned a lot of knowledge.
One time I made a mistake, he didn't angry with me.|One time I made a mistake, he was not angry with me.
He just told me fix it and don't repeat.|He just told me to fix it and don't repeat.
I graduated university in 2018.|I graduated from university in 2018.
My major is mechanical engineer.|My major is mechanical engineering.
After graduated, I found a job very quickly.|After graduating, I found a job very quickly.
I am interesting in measuring machines.|I am interested in measuring machines.
Every weekend I am going to school to study more.|Every weekend I go to school to study more.
We married since 2020.|We have been married since 2020.
We have a son, he is three years olds.|We have a son, he is three years old.
I hope my English will better in the next year.|I hope my English will be better in the next year.
Could you speak more slow, please?|Could you speak more slowly, please?
Sorry, I can't hear you clear.|Sorry, I can't hear you clearly.
Can you repeat again the last sentence?|Can you repeat the last sentence?
What does it mean "flash"?|What does “flash” mean?
How to say this word in English?|How do I say this word in English?
I am not sure that I understand correct.|I am not sure that I understand correctly.
Let me repeat to make sure I am understand.|Let me repeat to make sure I understand.
You mean the part should measure at three points, right?|You mean the part should be measured at three points, right?
OK, I will do it follow your instruction.|OK, I will do it according to your instruction.
If any problem, I will tell you immediately.|If there is any problem, I will tell you immediately.
Thank for your help today.|Thank you for your help today.
See you in next meeting.|See you at the next meeting.
The invoice is not match with the order.|The invoice does not match the order.
We ordered 500 pieces but only receive 450.|We ordered 500 pieces but only received 450.
Please check and reply for us early.|Please check and reply to us early.
The box was damage when it arrived.|The box was damaged when it arrived.
Some parts inside was broken.|Some parts inside were broken.
I attached some photo for your reference.|I attached some photos for your reference.
We want to return back these parts.|We want to return these parts.
Please advise how can we do that.|Please advise how we can do that.
Many thank and best regard.|Many thanks and best regards.
We are waiting for your approve.|We are waiting for your approval.
Thank you for your understand.|Thank you for your understanding.
The improve of the mold is good.|The improvement of the mold is good.
We need to make a decide today.|We need to make a decision today.
This machine is very danger.|This machine is very dangerous.
The develop of the new part takes six months.|The development of the new part takes six months.
Your suggest is very useful.|Your suggestion is very useful.
We received an inform from the supplier.|We received some information from the supplier.
The arrive of the goods was late.|The arrival of the goods was late.
It was a big disappoint for the team.|It was a big disappointment for the team.
The explain in this email is not clear.|The explanation in this email is not clear.
He gave me a good advise.|He gave me some good advice.
This job is very stress.|This job is very stressful.
We need to make a decide today.|We need to make a decision today.
The compare between two methods is in the table.|The comparison between two methods is in the table.
I like this story because it is very meaning.|I like this story because it is very meaningful.
If I was her, I will move to a big city.|If I were her, I would move to a big city.
I never heard about this town before.|I have never heard of this town before.
Her husband was died in 2004.|Her husband died in 2004.
She opened a library for remember him.|She opened a library to remember him.
Many tourist come to visit her every year.|Many tourists come to visit her every year.
I learned that we don't need many thing to be happy.|I learned that we don't need many things to be happy.
Many people believed it and called to the BBC.|Many people believed it and called the BBC.
They asked where can they buy the tree.|They asked where they could buy the tree.
I was laughed a lot when I read this story.|I laughed a lot when I read this story.
It is a lesson that we should not believe everything in television.|It is a lesson that we should not believe everything on television.
People should to check before share.|People should check before share.
The church was moved because the ground is sink.|The church was moved because the ground is sinking.
It weight 672 tons.|It weighs 672 tons.
All people in the town came out for watching.|All people in the town came out to watch.
Even the king also came there.|Even the king came there.
If the mine closed, many people will lose their job.|If the mine closed, many people would lose their job.
So they decided move the town.|So they decided to move the town.
The quiet room is a room where have no sound.|The quiet room is a room where there is no sound.
Someone said nobody can stay there more 45 minutes.|Someone said nobody can stay there more than 45 minutes.
But it is not truth.|But it is not true.
At night, I have to close all of window to sleep.|At night, I have to close all the windows to sleep.
After read this story, I love the silence more.|After reading this story, I love the silence more.
I recommend this story for who like science.|I recommend this story for people who like science.
It teached me many new words.|It taught me many new words.
This story is talk about a man who invented a new plate.|This story talks about a man who invented a new plate.
He is work in a glass company in America.|He is working in a glass company in America.
One day, the oven too hot and he worried so much.|One day, the oven is too hot and he worried so much.
He was very surprise with the result.|He was very surprised with the result.
Then the company used this material for make plates.|Then the company used this material to make plates.
Now many families in the world use it for cook.|Now many families in the world use it to cook.
I think lucky is also important in science.|I think luck is also important in science.
The elephant can call each other by name.|The elephants can call each other by name.
It is so amazing thing that I ever read.|It is such an amazing thing that I ever read.
I wonder is my dog know my name or not.|I wonder if my dog knows my name or not.
My grandmother had a dog, it lived with her since ten years.|My grandmother had a dog, it lived with her for ten years.
In the past, people didn't had the internet.|In the past, people didn't have the internet.
But sometimes I feel miss the old time.|But sometimes I miss the old time.
The story make me think of my father.|The story makes me think of my father.
I grew up in a village which very far from the city.|I grew up in a village which is very far from the city.
There didn't have electricity until 1995.|There wasn't any electricity until 1995.
At night we often sat together and telling stories.|At night we often sat together and told stories.
Those day was poor but happy.|Those days was poor but happy.
I hope my son can understands that.|I hope my son can understand that.
The man in the story didn't give up although he failed many time.|The man in the story didn't give up although he failed many times.
If he gave up, we will not have this machine today.|If he gave up, we would not have this machine today.
I should learn from him the patient.|I should learn patience from him.
Last year I failed my exam and I felt very disappointed about myself.|Last year I failed my exam and I felt very disappointed with myself.
My friend encourage me to try again.|My friend encourages me to try again.
This year I am study harder than before.|This year I am studying harder than before.
I set a goal is reading one story each day.|I set a goal: reading one story each day.
Sometime I am too tired to read it.|Sometimes I am too tired to read it.
However, I still try open the book.|However, I still try to open the book.
It is not matter if I read slowly.|It does not matter if I read slowly.
The importance is do it every day.|The important thing is to do it every day.
My vocabulary is increase day by day.|My vocabulary is increasing day by day.
I feel more confident when speak with foreigners.|I feel more confident when speaking with foreigners.
I am looking forward to read the next story.|I am looking forward to reading the next story.
Thank you for write these stories.|Thank you for writing these stories.
The end is very surprising, I can't believe my eye.|The end is very surprising, I can't believe my eyes.
My wife was very tire but she didn't complained.|My wife was very tired but she didn't complained.
The receptionist was friendly, she gave to us a map.|The receptionist was friendly, she gave us a map.
We could to see the sea from the window.|We could see the sea from the window.
It was the most beautiful sunrise what I have ever seen.|It was the most beautiful sunrise that I have ever seen.
My son was exciting because he saw a crab.|My son was excited because he saw a crab.
We ate many seafood and it was not so expensive.|We ate a lot of seafood and it was not so expensive.
I took more than hundred photos.|I took more than a hundred photos.
The seller was honest, she returned the money to me when I paid too many.|The seller was honest, she returned the money to me when I paid too much.
I was forgot my hat in the taxi.|I forgot my hat in the taxi.
He didn't want take any money.|He didn't want to take any money.
I hope I can come back there again in the future.|I hope I can come back there in the future.
If I have more money, I would stay longer.|If I had more money, I would stay longer.
It was a trip which I will remember it forever.|It was a trip which I will remember forever.
Now I must work hard to save the money for next trip.|Now I must work hard to save the money for the next trip.
Do you ever been there?|Have you ever been there?
Please tell to me about your trip too.|Please tell me about your trip too.
I am waiting your answer.|I am waiting for your answer.
Yesterday I was had a job interview.|Yesterday I had a job interview.
The interviewer asked me why did I leave my old job.|The interviewer asked me why I left my old job.
I said that I want find a new challenge.|I said that I want to find a new challenge.
I answered since 3 years.|I answered: for 3 years.
Then she gave me a drawing and asked me explain the tolerance.|Then she gave me a drawing and asked me to explain the tolerance.
She smiled and said that it is a good answer.|She smiled and said that it was a good answer.
I hope I will be pass the interview.|I hope I will pass the interview.
I have 28 years old.|I am 28 years old.
I am working like an accountant in a big company.|I am working as an accountant in a big company.
Everyday I wake up at 6 o'clock and go to work by bus.|Every day I wake up at 6 o'clock and go to work by bus.
The bus is always crowd in the morning.|The bus is always crowded in the morning.
Sometime I have to stand all the way.|Sometimes I have to stand all the way.
I like my job because my coworkers is friendly.|I like my job because my coworkers are friendly.
My boss expects from us a lot.|My boss expects a lot from us.
Last month I must work until 9 pm for a week.|Last month I had to work until 9 pm for a week.
I was so exhausted that I sleep in the bus.|I was so exhausted that I slept in the bus.
My husband angry with me because I came home late.|My husband was angry with me because I came home late.
He cooks dinner for our children everyday.|He cooks dinner for our children every day.
Our daughter is learn in grade 3.|Our daughter is learning in grade 3.
The water is very clean and cold in there.|The water is very clean and cold there.
I want to learn English because I want to traveling around the world.|I want to learn English because I want to travel around the world.
I can not remember the new words.|I cannot remember the new words.
Then a friend introduced me this website.|Then a friend introduced this website to me.
My listening is still not good, I must listen many time.|My listening is still not good, I must listen many times.
I think the most important is we don't give up.|I think the most important thing is that we don't give up.
I make mistakes about verb very often.|I make mistakes with verbs very often.
For example, I forget add s.|For example, I forget to add s.
I wish I can visit London.|I wish I could visit London.
Do you have any advice to me?|Do you have any advice for me?
What should I do for improving my speaking?|What should I do to improve my speaking?
Thank you very much for your listening.|Thank you very much for listening.
He slept a few and worked all night.|He slept little and worked all night.
I am not sure this story is truth, but it is interesting.|I am not sure this story is true, but it is interesting.
Many people laughed him at the beginning.|Many people laughed at him at the beginning.
They said his machine will make workers lost their jobs.|They said his machine will make workers lose their jobs.
Now they are friend with the robot.|Now they are friends with the robot.
They even gave name for it.|They even gave it a name.
I think new technology is good if we use it right way.|I think new technology is good if we use it the right way.
But we should not dependent on it too much.|But we should not depend on it too much.
Our brain need to exercise too.|Our brain needs to exercise too.
There have some words I don't know, but I can guess it.|There are some words I don't know, but I can guess it.
The picture help me imagine the machine.|The picture helps me imagine the machine.
The voice is clear but a little fast to me.|The voice is clear but a little fast for me.
I will try to repeat follow the voice every day.|I will try to repeat after the voice every day.
She laughed when heard my pronunciation.|She laughed when she heard my pronunciation.
It make me shy but also happy.|It makes me shy but also happy.
Tomorrow I will read another stories.|Tomorrow I will read other stories.
Hello Mr. John, how are you recently?|Hello Mr. John, how have you been?
I want to update you about the status of our project.|I want to update you on the status of our project.
Now we are finishing 80 percent of the work.|Now we have finished 80 percent of the work.
There is one thing I want to ask you confirm.|There is one thing I want to ask you to confirm.
The drawing say radius 0.5 but the 3D is 0.3.|The drawing says radius 0.5 but the 3D is 0.3.
Which one we should follow?|Which one should we follow?
About the sample, we sent 20 pcs for you yesterday.|About the sample, we sent 20 pcs to you yesterday.
Last time you complained that the color too dark.|Last time you complained that the color was too dark.
Besides, the price of material increase 10 percent from next month.|Besides, the price of material increases by 10 percent from next month.
So we have to increase price also.|So we have to increase the price also.
Our director want to visit your company in March.|Our director wants to visit your company in March.
Is it convenient with you?|Is it convenient for you?
Please suggest me some hotels near your office.|Please suggest some hotels near your office.
The due date was in last Friday.|The due date was last Friday.
Sorry for push you, but our boss is asking.|Sorry for pushing you, but our boss is asking.
Thank you for your support in long time.|Thank you for your support over the years.
Wish you and your family have a merry Christmas.|I wish you and your family a merry Christmas.
We held a meeting yesterday for discuss the crack problem.|We held a meeting yesterday to discuss the crack problem.
The attendance were the mold team, the production and me.|The attendees were the mold team, the production and me.
Firstly, I presented the picture of crack.|Firstly, I presented the picture of the crack.
The crack appear near the gate, its length is 3 mm.|The crack appears near the gate, its length is 3 mm.
Production said the machine setting didn't changed since last month.|Production said the machine setting didn't change since last month.
We decide to add a radius 0.5 at the corner.|We decide to add a 0.5 mm radius at the corner.
If the result OK, we can run mass production.|If the result is OK, we can run mass production.
All data must record in the system.|All data must be recorded in the system.
Nobody don't have question so the meeting finished at 4 PM.|Nobody has any questions so the meeting finished at 4 PM.
If there is anything wrong, please feedback to me.|If there is anything wrong, please give me feedback.
Last month my family have a trip to Da Lat.|Last month my family had a trip to Da Lat.
We went there by bus and it take seven hours.|We went there by bus and it takes seven hours.
The weather in there was very cold.|The weather there was very cold.
My wife forgot to bring warm clothes so we must buy new ones.|My wife forgot to bring warm clothes so we had to buy new ones.
The hotel is small but have a beautiful garden.|The hotel is small but has a beautiful garden.
We waked up early to see the sunrise.|We woke up early to see the sunrise.
I have ate a lot of strawberries.|I have eaten a lot of strawberries.
My son was very exciting because he saw a horse.|My son was very excited because he saw a horse.
He asked me that can he ride it.|He asked me if he could ride it.
The food was more cheap than I thought.|The food was cheaper than I thought.
We took many photo with the flowers.|We took many photos with the flowers.
In the evening we just stayed at hotel and played card.|In the evening we just stayed at the hotel and played card.
It rained heavy on the second day.|It rained heavily on the second day.
Although it rained but we still went out.|Although it rained, we still went out.
We visited a farm which it grows coffee.|We visited a farm which grows coffee.
The owner teached us how to make coffee.|The owner taught us how to make coffee.
I have never drink so good coffee before.|I have never drunk so good coffee before.
We decided going home on Sunday.|We decided to go home on Sunday.
On the way home, the bus was broken down.|On the way home, the bus broke down.
We had to wait for the driver fix it.|We had to wait for the driver to fix it.
Everybody were tired but happy.|Everybody was tired but happy.
Next year I want go to the beach.|Next year I want to go to the beach.
If we will have time, we will stay longer.|If we have time, we will stay longer.
It was the best trip in my life.|It was the best trip of my life.
I spent two millions dong for the gifts.|I spent two million dong for the gifts.
My daughter likes take pictures.|My daughter likes taking pictures.
The view from the top was so beautiful that I can not forget.|The view from the top was so beautiful that I could not forget.
We arrived to home at midnight.|We arrived home at midnight.
I hope to come back there again someday.|I hope to come back there someday.
Before you use the machine, you must to read this guide.|Before you use the machine, you must read this guide.
First, open the cover and check inside have any dust.|First, open the cover and check if there is any dust inside.
Don't touch to the probe with your hand.|Don't touch the probe with your hand.
Turn on the computer and waiting for two minutes.|Turn on the computer and wait for two minutes.
Put the part on the table carefully and don't let it moves.|Put the part on the table carefully and don't let it move.
Choose the correct program follow the part number.|Choose the correct program according to the part number.
If you can't find the program, ask to your leader.|If you can't find the program, ask your leader.
Press the green button for start.|Press the green button to start.
The machine will moves slowly to the first point.|The machine will move slowly to the first point.
During the machine is running, do not open the door.|While the machine is running, do not open the door.
When the measurement finish, the result appear on the screen.|When the measurement finishes, the result appear on the screen.
Check the number is red or not.|Check whether the number is red.
If have a red number, measure it one more time.|If there is a red number, measure it one more time.
Do not forget save the file.|Do not forget to save the file.
The name of file must include date and cavity number.|The name of the file must include date and cavity number.
Print the report and gives it to the engineer.|Print the report and give it to the engineer.
Every parts must be put back in the box.|Every part must be put back in the box.
Clean the table by a soft cloth.|Clean the table with a soft cloth.
You need turn off the air before going home.|You need to turn off the air before going home.
If the machine have a strange noise, stop it immediately.|If the machine has a strange noise, stop it immediately.
Don't try repair it by yourself.|Don't try to repair it by yourself.
Call to the maintenance team and write what did you see.|Call the maintenance team and write what did you see.
The machine need calibrate every year.|The machine needs to be calibrated every year.
The last calibration was did in May.|The last calibration was done in May.
New staffs need to be trained in two weeks.|New staff need to be trained in two weeks.
It is not difficult if you practice everyday.|It is not difficult if you practice every day.
I usually takes about ten minutes for one part.|I usually take about ten minutes for one part.
You can ask me anytime when you have question.|You can ask me anytime when you have a question.
Remember that a small mistake can makes a big problem.|Remember that a small mistake can make a big problem.
Good luck with your new work!|Good luck with your new job!
I am writing to complain about a jacket what I bought last week.|I am writing to complain about a jacket that I bought last week.
I ordered size M but you sent to me size L.|I ordered size M but you sent me size L.
The color also is different with the picture on your website.|The color also is different from the picture on your website.
When I opened the box, there have a hole on the left sleeve.|When I opened the box, there was a hole on the left sleeve.
I called to your shop three times but nobody answer.|I called your shop three times but nobody answer.
I sent an email since Monday but I still don't receive any reply.|I sent an email on Monday but I still don't receive any reply.
I feel very disappointed about your service.|I feel very disappointed with your service.
I have been your customer since three years.|I have been your customer for three years.
This is first time I have this problem.|This is the first time I have this problem.
I would like that you change it for a new one.|I would like you to change it for a new one.
If you don't have the right size, please give back me the money.|If you don't have the right size, please give me back the money.
Please reply me as soon as possible.|Please reply to me as soon as possible.
Working at home have many advantages.|Working at home has many advantages.
Firstly, people don't have to spend time for travel.|Firstly, people don't have to spend time traveling.
Secondly, they can take care their children easier.|Secondly, they can take care of their children easier.
But some people can not focus because of their house is noisy.|But some people cannot focus because of their house is noisy.
They also feel lonely because they don't meet nobody.|They also feel lonely because they don't meet anybody.
In my opinion, company should let workers to choose.|In my opinion, companies should let workers to choose.
Two days in home and three days in the office is good idea.|Two days at home and three days in the office is good idea.
However, not every jobs can do from home.|However, not every jobs can be done from home.
For example, a person who measure parts must be at the factory.|For example, a person who measures parts must be at the factory.
I think that technology will make this more easy in future.|I think that technology will make this easier in future.
My manager doesn't agree this idea.|My manager doesn't agree with this idea.
He thinks people will be lazy if there is not anyone watch them.|He thinks people will be lazy if there is not anyone to watch them.
I understand him, but we should trust each others.|I understand him, but we should trust each other.
The most important is that the work is finished in time.|The most important thing is that the work is finished in time.
That is why do I support this idea.|That is why I support this idea.
My name is Nam and I live with my parent in Bac Ninh.|My name is Nam and I live with my parents in Bac Ninh.
I am second child in my family.|I am the second child in my family.
My older brother work as a driver.|My older brother works as a driver.
He is more taller than me.|He is taller than me.
Every morning I wake up at 6 and take shower.|Every morning I wake up at 6 and take a shower.
Then I go to work by my motorbike.|Then I go to work by motorbike.
It takes me 20 minutes for go to the factory.|It takes me 20 minutes to go to the factory.
After work I often go to the gym or playing football.|After work I often go to the gym or play football.
My best friend name is Tuan.|My best friend’s name is Tuan.
We know each other since high school.|We have known each other since high school.
He is very funny and always make me laugh.|He is very funny and always makes me laugh.
He has short black hair and wear glasses.|He has short black hair and wears glasses.
Now he live in Ho Chi Minh city.|Now he lives in Ho Chi Minh city.
We call together every weekend.|We call each other every weekend.
In my free time I like to listen music and watch movie.|In my free time I like to listen to music and watch movie.
I also interested in learning English.|I am also interested in learning English.
English is difficult but I think it very useful for my job.|English is difficult but I think it is very useful for my job.
I am learning it since two years.|I have been learning it for two years.
I want to improve my speaking skill.|I want to improve my speaking skills.
Sometime I feel shy when I talk with foreigner.|Sometimes I feel shy when I talk with foreigner.
My teacher said me that I should practice more.|My teacher told me that I should practice more.
I dream to travel to Europe one day.|I dream of traveling to Europe one day.
I never been to another country.|I have never been to another country.
My mother cooks very good.|My mother cooks very well.
She is a very kind and hard worker woman.|She is a very kind and hardworking woman.
My father like growing plants in the garden.|My father likes growing plants in the garden.
On weekend, we usually have dinner together.|On weekends, we usually have dinner together.
I love my family so much and I feel lucky because have them.|I love my family so much and I feel lucky because I have them.
Hi Anna, are you free now? I have a question want to ask you.|Hi Anna, are you free now? I have a question to ask you.
Do you saw the email from the customer this morning?|Did you see the email from the customer this morning?
They said that the drawing have a new revision.|They said that the drawing has a new revision.
But I didn't received the new file.|But I didn't receive the new file.
Can you sent it to me?|Can you send it to me?
Also, I don't understand what is the meaning of note 5.|Also, I don't understand what the meaning of note 5 is.
Is it mean we have to measure all cavities?|Does it mean we have to measure all cavities?
If yes, I will need more two days.|If yes, I will need two more days.
The CMM is busy until Thursday, so I can't to start before that.|The CMM is busy until Thursday, so I can't start before that.
Ok, I will wait you.|Ok, I will wait for you.
By the way, the meeting tomorrow is change to 3 pm.|By the way, the meeting tomorrow has been changed to 3 pm.
Please inform to your team.|Please inform your team.
I am not sure that Lan can join or not.|I am not sure whether Lan can join or not.
She is on leave until the end of week.|She is on leave until the end of the week.
I already sent the report for you yesterday.|I already sent the report to you yesterday.
The file is too big so I can't attach it on the email.|The file is too big so I can't attach it to the email.
I put it in the share folder.|I put it in the shared folder.
Please take a look and let me know if have any problem.|Please take a look and let me know if there is any problem.
There is some mistakes in page 3.|There are some mistakes in page 3.
The value of dimension 8 is wrong, it should to be 12.5.|The value of dimension 8 is wrong, it should be 12.5.
Thanks for remind me.|Thanks for reminding me.
Do you want help with your homework? I need your help.|
Can I have a look? Let me have a try. I had a rest and a drink.|
We plan work every Monday. They hope for change.|
I like work that is hard. She likes work. He hates change.|
My work is hard but I love it. The change was good.|
Do you need anything? No, I don't need anything else.|
I forgot my phone at home. She forgot to call me. I forgot about it.|
He stopped to smoke. He stopped smoking last year.|
I remember locking the door. Remember to lock the door.|
She has a cold. She is cold. She had a cold last week.|
It takes time to learn. It took me an hour to get there.|
How long does it take to get to the airport?|
What time does the train leave? When did you arrive?|
Who called you last night? Who did you call?|
What happened? What is happening here?|
I have lived here for ten years. I lived there for ten years.|
I have been waiting for you since eight o'clock.|
By the time we arrived, the film had started.|
I used to smoke. I am used to working at night. It is used to measure holes.|
This tool is used for cutting. We use it to cut plastic.|
He asked me where I lived. She asked if I was free.|
Tell me what you need. I know what he wants. I don't know where she is.|
Could you tell me where the station is?|
There is a lot of traffic today. There are a lot of cars.|
There used to be a cinema here. There will be a meeting tomorrow.|
Neither of us knows the answer. Both of them are engineers.|
Each of the parts has a number. One of my friends lives in Hue.|
A number of people were late. The number of people is growing.|
The news is good. Physics is hard. My trousers are new.|
The police are here. The team is good. The staff are friendly.|
Ten minutes is enough. Fifty dollars is a lot. Two kilometers is not far.|
He is taller than me. She is the tallest in the class. It is much better now.|
The more you read, the better you write.|
It was so hot that we stayed inside. It was such a hot day.|
She is too young to drive. He is old enough to vote.|
I would rather stay at home. You had better go now.|
I look forward to seeing you. I look forward to your reply.|
I am looking for my keys. Look at this. She looks after her mother.|
He is good at math. She is interested in art. They are afraid of dogs.|
It depends on the weather. I agree with you. I agree to go.|
Listen to me. He listened to the radio. She heard a noise.|
I went home early. I went to work by bus. I go to bed at ten.|
In the morning, at night, on Monday, in July, in 2020, at noon.|
I will call you when I get home. If it rains, we will stay home.|
If I were you, I would go. If I had known, I would have told you.|
I wish I had more time. I wish you were here.|
Let's go. Let me see. Let him try. Make him stop. Help her carry it.|
I saw him leave. I heard her sing. I saw them playing football.|
I want you to come. I'd like you to check this. I told him not to go.|
He made me laugh. She let me go. They got him to sign.|
Having finished the work, he went home. Being tired, I slept.|
The book I bought is good. The man who called is my boss.|
The house where I live is small. The day when we met was cold.|
He works hard. He hardly works. It is hard work.|
I am late. He came late. I have not seen him lately.|
Everyone is here. Nobody knows. Somebody has taken my pen. Is anyone there?|
I have some money. I don't have any money. Do you have any money?|
I have few friends. I have a few friends. There is little water. There is a little water.|
Most people like music. Most of the people here are young.|
All of the parts are good. All parts are good. All day long.|
Another day, another problem. The other day I saw him. Others said no.|
He hurt himself. She did it herself. They help each other.|
It's mine. This is a friend of mine. Is this yours?|
I live on the third floor. The meeting is at 3 pm on Friday.|
He arrived in Hanoi. She arrived at the station. They got home.|
I have already eaten. Have you eaten yet? I haven't eaten yet. I just ate.|
She said she was tired. He said he would come. They told us they were busy.|
The parts were measured yesterday. The report has been sent. It is being checked.|
The mold will be ready soon. It must be cleaned. It should have been done.|
It might rain. You should see a doctor. You must not smoke here. You don't have to pay.|
Shall we go? Would you like some tea? Would you mind waiting?|
How about lunch? What about you? Why not? Why don't we ask him?|
What a day! How nice! Good luck! Well done! Take care!|
My name is Kai and I am a quality engineer. I work for a plastics company in Vietnam.|
I have worked there for five years. My job is to measure parts and write reports.|
I start work at eight and finish at five. I sometimes work overtime.|
Every morning I check my email and plan my day. Then I go to the measuring room.|
I use a coordinate measuring machine, a caliper and a micrometer.|
The machine is accurate, but it needs to be calibrated every year.|
Last week we received ten samples from the new mold. Two of them were out of tolerance.|
I told the mold maker about the problem, and he said he would fix it.|
He changed the core pin and we ran another trial on Thursday.|
This time all the parts were within tolerance, so we sent the report to the customer.|
The customer was happy with the result and approved the parts.|
My English is not very good yet, but I am trying to improve it.|
I read one story every day and write down the new words.|
At the weekend I play football with my friends or visit my parents.|
My parents live in the countryside, about fifty kilometers from the city.|
They grow rice and keep chickens. My mother is a great cook.|
I am married and have two children. My daughter is six and my son is three.|
In the evening we have dinner together and talk about our day.|
After dinner I help my wife wash the dishes, and then I study for an hour.|
I am studying mechanical engineering part-time. It is hard, but I enjoy it.|
Next year I will graduate. I hope to get a better job after that.|
Dear John, thank you for your email. I have checked the drawing and have two questions.|
First, is the tolerance of dimension 12 correct? It looks very tight for this material.|
Second, could you confirm which datum we should use for the position of the holes?|
Please let me know if you need any more information.|
Attached is the FAI report for the T2 samples. All dimensions are within tolerance except dimension 7.|
Dimension 7 is 0.03 mm above the upper limit. We plan to reduce the packing pressure.|
The next trial is planned for January 8. We will send you the new report the day after.|
I apologize for the late reply. I was on leave last week.|
We would appreciate it if you could reply by the end of the day.|
The hole is too small because the pin is worn. We will replace the pin tomorrow.|
The parts shrink as they cool, so the mold must be slightly larger than the part.|
We measured each part three times and used the average.|
The surface is rough, and you can see a line where the two halves of the mold meet.|
If you heat the plastic too much, it burns. If you cool it too fast, it warps.|
Your order has been shipped. You should receive it within three days.|
Can you hear me? Sorry, you are on mute. Let me share my screen.|
Could you speak more slowly, please? I didn't catch the last part.|
That sounds good. Let's meet again on Monday at ten.|
I'm afraid I can't join the meeting because I have another one at the same time.|
What do you think about the new design? I think it is better than the old one.|
We ran out of material, so we had to stop the machine.|
The supplier promised to deliver on Tuesday, but the truck broke down.|
Nobody told me that the drawing had changed.|
We found the cause: the sensor was dirty. After we cleaned it, the machine worked again.|
I'm not sure. Let me check and get back to you this afternoon.|
It rained all night, and the road to the factory was flooded.|
She has been our manager since 2019. Before that, she was an engineer.|
He speaks English well because he lived in Australia for two years.|
You can find the file in the shared folder. The password is the same as before.|
The idea is simple: keep it clean. The problem is that we have no time.|
What matters is the result. What I want is a quiet place.|
It is important to be on time. It is important that he be told.|
There is nothing to do. There is no one here. There is something wrong with it.|
I have a lot to do. She has nothing to say. We have work to do.|
The best way to learn is to read. The first thing to do is to call them.|
He is the one who did it. That is why I came. This is how it works.|
Not only is it cheap, but it is also good.|
He neither smokes nor drinks. Either you or I am wrong.|
The faster we work, the sooner we finish.|
As soon as he comes, I will tell him. Until then, wait here.|
Even though it was late, he kept working. In spite of the rain, we went out.|
Because of the rain, the match was canceled. Due to an error, the parts were scrapped.|
He asked for help. She asked me for money. They asked for more time.|
I paid for lunch. She paid the bill. He paid me back.|
I borrowed a pen from her. She lent me a pen. He gave it back to me.|
He explained the problem to me. She described the plan to us.|
They discussed the plan. We talked about the plan. He mentioned the plan.|
We entered the room. He married a teacher. She left the house. I reached the top.|
He is married to a nurse. She got married in May. They have been married for years.|
I am used to cold weather. He got used to it. She used to live here.|
I was born in 1995. She was born on a farm. They were born in Hue.|
The car needs washing. The house needs a new roof. My hair needs cutting.|
I had my hair cut. We had the car repaired. He got his phone stolen.|
He is said to be rich. It is said that he is rich. She is supposed to be here.|
She seems tired. He looks happy. It smells good. The soup tastes salty. I feel fine.|
You look like your father. It looks as if it will rain.|
I can't help laughing. It is no use crying. It is worth reading.|
I spent two hours cleaning. She spent all her money on clothes.|
He was busy writing. They had trouble finding it. I have difficulty sleeping.|
Let me know if there is anything I can do. Feel free to ask.|
Does he know? Did she say anything? Has it stopped? Had they met before?|
Isn't it great? Didn't you know? Won't you come in? Aren't they late?|
You are coming, aren't you? He left, didn't he? She can't swim, can she?|
So do I. Neither did she. Me too. I think so. I hope not.|
In my opinion, it is a mistake. As far as I know, he is honest.|
On the one hand, it is cheap. On the other hand, it breaks easily.|
First of all, thank you all. In fact, he was right. After all, we are friends.|
He ran out of the room. She jumped over the wall. They walked along the river.|
Put on your coat. Turn off the light. Turn it off. Pick it up. Take them off.|
The accident happened at night. It happened to me. What happened to him?|
Two thirds of the parts passed. Half of the team is new. A quarter of an hour.|
Five hundred people came. Hundreds of people came. Two million dollars were lost.|
A ten-year-old boy won. He is ten years old. It is a two-hour film. It lasted two hours.|
The United States is large. He comes from the Netherlands. We flew over the Alps.|
He plays the piano. They play tennis. She is at home. He went to prison. I had breakfast.|
I read the news on the internet. She is on the phone. It is on TV. It was on the radio.|
I bought it online. She lives abroad. He went downstairs. Come here. Go there. Go back home.|
He died in 1950. He has been dead for years. The plants are dying. Death came quickly.|
The bread rose. He raised his hand. Prices rise. They raise cows. The sun rises in the east.|
I lay on the bed. She laid the book down. Lie down. He lied to me. The city lies on a river.|
Do you need help?|
They do not need help with that.|
The parts in the box only have two holes.|
The most important of all is safety.|
My first priority is quality.|
We need work.|
Do you need repair?|
I need rest.|
We need change.|
We need help from you.|
We need help to finish.|
He needs help with English.|
I need work with him.|
We clean the mold every week. The clean mold is on the left. Please dry the parts first.|
The left side is higher than the right side. Turn left at the bank. There are two parts left.|
The light is on. The box is light. Light the lamp. It is a light blue color.|
I mean it. The mean value is 5.2. He was mean to her. What do you mean by that?|
The second hole is fine. Wait a second. It takes thirty seconds. Second, we check the size.|
The present design is old. I got a present. He presented the results. They were present.|
Close the door. The two values are very close. We are close to the limit.|
The lead time is four weeks. She leads the team. Lead is a metal. He led the project.|
Set the pressure to 80 bar. A set of tools. The value was set last week. They set the price.|
We cut the gate by hand. The cut was clean. He cut his finger. The price was cut.|
The parts fit well. It is a tight fit. They fitted a new lock. The shaft fits the hole.|
The run took two hours. We run two shifts. The machine ran all night. It has run for years.|
Test the parts. The test failed. We tested ten parts. They were testing a new pin.|
The report shows the results. He showed me the way. The show starts at eight.|
The drawing says 12.5, but the part is 12.7. The 3D model says something else.|
Revision B replaces revision A. Rev C is the latest. Use revision D from now on.|
The Cpk is 1.45. The GR&R is under ten percent. The FAI passed. The PPAP was approved.|
Datum A is the bottom face. Datum B is the long side. The holes are located from datum A.|
The runout of the shaft is 0.02 mm. Flatness is 0.05 over the whole surface.|
Dimension 5 was measured with a pin gauge. Go and no-go gauges are quick to use.|
There is flash along the parting line. The part has a short shot. The gate mark is too high.|
We need to polish the core. The cavity is worn. The ejector pins leave marks.|
T1 samples were short, T2 samples were good. T3 is next week.|
The resin was wet, so we dried it for four hours at 80 degrees.|
Cooling takes most of the cycle. The cycle time went from 32 to 28 seconds.|
The customer wants black parts. The color is off. It does not match the sample.|
Thirty-two cavities, two of which are blocked. The mold makes thirty parts per shot.|
The supplier sent the wrong steel. The right steel arrived a week later.|
Our buyer is on vacation until Monday. Her colleague is covering for her.|
Thanks for the quick response. Thank you both for coming. Many thanks in advance.|
Kind regards, Kai. Best wishes to you and your family. Have a nice weekend.|
See the attached file for details. See page 4. See you then. I see what you mean.|
Happy New Year! Merry Christmas! Congratulations on your new job!|
Please note that the office will be closed from January 1 to January 3.|
If you have any questions, feel free to call me. I will be happy to help.|
To be honest, I don't like it. To save time, we skipped lunch. To my surprise, it worked.|
Seen from above, it looks like a ship. Built in 1889, the tower is still standing.|
He left without saying a word. Instead of waiting, we walked. Before leaving, lock the door.|
By working together, we finished early. After eating, we slept. While walking home, I met Lan.|
The boy sitting by the window is my son. The parts made last week are in box 4.|
People who smoke should sit outside. The woman whose car was stolen called the police.|
I don't know whether to laugh or cry. I wonder if he is coming. I doubt it.|
He must be tired. She can't be serious. They may have left. You could have told me.|
Had I known, I would have come. Should you need help, call me. Were it not for you, I would be lost.|
It was Tom who broke it. It is the pin that is worn. What broke was the spring.|
Never have I seen such a thing. Rarely does it snow here. Here comes the bus. There goes our plan.|
He is as tall as his father. It is twice as big as ours. It costs half as much.|
She sings beautifully. He drives fast. They work late. It works fine. He did well. Speak louder.|
I like it a lot. I really like it. I like both. I like neither. I would like that very much.|
Everything is ready. Is everything OK? Something smells bad. Anything will do. Nothing works.|
Whoever did this is clever. Whatever you do, be careful. Wherever he goes, she goes.|
He has two brothers, one of whom is a doctor. I have three sisters, all of them married.|
Good morning, everyone. Ladies and gentlemen, welcome. Hello, is this Mr. Lee speaking?|
Hold on, please. I'll put you through. He is not at his desk. May I take a message?|
Take it easy. Never mind. It doesn't matter. That's all right. No way! Of course not.|
Coffee, please. Two teas and one coffee, please. The bill, please. Keep the change.|
One ticket to Hue, please. A return ticket costs 300 dollars. The bus leaves in ten minutes.|
Breakfast is at seven. Dinner was great. Lunch break is from twelve to one. We skipped breakfast.|
Home is where the heart is. Practice makes perfect. Time flies. Money talks. Better late than never.|
The pipe was too old and it have a small hole.|The pipe was too old and it had a small hole.
He was tired so he go home.|He was tired so he went home.
She was young but she work very hard.|She was young but she worked very hard.
I saw your job advertised on website.|I saw your job advertised on the website.
I graduated in 2018 with major mechanical.|I graduated in 2018 with a degree in mechanical engineering.
I can speak fluently English.|I can speak English fluently.
My weak point is I am not confident.|My weak point is that I am not confident.
My experience will help to your company.|My experience will help your company.
Thank you for your reading.|Thank you for reading.
We moved the mold to the machine number 8.|We moved the mold to machine 8.
During the machine was stopped, we cleaned it.|While the machine was stopped, we cleaned it.
We must avoid this problem happen again.|We must prevent this problem from happening again.
The floor was very slip.|The floor was very slippery.
It is not expensive than we thought.|It is not as expensive as we thought.
My English skill is good.|My English skills are good.
Dogs are more loyal than human.|Dogs are more loyal than humans.
Do you know why cats afraid of water?|Do you know why cats are afraid of water?
The museum open at 9 am.|The museum opens at 9 am.
The ticket is cost 50 thousand.|The ticket costs 50 thousand.
It is depend on the weather.|It depends on the weather.
I can eat it all day without bored.|I can eat it all day without getting bored.
I like to working in team.|I like working in a team.
Thanks for your advice, it very useful for me.|Thanks for your advice, it is very useful for me.
My favorite food is beef noodle.|My favorite food is beef noodles.
I have some comment about the fixture.|I have some comments about the fixture.
The clamp is press too hard.|The clamp is pressed too hard.
We tried measure 5 times.|We tried measuring 5 times.
I think problem comes from the fixture.|I think the problem comes from the fixture.
How long you need to finish?|How long do you need to finish?
Last summer I and my family went to Phu Quoc.|Last summer my family and I went to Phu Quoc.
I and my family went to Phu Quoc.|My family and I went to Phu Quoc.
It was the first time my son sit on a plane.|It was the first time my son sat on a plane.
We ate a lot of seafoods.|We ate a lot of seafood.
We will comeback there next year.|We will come back there next year.
I am totally agree.|I totally agree.
He didn't give up and keep trying.|He didn't give up and kept trying.
The reason is a big new hospital. Sometimes that reason is money.|
Thank for remind me.|Thank you for reminding me.
The holding pressure rose from 40 to 60 bar.|
We found that 3 of 20 parts have sink mark at the boss.|We found that 3 of 20 parts have sink marks at the boss.
We think the reason is holding pressure not enough.|We think the reason is that the holding pressure is not enough.
The time for modify is about 5 working days.|The time needed to modify is about 5 working days.
The position is shown by red circle.|The position is shown by a red circle.
I am writing you to ask about the status of PO 4521.|I am writing to ask about the status of PO 4521.
We didn't receive any response from you since last week.|We haven't received any response from you since last week.
Please help to priority this order.|Please help to prioritize this order.
Please prepare forklift to unload.|Please prepare a forklift to unload.
We will send you 8D report no later than Friday.|We will send you the 8D report no later than Friday.
Hope we can cooperate long time with your company.|Hope we can cooperate for a long time with your company.
Why you want to change your job?|Why do you want to change your job?
A: Why you want to change your job?|A: Why do you want to change your job?
I want to find new challenge.|I want to find new challenges.
Where are you come from?|Where do you come from?
My team has 6 people, include 2 women.|My team has 6 people, including 2 women.
Sometimes I work overtime to 8 pm.|Sometimes I work overtime until 8 pm.
Have you ever go to China?|Have you ever been to China?
Yes, I have gone there one time for training.|Yes, I have been there once for training.
Who is the man stand next to the machine?|Who is the man standing next to the machine?
How do you call this in English?|What do you call this in English?
The meeting don't start yet.|The meeting hasn't started yet.
He jump to the river to save a child.|He jumped into the river to save a child.
The story teaches me never give up.|The story teaches me never to give up.
The author writes it very easy to understand.|The author writes it in a way that is very easy to understand.
The ship hit an iceberg and sink after two hours.|The ship hit an iceberg and sank after two hours.
Nobody believed him at first time.|Nobody believed him at first.
If I were him, I will do the same thing.|If I were him, I would do the same thing.
I am not brave as him.|I am not as brave as him.
At the end of story, she smiled.|At the end of the story, she smiled.
They lived happy with their children.|They lived happily with their children.
The bridge was collapse because of the wind.|The bridge collapsed because of the wind.
Luckily, nobody hurt.|Luckily, nobody was hurt.
Everybody said that he is crazy.|Everybody said that he was crazy.
She was the first woman who fly across the ocean.|She was the first woman to fly across the ocean.
I know that coffee come from Ethiopia.|I know that coffee comes from Ethiopia.
I found it in internet.|I found it on the internet.
The most thing I like is the ending.|What I like most is the ending.
I smile all the day.|I smile all day.
This is so important with our life.|This is so important in our life.
I speak English with myself.|I speak English to myself.
We have a habit is drink iced tea.|We have a habit of drinking iced tea.
I go supermarket with my wife.|I go to the supermarket with my wife.
It cost me 5 millions.|It cost me 5 million.
My mother cooks very good.|My mother cooks very well.
We are perfect couple.|We are a perfect couple.
My son likes dinosaur.|My son likes dinosaurs.
The street in front of my house was flood.|The street in front of my house was flooded.
I think learn English need time.|I think learning English needs time.
We can not good after one month.|We can not be good after one month.
What surprise me most is his age.|What surprises me most is his age.
I will follow 3D file.|I will follow the 3D file.
In the drawing have two holes at the bottom.|In the drawing, there are two holes at the bottom.
I will come back to you at 1 pm.|I will get back to you at 1 pm.
The file is too heavy, I can't send by email.|The file is too heavy, I can't send it by email.
If you can't open, please tell me.|If you can't open it, please tell me.
The value 0.12 is mistake.|The value 0.12 is a mistake.
No worry, I will handle it.|No worries, I will handle it.
You don't need worry about that.|You don't need to worry about that.
I just send you the video.|I just sent you the video.
Please watch and give me your idea.|Please watch and tell me what you think.
It took me whole morning to find the reason.|It took me the whole morning to find the reason.
I am studying it at night class.|I am studying it in a night class.
Turning, milling and drilling is three basic methods.|Turning, milling and drilling are three basic methods.
The most important in measurement is to choose the right datum.|The most important thing in measurement is to choose the right datum.
If the datum is wrong, everything will wrong.|If the datum is wrong, everything will be wrong.
After graduate, I want to work for a foreign company.|After graduating, I want to work for a foreign company.
Do you know why the result are different?|Do you know why the result is different?
Maybe because of the part was not cooled enough.|Maybe because the part was not cooled enough.
Have a nice weekend and see you on next Monday!|Have a nice weekend and see you next Monday!
On December 3, the customer complain about a burr on the edge of the part.|On December 3, the customer complained about a burr on the edge of the part.
The quantity of defect is 25 parts per 1000.|The quantity of defects is 25 parts per 1000.
We checked immediately our stock and found 40 more bad parts.|We checked our stock immediately and found 40 more bad parts.
All of them was separated and put a red label.|All of them were separated and put a red label.
We stopped to ship the parts until the problem was solved.|We stopped shipping the parts until the problem was solved.
The root cause is the parting line of the mold was worn.|The root cause is that the parting line of the mold was worn.
Beside, the operator did not check the first shot carefully.|Besides, the operator did not check the first shot carefully.
The mold has been used since 3 years without maintenance.|The mold has been used for 3 years without maintenance.
We measured burr by microscope and the maximum is 0.03 mm.|We measured burr with a microscope and the maximum is 0.03 mm.
The limit in the drawing is 0.05 mm, so the result is accept.|The limit in the drawing is 0.05 mm, so the result is accepted.
We will add this point in the check list.|We will add this point in the checklist.
The operators will be train again before December 20.|The operators will be trained again before December 20.
The leader have responsibility to check the record everyday.|The leader has responsibility to check the record everyday.
We also will check others molds which have same structure.|We also will check other molds which have same structure.
To prevent this problem happen again, we will do maintenance every 50,000 shots.|To prevent this problem from happening again, we will do maintenance every 50,000 shots.
Replacement parts will send to you in Friday.|Replacement parts will be sent to you in Friday.
We are so sorry about the inconvenient.|We are so sorry about the inconvenience.
The number of bad parts have decreased since last week.|The number of bad parts has decreased since last week.
None of the new parts have burr.|None of the new parts have burrs.
Please find the attach file for the detail.|Please find the attached file for the detail.
If you need any more information, please feel free contact me.|If you need any more information, please feel free to contact me.
The next report will be sent after we finish verify.|The next report will be sent after we finish verifying.
It is take about two weeks to confirm the effect.|It takes about two weeks to confirm the effect.
Every shift must to check five parts at the beginning.|Every shift must check five parts at the beginning.
The camera can detects the burr automatic.|The camera can detects the burr automatically.
My brother works in a bank, and he likes his job.|
Does your brother work there too?|
Let my brother drive the car.|
I want my son to learn English.|
She made her daughter go to bed early.|
What does he like to eat?|
If he goes, I will stay.|
The teacher suggested that he study every day.|
I have a meeting at nine and then a call with the supplier.|
We went to the hotel, ate dinner and slept early.|
They asked me to check the report before Friday.|
The number of parts per box is 200.|
More than two people called me yesterday.|
We need two more days to finish the test.|
I do not know what the problem is.|
What is the problem with this file?|
Do you know where he lives?|
We stopped to buy some water on the way.|
He stopped smoking two years ago.|
The reason is simple.|
The problem is the price of the material.|
The main reason is that the mold is worn.|
In my life I have never seen such a big ship.|
She plays cards with her friends on Sundays.|
The bus broke down near the bridge.|
Working from home has many advantages.|
Working people have less free time.|
The machine needs cleaning every week.|
This machine needs to be repaired soon.|
Nobody knows the answer.|
Everyone in the team was happy with the result.|
I told the operator to check the first part of each shift.|
Turn on the machine and wait for the green light.|
Clean the table with a soft cloth and let it dry.|
Please let me know if there is any problem.|
Please send me the drawing when you have time.|
The customer wants us to deliver the parts by the end of the month.|
The customer asked us why the results were different.|
We will send you the shared folder link.|
I think it is very useful for new staff.|
I found it very useful.|
We consider this part critical.|
He sent the box back to us.|
Please give me back my book.|
He is tall and has short black hair.|
She has two children and lives near the office.|
He can read and write English.|
He likes to swim and play football.|
It takes about ten minutes to measure one part.|
The part was measured with a caliper.|
This was the first time I had flown.|
It is the best film I have ever seen.|
We had the same problem last year.|
The other molds have the same structure.|
Others think that this is too expensive.|
Check whether the number is red.|
Is the number red or not?|
Help me carry these boxes, please.|
We know each other well.|
I have known him since high school.|
The leader is responsible for this record.|
We are interested in your new product.|
I worried about the test all night.|
I am sorry for the late reply.|
The change to the drawing was small.|
The result is a change to the process.|
It was difficult to find the end of the line.|
By the end of the day, all the parts had been checked.|
If you have any questions, please call me.|
When you have finished, turn off the light.|
The jacket that I bought last week has a hole.|
Tell me what you need.|
Show the customer what we found.|
You can ask the team what they think.|
I like coffee and my wife likes tea.|
People like fast food because it is cheap.|
I would like to take a break now.|
They took photos of the old city.|
She takes the bus to work.|
Can you take a look at page 3?|
We cannot do this from home.|
The job can be done from home.|
More two-shot molds are used today.|
At the hotel, there was a swimming pool.|
The box has a cover on the left side.|
I am the second child in my family.|
He was first in the race.|
The file is too big to send by email.|
Our maintenance plan now includes this check.|
We expect the supplier to confirm the date tomorrow.|
The supplier confirmed that the parts will arrive on Monday.|
I hope the weather is good this weekend.|
My English skills are better than last year.|
She is a hard worker and a good friend.|
The robot moves automatically to the next point.|
This is an automatic machine.|
We checked our stock immediately.|
He carefully opened the box.|
I must go home early because my son is sick.|
Yesterday I had to go home early.|
Yesterday I read a story about a man who live alone in the forest.|Yesterday I read a story about a man who lives alone in the forest.
He built a small house by his own hands.|He built a small house with his own hands.
He didn't have electricity so he use candle at night.|He didn't have electricity so he used candle at night.
Every morning he walked to river to take water.|Every morning he walked to the river to take water.
He brought it home and take care of it.|He brought it home and took care of it.
After few weeks the dog can walk again.|After a few weeks the dog can walk again.
They became best friend.|They became best friends.
The people in village said that he is crazy.|The people in the village said that he is crazy.
But he didn't care about what did they say.|But he didn't care about what they said.
He felt down and broke his leg.|He fell down and broke his leg.
The dog runned back to the village for find help.|The dog ran back to the village for find help.
It barked very loud until someone come out.|It barked very loud until someone came out.
The villagers followed the dog and found him lie in the snow.|The villagers followed the dog and found him lying in the snow.
The doctor said he was very luck.|The doctor said he was very lucky.
Since that day, everyone in village love the dog.|Since that day, everyone in the village love the dog.
I like this story because of it is true.|I like this story because it is true.
It teach us that we should to be kind with animals.|It teaches us that we should to be kind with animals.
The story make me cried.|The story make me cry.
Whenever I come home, he always wait me at the door.|Whenever I come home, he always wait for me at the door.
I can't imagine my life if don't have him.|I can't imagine my life if I don't have him.
We will arrive to the airport at about 10 pm.|We will arrive at the airport at about 10 pm.
Do you have a car can pick us up?|Do you have a car that can pick us up?
How much does it costs?|How much does it cost?
We prefer a quiet room in the high floor.|We prefer a quiet room on the high floor.
Is the breakfast include in the price?|Is the breakfast included in the price?
I also want know if you have a swimming pool.|I also want to know if you have a swimming pool.
Can we checkout late in the last day?|Can we check out late in the last day?
Our flight is at 7 pm so we need a place to leave our luggages.|Our flight is at 7 pm so we need a place to leave our luggage.
Please tell me what kind of document do I need to bring.|Please tell me what kind of document I need to bring.
How far is it from hotel to the city center?|How far is it from the hotel to the city center?
We are planning visit the old town and the museum.|We are planning to visit the old town and the museum.
Is there any bus go there?|Is there any bus going there?
Should we bring an umbrella or can borrow from hotel?|Should we bring an umbrella or can borrow from the hotel?
We would be very appreciate if you can reply soon.|We would really appreciate it if you can reply soon.
I already paid the deposit by my credit card.|I have already paid the deposit by my credit card.
But I haven't receive the confirm email yet.|But I haven't received the confirm email yet.
If you need my passport number, please let me to know.|If you need my passport number, please let me know.
We like local food but not too much spicy.|We like local food but not too spicy.
I'm looking forward for your reply.|I'm looking forward to your reply.
Thank you for your helping.|Thank you for your help.
She was very kind to us.|
We went to the village by bus.|
He walked from village to village.|
In the evening, we sit in the garden and talk.|
I have a friend who can help you.|
There is a machine that can do this.|
Is there a bus to the airport?|
Are there any trains going there today?|
I found him in the kitchen.|
He found it easy to use.|
We waited for a few minutes.|
Few people know this story.|
Only a few people came.|
They were good friends.|
We are planning a visit to the factory.|
The plan changed last week.|
I would appreciate it if you could reply soon.|
You can pay in cash or by card.|
Please send me a confirmation email.|
Can you suggest a good hotel near the station?|
I look forward to hearing from you.|
He took the bus and went home.|
She opened the box and saw a letter.|
He came in and sat down.|
They made me laugh.|
Let us know when you arrive.|
He is thirty years old.|
The baby is ten months old.|
Can we check out at noon?|
The login page does not work.|
On the last day, we visited a museum.|
Everyone in the office likes her.|
Does everyone in the team know about this?|
Nobody at work told me.|
I care about what people think.|
Do you know what time it is?|
I remember where I put it.|
He went to the shop for some milk.|
We drove to Hue for the weekend.|
She was happy that he had come.|
He said that he was tired.|
I thought he would come.|
I know that he will come.|
If I had more time, I would travel more.|
If he had called me, I would have helped him.|
You can swim, can't you?|
It was in Paris that they met.|
What I like is the food.|
It is time to go.|
It is time for lunch.|
We had the car repaired yesterday.|
My sister had her hair cut last week.|
I remember meeting him once.|
Remember to lock the door.|
Neither of them was right.|
The bridge has been repaired.|
The mold is being repaired now.|
They have measured the parts already.|
The report must be sent today.|
He must have forgotten.|
You should have told me.|
The company has changed its name.|
Its name is on the label.|
The engineer whose report I read is Korean.|
The man who called you is here.|
The hotel, which is near the lake, is expensive.|
That is the reason why we stopped.|
The number is on page 12.|
The parts were checked by the new operator.|
We use a caliper for this dimension.|
The hole is measured with a pin gauge.|
Two of the samples were damaged.|
The other samples were fine.|
Many people in the city use motorbikes.|
The people in my team are friendly.|
He speaks English well and writes good reports.|
She usually gets up early and goes running.|
They often go to the gym or play football.|
I need three more samples.|
Three more people joined us.|
This will take more than two hours.|
The end of the week is a busy time.|
I am sure that he can do it.|
I am not sure whether he can do it.|
I wonder why it broke.|
Tell him to call me.|
Ask the leader to sign the form.|
The supplier asked us to wait.|
The customer rejected the first samples.|
The machine stopped twice yesterday.|
We stopped the machine to clean it.|
The problem is that nobody checked the file.|
The reason for the delay was the weather.|
We informed the customer immediately.|
Please attach the photos to the email.|
The attached file is too large.|
I hurt my leg when I fell down the stairs.|
I felt tired after the trip.|
The road was covered with snow.|
Our company was established since 2005.|Our company was established in 2005.
We have about 500 employee and three factories.|We have about 500 employees and three factories.
The main product of us is plastic case for power tools.|Our main product is plastic case for power tools.
I am in charge the measuring room.|I am in charge of the measuring room.
Every day we receive many sample from production.|Every day we receive many samples from production.
First, we must check the temperature of room.|First, we must check the temperature of the room.
It should be from 21 until 25 degrees.|It should be from 21 to 25 degrees.
Then the samples are put on the table for cooling down.|Then the samples are put on the table to cool down.
If the dimension out of tolerance, we inform the leader.|If the dimension is out of tolerance, we inform the leader.
He will decide to stop the machine or no.|He will decide to stop the machine or not.
Sometimes the problem come from the material.|Sometimes the problem comes from the material.
Other problem is short shot.|Another problem is short shot.
But if the pressure is too much high, the part will have flash.|But if the pressure is too high, the part will have flash.
We also check the color by our eyes.|We also check the color by eye.
The color must be same with the standard sample.|The color must be the same as the standard sample.
All of data is saved in the computer.|All the data is saved in the computer.
At the end of each month, we make a report for show the trend.|At the end of each month, we make a report to show the trend.
The manager will review the report and gives his comment.|The manager will review the report and give his comment.
Last year we reduced the scrap rate from 5% down 2%.|Last year we reduced the scrap rate from 5% down to 2%.
This is a good result that make everyone happy.|This is a good result that makes everyone happy.
In the future, we want to use more robot.|In the future, we want to use more robots.
I hope that my English will be better for talk with customers.|I hope that my English will be better for talking with customers.
My boss often encourage me to join the meeting.|My boss often encourages me to join the meeting.
I am still nervous when speak in front of many people.|I am still nervous when speaking in front of many people.
What do you do in last weekend?|What did you do last weekend?
They feel boring because they don't know anyone here.|They feel bored because they don't know anyone here.
He said it was cheap than he thought.|He said it was cheaper than he thought.
My mother is scared of snake so she waited outside.|My mother is scared of snakes so she waited outside.
In Sunday morning they went back home by train.|On Sunday morning they went back home by train.
I felt a little sad when they left away.|I felt a little sad when they left.
On this day everyone come back home and eat together.|On this day everyone comes back home and eat together.
We usually clean the house before Tet one week.|We usually clean the house one week before Tet.
My mother makes many kind of traditional cakes.|My mother makes many kinds of traditional cakes.
If you come Vietnam in Tet, you can try it.|If you come to Vietnam in Tet, you can try it.
The traffic is also less crowded than usually.|The traffic is also less crowded than usual.
Let me know if you want visit my hometown.|Let me know if you want to visit my hometown.
It is about 100 kilometers far from Hanoi.|It is about 100 kilometers from Hanoi.
The road is good so it only takes two hours by driving.|The road is good so it only takes two hours by car.
I will show you around and introduce you with my family.|I will show you around and introduce you to my family.
They would be very happy to meeting you.|They would be very happy to meet you.
See you soon and take care yourself!|See you soon and take care of yourself!
The bus stops near my house every hour.|
My boss often travels for work.|
The wet material makes bubbles.|
The rescue work took three days.|
The camera cost ninety dollars.|
Our customer in Germany uses this part.|
The product of this process is a clear liquid.|
We are in charge of the measuring room.|
We are open from 8 until 5.|
Keep the temperature from 21 to 25 degrees.|
Is it red or not?|
The answer was a simple yes or no.|
Which machine makes this part?|
Does the machine make a noise?|
I heard the machine make a strange noise.|
The operators often make small mistakes.|
The team often works late.|
This color is the same as the sample.|
All of the data is saved here.|
Most people like it.|
Some of us stayed late.|
She will check the report and give her comment.|
The part that needs repair is on the table.|
The machines that make these parts are old.|
I need more time.|
We need more parts for the test.|
What did you do last weekend?|
What do you do on weekends?|
I am not used to living in the city.|
I didn't use to like coffee.|
Many of these photos are old.|
Much of this is true.|
We have a plan to visit them.|
We plan to visit them at Tet.|
On this day, everyone comes home.|
Everyone wants to come.|
We cleaned the house one week before Tet.|
She makes many kinds of cakes.|
This is a different kind of problem.|
He came to Vietnam last year.|
She lives far from the office.|
The office is ten kilometers from here.|
I will introduce you to my boss.|
They are happy to meet you.|
I am used to working at night.|
He is good at speaking in public.|
My English is better for reading than for speaking.|
The glass broke when it fell.|
The process takes two hours.|
This class starts at seven.|
Dry the material for four hours before use.|
Clean the gauge before use.|
The wet material make bubbles in the part.|The wet material makes bubbles in the part.
The new machine make a loud noise.|The new machine makes a loud noise.
The hot plate make the part soft.|The hot plate makes the part soft.
The material make bubbles.|The material makes bubbles.
My new boss want a report every week.|My new boss wants a report every week.
The new operator forget to clean the mold.|The new operator forgets to clean the mold.
I was stayed up late.|I stayed up late.
We had the breakfast at seven.|We had breakfast at seven.
I went to the supermarket to buying food.|I went to the supermarket to buy food.
There was many people at the station.|There were many people at the station.
We waited in a long time.|We waited for a long time.
I felt sadly after the match.|I felt sad after the match.
I work in this company for three years.|I have worked in this company for three years.
She lives here for ten years.|She has lived here for ten years.
I am use a caliper every day.|I use a caliper every day.
We have a lot of works today.|We have a lot of work today.
We will check the part and sending you the report.|We will check the part and send you the report.
Have one question about the hole in the corner.|I have one question about the hole in the corner.
We need more times to finish.|We need more time to finish.
When I was a child, I often swim there.|When I was a child, I often swam there.
I swam in river with my friends.|I swam in the river with my friends.
Now the river is more dirty than before.|Now the river is dirtier than before.
I started learning English before two years.|I started learning English two years ago.
I am interested in read true stories.|I am interested in reading true stories.
I know a man which fixed old radios.|I know a man who fixed old radios.
In the end, he became famous man.|In the end, he became a famous man.
I hope can meet you soon.|I hope I can meet you soon.
In yesterday meeting, we talked about the mold.|In yesterday's meeting, we talked about the mold.
The customer wants change the color.|The customer wants to change the color.
My boss asked me how long does it take.|My boss asked me how long it takes.
We need at less two weeks.|We need at least two weeks.
We will have other meeting next Monday.|We will have another meeting next Monday.
The camera of it is very good.|Its camera is very good.
I use it for take photos.|I use it to take photos.
I have a headache yesterday.|I had a headache yesterday.
Last week there is an accident in our factory.|Last week there was an accident in our factory.
On my first day in work, I was nervous.|On my first day at work, I was nervous.
I sat with a man who name is Tuan.|I sat with a man whose name is Tuan.
He taught me how use the CMM.|He taught me how to use the CMM.
Please check again your mold.|Please check your mold again.
Please check the mold and sent us the report.|Please check the mold and send us the report.
Please send us the correct action before Friday.|Please send us the corrective action before Friday.
Best regard, Kai.|Best regards, Kai.
I play the football on Saturday.|I play football on Saturday.
After play, we drink some tea.|After playing, we drink some tea.
I wanted to be football player.|I wanted to be a football player.
We traveled to Sapa by a bus.|We traveled to Sapa by bus.
It is most beautiful place in Vietnam.|It is the most beautiful place in Vietnam.
Wait until it cold.|Wait until it is cold.
If the part still hot, wait.|If the part is still hot, wait.
The result will not correct.|The result will not be correct.
He cut his finger because he not wear gloves.|He cut his finger because he did not wear gloves.
If have something wrong, ask your leader.|If there is something wrong, ask your leader.
My neighbor is live alone.|My neighbor lives alone.
She is seventy years.|She is seventy years old.
She wakes up early and water her flowers.|She wakes up early and waters her flowers.
She has two son.|She has two sons.
She never complain about it.|She never complains about it.
My son also like this story.|My son also likes this story.
Nowadays, people uses their phone too much.|Nowadays, people use their phone too much.
Small children have phone.|Small children have a phone.
They play in outside.|They play outside.
They sit at home and watching videos.|They sit at home and watch videos.
Parents should spend more time to play with their children.|Parents should spend more time playing with their children.
I was sick since Monday to Wednesday.|I was sick from Monday to Wednesday.
There is two mistake in the report.|There are two mistakes in the report.
Attach is the new file.|Attached is the new file.
Let me know if you have any question.|Let me know if you have any questions.
I want to improve my skill.|I want to improve my skills.
I will graduate on 2028.|I will graduate in 2028.
I hope my dream come true.|I hope my dream comes true.
My family always support me.|My family always supports me.
I am boring because I have nothing to do.|I am bored because I have nothing to do.
What means this word?|What does this word mean?
The holes are too tightly.|The holes are too tight.
Cut it into small piece.|Cut it into small pieces.
It is too much salty.|It is too salty.
Mr. Dung responsible for the mold.|Mr. Dung is responsible for the mold.
Each people has a different job.|Each person has a different job.
We always help together.|We always help each other.
It name is Apollo.|Its name is Apollo.
I was very scare when I saw it.|I was very scared when I saw it.
I will come more early next time.|I will come earlier next time.
You should wear glove.|You should wear gloves.
Yesterday we stopped the machine and clean the mold.|Yesterday we stopped the machine and cleaned the mold.
Yesterday I was very tired. After that we go home.|Yesterday I was very tired. After that we went home.
Last night he spoke very fast, so I can't understand.|Last night he spoke very fast, so I couldn't understand.
I called him, and he said that he would come.|
He asked me to stop the machine and clean the mold.|
We found the problem and will fix it tomorrow.|
Last year I moved to Hanoi, and now I live near the office.|
Yesterday I met a man who works in a bank.|
The river was dirty, and people fish there every day.|
The part is still hot, so wait.|
After work, we drink tea.|
She made a list of the parts and their weight.|
We worked on the plan for two hours and then went home.|`.split('\n').map(l => l.split('|')); let miss = 0;
PAIRS.forEach(([w, r]) => { const x = EI.check(w).filter(q => q.n), got = x.length ? EI.checkFix(w, x[0]) : ''; if (got !== r) { miss++; console.log('PAIR ' + w + ' -> ' + (got || '(no remark)') + ' ; expected ' + (r || '(no remark)')); } });
// a diary: the text is about a past time, so a verb in the present is a slip; the last lines are about now and stay as they are
const DIARY = 'Last month my company went to Nha Trang. We went by bus and it take ten hours. When we arrived, the hotel is not ready. In the morning we wake up early. Then we ate breakfast near the beach. On the last day we buy some fish for our family. We came home late and we were tired. I am good at swimming, and I like the sea. Now I am back at work.';
{ const x = EI.check(DIARY).filter(q => q.n).map(q => DIARY.slice(q.i, q.i + q.n) + '>' + q.fix).sort().join(' '), want = 'buy>bought is>was take>took wake>woke'; if (x !== want) { miss++; console.log('DIARY ' + x + ' ; expected ' + want); } }
console.log(PAIRS.length - miss + ' of ' + PAIRS.length + ' typical sentences');
console.log('false alarms ' + bad + ' in ' + n + ' correct sentences (' + (bad / n * 100).toFixed(2) + '%), hits ' + hit + ' of ' + all + ' wrong sentences');
if (miss || bad / n > 0.005 || hit / all < 0.3) process.exit(1);
