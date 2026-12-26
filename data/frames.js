/* Sentence frames: the skeleton of a useful sentence, with real examples found in the stories by its pattern.
   # group | group in Vietnamese
   frame | Vietnamese | when it helps (Vietnamese) | pattern | an example from daily life or work
   The text before … goes into the learner's own text when a frame is tapped. Checked by tools/check-content.js: at least five sentences of the stories for each frame. */
EI.frames(String.raw`
# Say how things are | Nói mọi thứ thế nào
There is no … | Không có … | Mở đầu khi thiếu một thứ. | \bThere (?:was|were|is|are) no \w+ | There is no hot water in the hotel.
It is hard to … | Khó mà … | Nhận xét một việc dễ, khó, có thể. | \b[Ii]t (?:is|was) (?:easy|hard|difficult|impossible|possible|important|better|dangerous) to\b | It is hard to hear you on the phone.
It is one of the most … | Đó là một trong những … nhất | Khen hoặc nhấn mạnh mà không nói quá. | \bone of the most \w+ | It is one of the most useful books in our office.
It is as … as … | … bằng … | So sánh ngang nhau. | \bas (?!soon|long|well|far|many|much)\w+ as (?:a|an|the|it|he|they)\b | The new machine is as quiet as a cat.
… has the same … as … | … cùng … với … | Nói hai thứ giống nhau ở một điểm. | \bthe same \w+ as\b | This part has the same size as the old one.
… is made of … | … làm bằng … | Tả một đồ vật. | \bmade (?:of|from)\b | The box is made of wood, not plastic.
… depends on … | … tùy vào … | Khi không có một câu trả lời duy nhất. | \bdepend(?:s|ed)? on\b | The price depends on the size.
… is no longer … | … không còn … nữa | Nói về điều đã thay đổi. | \bno longer \w+ | He is no longer in this department.
# Give a reason | Nêu lý do
That is why … | Đó là lý do … | Kết luận sau khi kể nguyên nhân. | \b[Tt]hat (?:is|was) why\b | It rained all night. That is why the road is closed.
The reason is that … | Lý do là … | Mở đầu lời giải thích. | \b[Tt]he reason (?:is|was|why|for)\b | The reason is that two people were ill.
… because of … | … vì … (+ danh từ) | Nguyên nhân là một danh từ, không phải cả câu. | \bbecause of\b | We were late because of the traffic.
… led to … | … dẫn tới … | Nguyên nhân và hậu quả. | \bled to\b|\bleads to\b | One small mistake led to a long meeting.
… so … that … | … tới mức … | Mức độ gây ra kết quả. | \bso (?!that|many|much)\w+ that\b | The box was so heavy that nobody could lift it.
… so that … | … để … | Nói mục đích bằng cả một câu. | \bso that (?:he|she|it|they|the|people|we|you|nobody|every)\w* | Write it down so that we do not forget.
# Tell a story | Kể một câu chuyện
At first, … | Lúc đầu, … | Mở đoạn: tình hình ban đầu. | ^At first, | At first, I did not understand a word.
In the end, … | Cuối cùng, … | Kết đoạn: chuyện ngã ngũ. | \bIn the end, | In the end, we found the key in his pocket.
It took … to … | Mất … để … | Nói một việc tốn bao lâu. | \bIt took (?!place|part|off)[^,.]{3,45}? to \w+ | It took two weeks to repair the machine.
… for the first time | … lần đầu tiên | Đánh dấu một việc mới. | \bfor the first time\b | Yesterday I spoke English at work for the first time.
I had never … before | Tôi chưa từng … trước đó | Nhấn mạnh một trải nghiệm mới. | \bhad never \w+(?:ed|en|n|t|d)\b | I had never seen snow before.
… again and again | … hết lần này tới lần khác | Việc lặp lại nhiều lần. | \bagain and again\b | He asked the same question again and again.
… kept …ing | … cứ … mãi | Không dừng lại, dù có trở ngại. | \bkept (?:on )?(?!king|thing)\w+ing\b | The phone kept ringing, but nobody answered.
… stopped …ing | … thôi không … nữa | Chấm dứt một việc hay làm. | \bstopped \w+ing\b | I stopped drinking coffee after lunch.
It turned out that … | Hóa ra … | Kể điều bất ngờ phát hiện sau. | \bturned out (?:to|that)\b | It turned out that the meeting was on Friday.
# Talk about people | Nói về người
Nobody knows why … | Không ai biết vì sao … | Nói về một bí ẩn. | \b[Nn]obody (?:knew|knows) (?:why|how|what|where|who|if|exactly)\b | Nobody knows why the light is on.
… asked him to … | … nhờ (bảo) anh ấy … | Thuật lại một lời nhờ. | \basked (?:me|him|her|them|people|us|the \w+) to \w+ | My boss asked me to call the customer.
… wants us to … | … muốn chúng tôi … | Nói điều người khác mong mình làm. | \bwant(?:ed|s)? (?:him|her|them|people|us|you|the \w+|everybody|somebody) to \w+ | The customer wants us to send photos.
… made him … | … khiến anh ấy … | Nguyên nhân làm ai đó thay đổi. | \bma(?:de|ke|kes) (?:him|her|them|people|it|you|us) (?!a |the |to )\w+\b | The bad news made her cry.
… let them … | … cho phép họ … | Cho phép, để cho. | \blet (?:me|him|her|them|people|it|you|us) \w+\b | My father let me drive his car.
… is afraid of … | … sợ … | Nói về nỗi lo. | \bafraid (?:that|of)\b | My son is afraid of the dark.
It was … who … | Chính … là người … | Chỉ rõ đúng người. | \bIt was [^,.]{3,40} (?:who|that) \w+ | It was my sister who found the mistake.
# Disagree and correct | Phản bác và sửa lại
… not only … | … không chỉ … | Thêm một ý lớn hơn. | \bnot only\b | He speaks not only English but also Korean.
… , although … | … , dù … | Hai điều trái với chờ đợi. | \b[Aa]lthough\b | We went out, although it was raining.
… instead of …ing | … thay vì … | Chọn cách khác. | \binstead of \w+ing\b | I walked instead of taking a taxi.
… without …ing | … mà không … | Thiếu một việc đáng lẽ có. | \bwithout (?!king|thing)\w+ing\b | He left without saying goodbye.
In other words, … | Nói cách khác, … | Nói lại cho dễ hiểu. | \b[Ii]n other words\b | The test failed. In other words, we start again.
For example, … | Chẳng hạn, … | Đưa ví dụ ngay sau một ý chung. | \b[Ff]or example\b | Some fruit is cheap now, for example mangoes.
# Say how sure you are | Nói mình chắc tới đâu
It seems that … | Có vẻ … | Nói nhẹ khi chưa chắc. | \b[Ii]t (?:seems|seemed) (?:that|to|like)\b | It seems that nobody read the email.
Some people say that … | Có người nói rằng … | Kể một ý kiến mà không nhận là của mình. | \b(?:[Ii]t is said|[Pp]eople say|[Ss]ome people say) that\b | Some people say that this road is dangerous.
… might have … | … có thể đã … | Đoán về một việc đã qua. | \b(?:may|might|could) have \w+(?:ed|en|n|t|d)\b | She might have missed the bus.
… whether … | … có … hay không | Câu hỏi có/không nằm trong một câu khác. | \bwhether\b | I do not know whether the shop is open.
According to … , … | Theo … , … | Nói rõ nguồn. | \b[Aa]ccording to\b | According to the report, everything is fine.
Imagine that … | Hãy tưởng tượng … | Kéo người nghe vào tình huống. | \b[Ii]magine (?:that|a|you)\b | Imagine that you have one free day a week.
# Say how much | Nói bao nhiêu, tới đâu
… too … to … | … quá … nên không thể … | Quá mức, nên không làm được. | \btoo \w+ (?:for \w+ )?to \w+ | I was too tired to cook.
… enough to … | … đủ … để … | Vừa đủ để làm việc gì. | \b(?!not\b)\w+ enough to \w+ | He is old enough to drive.
… at least … | … ít nhất … | Đưa ra mức tối thiểu. | \bat least\b | Please come at least ten minutes early.
The …er … , the …er … | Càng … càng … | Hai điều tăng giảm cùng nhau. | \b[Tt]he (?:more|less|\w+er)\b[^.;]{3,60}, the (?:more|less|better|\w+er)\b | The more you read, the easier it gets.
… more than half … | … hơn một nửa … | Nói tỉ lệ không cần con số chính xác. | \b(?:[Mm]ore|[Ll]ess) than half\b | More than half of the seats were empty.
… twice as … as … | … gấp đôi … | So sánh bằng số lần. | \b(?:twice|three times|ten times|half) as \w+ as\b | This phone is twice as expensive as mine.
# Give advice | Khuyên và gợi ý
The next time you … , … | Lần tới khi … , … | Lời khuyên nhẹ nhàng gắn với một dịp. | \b[Tt]he next time you\b | The next time you cook, open a window.
By …ing , … | Bằng cách … , … | Nói cách làm. | \b[Bb]y (?!morning|evening|king|spring)\w+ing\b | By starting early, we finished before lunch.
Before …ing , … | Trước khi … , … | Dặn thứ tự việc cần làm. | \b[Bb]efore \w+ing\b | Before leaving, please turn off the lights.
… should have … | … đáng lẽ nên … | Nhìn lại một việc đã qua. | \bshould have \w+ | I should have checked the date.
`);
// how many sentences each frame had on 2026-12-26: the rarer ones are offered first at the end of a story
EI.FR.flatMap(g => g.ls).forEach((f, i) => { f.n = [74, 81, 76, 74, 32, 101, 84, 48, 33, 15, 59, 20, 86, 116, 46, 41, 11, 29, 56, 55, 47, 57, 10, 26, 29, 25, 134, 26, 33, 57, 131, 63, 21, 70, 51, 92, 7, 18, 96, 111, 166, 39, 32, 43, 48, 14, 18, 12, 21, 75, 21, 21][i] || 0; });
