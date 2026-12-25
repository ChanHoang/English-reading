// Practice tasks for the Career stories: see CONTENT_GUIDE.md section 4b for the format. Every detail comes from the story itself.
EI.missions(`
# car-01
chat: Karen
> Thank you for coming. Can you tell me about yourself?
+ Sure. I’m a metrology engineer, and I’ve been working in dimensional inspection for about three years. | Đúng: một câu nói rõ nghề và số năm.
- Sure. I was born in a small town, I have two brothers, and in my free time I like fishing. | Không liên quan tới công việc.
- It’s all on my resume. Please read it. | Thiếu lịch sự, mất cơ hội.
> And what do you do in your job now?
- I help with many different things in the company, and I’m always very busy, every day. | Quá chung chung.
+ I write programs for the CMM, and I manage the first article inspection of new molds. | Đúng: động từ mạnh, việc cụ thể.
- I can’t explain it. It’s too technical. | Không nên từ chối trả lời.
> Why are you looking for a new job?
- Because my boss is terrible, the salary is low, and nobody listens to me. | Đừng nói xấu nơi đang làm.
- I don’t know. I just saw your advertisement. | Cho thấy không chuẩn bị.
+ I’d like to focus on programming measuring machines, and keep learning new instruments. | Đúng: kết bằng công việc mình muốn.
= Good. That was clear, and it only took two minutes. Let’s talk about the job.
# car-02
fix: In the German “dual system,” young people learn in two [languages|places|countries|years|Học ở công ty và ở trường nghề.]: inside a company and at a vocational school. At the Bosch training center in Dong Nai, about 75 percent of the program is [theoretical|practical|free|online|75 phần trăm là thực hành.] work. The apprentices don’t pay extra tuition for the German program, and they even get a monthly [bill|salary|exam|car|Học viên nhận lương hằng tháng.].
What if you haven’t finished your degree yet? Don’t [explain|hide|study|show|Đừng giấu việc chưa học xong.] it. Say what you are studying, when you will finish, and what experience you already have.
# car-03
ev: Read the drawing and find the datums. / Qualify the stylus on the reference sphere. / Connect the part to the drawing with the base alignment. / Watch the probe’s path in the simulation. / Run the program slowly on a real part.
chat: Tín
> I’m new here. My first CMM program looks perfect on the screen. Can I run it at full speed now?
+ Not yet. Run it slowly first, with your hand near the red button. | Đúng: chạy thử chậm trên chi tiết thật.
- Yes. If it looks good on the screen, the machine can’t hit anything. | Nguy hiểm: va chạm có thể gãy kim.
- Yes, but close your eyes. | Vô lý.
> OK. And why are all my positions wrong by the same amount?
- The part is too beautiful. | Vô lý.
- That’s normal. Change the numbers in the report until they fit. | Không trung thực.
+ Check the alignment. One mistake there moves every result. | Đúng: sai hệ tọa độ làm sai toàn bộ.
> Found it! I used the wrong hole for the origin. Can I give the program to the operators now?
- Yes. The program ran once without a crash, so it’s ready for everybody. | Chưa đủ.
+ Measure the same part several times first. The results have to repeat. | Đúng: kiểm tra độ lặp lại rồi mới bàn giao.
- No, never share a program. | Sai.
= Ten times, almost the same numbers. I’m starting to like this machine.
# car-04
fix: On a drawing, a feature control frame is a row of small boxes that you read from left to right. The last boxes show the datums, and their order [doesn’t matter|matters|is random|is secret|Thứ tự A, B, C rất quan trọng.]: the part first sits on datum A, then touches B, then C. For the position of a hole, the tolerance zone is a small [square|cylinder|ball|triangle|Miền dung sai vị trí của lỗ là hình trụ.]. Flatness is different: it doesn’t need any [tolerance|datum|surface|number|Độ phẳng không cần chuẩn.].
A circled M means that the tolerance grows when the hole gets [smaller|bigger|colder|older|Lỗ lớn hơn thì được cộng thêm dung sai.]. If the program forgets this bonus, a good part may be thrown away.
# car-05
chat: Mark
> Hi, I’m the new buyer. Your report has 120 numbers for one small cover! Why did you measure everything?
+ Because it’s a first article inspection. We check every characteristic once before production starts. | Đúng: FAI kiểm toàn bộ, không lấy mẫu vài kích thước.
- Because we had a free afternoon. | Không chuyên nghiệp.
- We didn’t, really. We measured the important ones and wrote the nominal value for the rest. | Gian lận: FAI phải là số đo thật cho mọi kích thước.
> And what are all these little circles on the drawing?
- Small mistakes on the drawing. We’ll correct them, so please ignore them. | Sai.
+ Balloons. Each number matches one line of the report. | Đúng: liên kết bản vẽ với báo cáo.
- The holes in the part. | Sai.
> I see that number 34 is out of tolerance. But we’re in a hurry. Can you just ship the parts?
- Of course. It’s only 0.02 over, and nobody at your company will ever notice it. | Không được giao hàng không phù hợp.
- Yes, I’ve already changed the number. | Gian lận số liệu.
+ Not without a deviation. That has to be your company’s decision, in writing. | Đúng: chấp nhận sai lệch là quyết định của khách hàng.
= Good answer. I’ll ask our engineer about number 34 today.
# car-06
fix: Before we check parts with a gauge, we have to check the gauge. A Gage R&R study usually uses ten parts and three people, and each person measures each part at least [once|three times|ten times|every day|Mỗi người đo mỗi chi tiết ít nhất ba lần.]. If one person gets different results on the same part, the problem is [reproducibility|repeatability|calibration|traceability|Cùng người, cùng chi tiết: độ lặp lại.]. If different people get different results, it is the other R.
The results are given as a percentage. Under [50|10|30|90|Dưới 10 phần trăm là chấp nhận được.] percent, the system is acceptable. Over 30 percent, it needs improvement. And hide the numbers of the parts, so that nobody can [read|remember|break|touch|Người đo không được nhớ giá trị cũ.] the last value.
# car-07
chat: Toàn
> Look! This part is a bit bigger than the last one. I’m going to change the machine settings.
+ Wait. Is the point outside the control limits? If not, it may only be normal variation. | Đúng: nguyên nhân chung thì đừng chỉnh máy.
- Good idea. If you change the settings after every part, all of them will be the same size. | Sai: làm quy trình tệ hơn.
- Yes, and change the drawing, too. | Vô lý.
> It’s inside. But the last eight points all go up, one after another.
- Then everything is fine, because all the points are still inside the limits. | Sai: đó là dấu hiệu trôi.
+ That’s different! It may be a drift. Check the tool and the temperature of the mold. | Đúng: bảy điểm liên tiếp tăng là tín hiệu.
- Then delete two of them. | Gian lận số liệu.
> You were right, the tool was worn. Now the customer asks: Cp is 2.0, but Cpk is only 1.0. Why?
- The customer used the wrong formula. Cp and Cpk are always the same number. | Sai: chỉ bằng nhau khi quy trình nằm đúng tâm.
- The gauge has no battery. | Không liên quan.
+ The spread is small, but the process isn’t in the middle. Move the center. | Đúng: Cp chỉ xét độ rộng, Cpk xét cả vị trí.
= That’s good news. Moving the center is easier than buying a new mold!
# car-08
fix: Some plastic parts are so thin that they bend when something [heats|touches|lights|cleans|Chi tiết mỏng bị cong khi chạm.] them. For these parts, factories use a machine with a camera. The software looks for the place where the picture changes from light to dark: the [center|edge|name|color|Phần mềm tìm cạnh.]. If the light comes from below, the part looks like a black shape. That gives very sharp [inside|outside|hidden|soft|Đèn nền cho đường viền ngoài rất rõ.] edges, but it can’t show a step on the top.
Shiny metal is difficult, because it creates glare. In that case, [more|less|no|red|Ít ánh sáng hơn thường tốt hơn.] light is often better.
# car-09
chat: Ms. Miller
> We’d prefer six years of experience, and you have about three. Why should we choose you?
+ That’s true. But I’ve used measuring tools since 2019, I know CALYPSO well, and I learn new software quickly. | Đúng: thừa nhận khoảng cách rồi đưa bằng chứng.
- I have more than ten years, really. There must be a mistake in the resume. I’ll send you a better one tomorrow. | Không trung thực.
- Then you should choose somebody else. | Tự bỏ cuộc.
> Tell me about a time when you had a measurement problem.
- I’ve never had a problem. | Khó tin và bỏ lỡ cơ hội.
+ A dimension was out of tolerance. I checked the alignment, measured it again, and compared our method with the customer’s. | Đúng: tình huống, hành động, kết quả.
- Yes, once an operator measured everything wrong. It wasn’t my fault, so I told my boss and went back to my own work. | Đổ lỗi.
> Do you have any questions for us?
- No, not really. | Luôn nên có câu hỏi.
- Yes. How long is lunch, and how soon can I take a long holiday? | Không phải câu hỏi đầu tiên nên hỏi.
+ Yes. Which of your parts are the hardest to measure? | Đúng: cho thấy sự quan tâm thật.
= Great question! The small connectors. Come, I’ll show you the lab.
# car-10
fix: A customer has measured your part and found a problem. Before you reply, measure the part again and compare the [prices|methods|names|colors|So sánh phương pháp đo hai bên.]. Often, the two results are different because the methods are different. Write a polite email, and never write that the customer is [right|wrong|busy|polite|Đừng viết “you are wrong”.].
If the part really is out of tolerance, tell the customer [after|before|instead of|without|Báo trước khi giao hàng.] the delivery. Customers can accept bad news, but not a surprise. And when you can’t solve a problem yourself, ask for help [late|early|never|quietly|Chờ quá lâu mới là sai lầm.]. Waiting too long is the real mistake.
# car-11
chat: Ms. Carter
> Hi! We’re both going to the tenth floor. So, what do you do?
+ I’m a metrology engineer. I write programs that check whether parts match their drawings. | Đúng: ngắn, rõ, người ngoài nghề cũng hiểu.
- Oh, that’s a very long story. It all began when I was a student, and my uncle told me… | Quá dài cho ba mươi giây.
- Nothing special. | Bỏ lỡ cơ hội.
> Interesting! What kind of parts?
- All kinds of parts, really. I’m very good at my job, everybody says so, and my boss says it too. | Không trả lời câu hỏi, không kiểm chứng được.
+ Car parts for the first few years, and now plastic parts. I check the first ones from every new mold. | Đúng: chi tiết cụ thể, đáng tin.
- CMM, VMM, GD&T, MSA, FAI, PPAP. | Chỉ là một danh sách chữ viết tắt.
> We have a lab here. This is my floor…
- Wait, please! I haven’t told you about my certificates and my hobbies yet! | Hãy biết dừng.
- Goodbye forever. | Thiếu tự nhiên.
+ I’d love to hear about it. May I send you a short email? | Đúng: mở đường cho cuộc nói chuyện tiếp theo.
= Please do. Here’s my card. That was the best thirty seconds of my day!
# car-12
fix: It is Lan’s first day in a new measurement lab. She has practiced her introduction, and she arrives [an hour late|a little early|at lunch|in the evening|Đến sớm 15–30 phút.]. She leaves her food and her bag in the locker, because dust and oil can change a [name|result|shift|door|Bụi và dầu làm sai kết quả đo.]. When she meets somebody new, she says her name, her role and one short line about her work. Then she asks a question and [talks|listens|leaves|sleeps|Lắng nghe nhiều như nói.].
In the evening, she writes down the new names while she still remembers them. Nobody expects her to know [anyone|everything|her name|the way home|Người mới không cần biết hết.], and good teams like questions.
# car-13
chat: Emily
> Good morning from Indiana! Can everybody hear me? Let’s start. Who’s on the call from Vietnam?
+ Good morning, Emily. I’m the metrology engineer on this project. | Đúng: nói tên vai trò ngay từ đầu.
- Good evening! You said “good morning,” but it’s 8 p.m. here. | Không cần sửa lời khách.
- (You say nothing. Your microphone is off.) | Nhớ bật micro trước khi nói.
> Nice to meet you. What will you be responsible for?
- Everything, I think. Just write to our office, and somebody there will answer you in a few days. | Quá mơ hồ.
+ I’ll write the CMM programs, run the FAI after each trial, and answer your measurement questions. | Đúng: ba việc cụ thể.
- Please ask my manager. | Không tự giới thiệu được việc của mình.
> Great. When can we have the … drawing?
- Yes, yes, no problem! We will send everything that you need very soon. | Chưa nghe rõ mà đã đồng ý là nguy hiểm.
- I don’t like that question. | Thiếu lịch sự.
+ Sorry, could you repeat the last part? The sound wasn’t clear. | Đúng: hỏi lại tốt hơn trả lời sai.
= Sure: the balloon drawing. By Friday? Perfect. I’ll put it in the minutes.
# car-14
fix: When you write to a customer for the first time, start with a clear [picture|subject line|joke|price|Dòng tiêu đề là thứ được đọc đầu tiên.]. “New metrology contact for part 12345” is better than “Hello.” In three or four sentences, say who you are, why you are writing, and what you will do for them. Put your manager in [bcc|cc|the subject|the attachment|Dùng cc cho người chỉ cần biết.] if he or she only needs to know.
Before you press Send, look for empty places such as “Dear Client Name.” Check the numbers, too: 0.05 mm and 0.5 mm are very [similar|different|small|old|Hai dung sai này khác nhau mười lần.]! And if nobody answers, wait two or three [hours|working days|months|minutes|Chờ 2–3 ngày làm việc rồi mới nhắc.] before you write again.
# car-15
chat: Mr. Harris
> I only have ten minutes. How was the T1 trial?
+ It’s not ready for approval. Cavities 1, 3 and 4 pass, but cavity 2 has three dimensions out of tolerance. | Đúng: kết luận trước.
- Well, on Monday we put the mold on the machine, then we waited for the material, and then… | Đừng kể theo thứ tự thời gian.
- Here are all 2,400 numbers. | Quá nhiều dữ liệu.
> Three dimensions. Is it one problem or three?
- I don’t know yet. The table has more than two thousand numbers, and I haven’t read all of them. | Người trình bày phải tóm tắt được.
+ Two of them are on the same boss, so we should look at that area of the mold first. | Đúng: biểu đồ Pareto chỉ ra điều này.
- It’s not a problem. Let’s hide it on the last slide. | Không trung thực.
> Are you sure that you measured it correctly?
- Of course! Don’t you trust me? | Đừng coi đó là chuyện cá nhân.
- Of course! I’ve been doing this job for years, and nobody has ever asked me that. Don’t you trust my work? | Thiếu trách nhiệm.
+ That’s a fair question. Here are the alignment and the Gage R&R, and we can measure one part again together. | Đúng: trả lời bằng dữ liệu.
= Good. That’s all I needed. Send me the plan for T2, please.
# car-16
fix: Most measurements in a factory are still made with simple hand tools. Before you use a caliper, clean it, close it and check that it shows [ten|zero|one|nothing|Phải kiểm tra điểm 0.]. When you read a scale without a screen, look straight at it. If you look from the side, you will read the [same|wrong|old|exact|Nhìn lệch gây sai số thị sai.] value. A micrometer is more exact, but if you turn it too hard, the part is pressed and the reading is too [big|small|slow|clear|Ép chi tiết làm số đo nhỏ đi.]. That’s why it has a ratchet.
A pin gauge doesn’t give you a number, only a decision: the go pin must enter the hole, and the no-go pin must [enter too|stay out|be longer|turn|Đầu “no-go” không được lọt.].
# car-17
chat: Hà
> I saw the first parts from the new mold. Some aren’t even full! The project is a disaster!
+ Calm down, that’s normal. A new mold almost never makes perfect parts on the first day. | Đúng: thử khuôn là để tìm lỗi.
- Yes, it is. If the first parts are bad, the mold will never be good, so we should stop here. | Quá vội.
- Then let’s throw the mold away. | Vô lý.
> And there’s a thin layer of plastic all along the edge. What do you call that in English?
- A short shot. It means that there was too much plastic in the mold. | Sai: short shot là chi tiết thiếu nhựa.
+ Flash. It escapes where the two halves of the mold meet. | Đúng: bavia ở đường phân khuôn.
- A weld line. | Sai: đó là đường hàn, nơi hai dòng nhựa gặp nhau.
> The parts are still warm, but the boss wants numbers. Can you measure them now?
- Sure, warm parts are easier to measure. | Sai: kích thước còn thay đổi.
- Sure. Warm parts are softer, so they’re easier to measure, and the numbers are the same. | Làm sai điều kiện đo.
+ Not yet. Plastic keeps shrinking after molding. I’ll wait for the time in the MSOP. | Đúng: chờ đúng thời gian quy định.
= OK, I’ll tell the boss. Coffee while the parts cool down?
# car-18
fix: FAI asks whether the first part is correct. PPAP asks a bigger question: can the [customer|process|drawing|truck|PPAP chứng minh quy trình.] make correct parts again and again? So the parts must come from the real mold and the real machine, not from a [factory|prototype|supplier|cavity|Không dùng chi tiết từ khuôn mẫu thử.] tool. There are five submission levels, and the normal one is Level [1|3|5|7|Mức 3 là mức mặc định.].
At the end, somebody signs a form called the PSW. This person promises that the parts meet all the requirements, so nobody should sign results that they haven’t [liked|seen|sold|printed|Không ký thứ mình chưa xem.]. If the customer says no, read the reason, fix every point and send the package again.
# car-19
ev: Factories in different countries used different temperatures. / A committee in Paris agreed on 20 degrees. / ISO made it a recommendation. / It became the standard ISO 1. / Ted Doiron wrote about the history of the rule.
chat: Vinh
> The customer measured our metal part in his workshop and got a bigger number than we did. Who’s right?
+ Ask him about the temperature. Drawings are always for 20 degrees Celsius. | Đúng: theo ISO 1.
- We are, of course. Our CMM is newer and much more expensive than his. | Không có cơ sở.
- He is. Customers never make mistakes. | Không có cơ sở.
> His workshop was at 32 degrees. Is that important?
- No, metal doesn’t change. | Sai: kim loại nở ra khi nóng.
+ Yes. Most materials grow when they get warmer, and plastic grows even more than steel. | Đúng: giãn nở nhiệt.
- Yes. Metal gets smaller when it’s hot, and plastic doesn’t change at all. | Sai: ngược lại.
> So can I take a part from the hot truck and measure it at once in our cool lab?
- Yes, the lab makes it cold immediately. | Sai: chi tiết dày cần nhiều giờ.
- Yes, but be quick, because the part gets smaller as soon as it’s in the lab. | Sai.
+ No. Leave it in the lab first, until the part and the room have the same temperature. | Đúng: cân bằng nhiệt rồi mới đo.
= OK, I’ll leave it overnight and write the temperature in the report.
# car-20
fix: A customer reports that a hole is 0.05 mm too small. What do you do first? Even before you know the cause, you must [blame|protect|visit|forget|Bảo vệ khách hàng trước (D3).] the customer: find all the suspect parts and keep them away from the good ones. Then ask “why” again and again. The hole is small because a pin in the mold was bent. It was bent because a [customer|part|screwdriver|gauge|Chi tiết kẹt trong khuôn làm cong chốt.] had stuck in the mold. And nobody noticed, because the hole was checked only once per [hour|shift|minute|part|Chỉ kiểm một lần mỗi ca.].
A new pin is not enough. The check must change, too, and you need [luck|data|a meeting|time off|Cần số liệu để chứng minh đã hết lỗi.] to show that the fix really works.
`);
