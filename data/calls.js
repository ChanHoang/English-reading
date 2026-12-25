/* Practice a call (Career and Vocabulary; DECISIONS.md §87). Invented conversations: the people, companies and numbers are not real.
   # id | title | who you talk to | the situation (Vietnamese) | work or life
   > what the other person says | Vietnamese
   ? what you have to say now (Vietnamese)
   + one good answer | Vietnamese          (two or three; any of them fits the next line)
   A last line with > ends the call. The lines get a recorded voice (tools/audio-items.js). */
EI.callsAdd(`
# number | You did not hear the number | Laura, a customer | Laura gọi về báo cáo FAI. Đường truyền kém, bạn không nghe rõ con số. | work
> Hi, this is Laura. Do you have a minute to talk about the FAI report? | Chào, tôi là Laura. Bạn có một phút để nói về báo cáo FAI không?
? Chào lại và đồng ý.
+ Hi Laura. Yes, of course. Go ahead. | Chào Laura. Vâng, tất nhiên. Chị cứ nói.
+ Hi Laura. Sure, let me open the report first. | Chào Laura. Được, để tôi mở báo cáo đã.
> On page two, the wall thickness in cavity four is two point one five. The drawing says two point zero five at most. | Ở trang hai, độ dày thành của cavity bốn là 2,15. Bản vẽ ghi tối đa 2,05.
? Bạn chưa nghe rõ con số. Nhờ Laura nói lại.
+ Sorry, the line is not very good. Could you say the number again, please? | Xin lỗi, đường truyền không tốt lắm. Chị nói lại con số được không?
+ Sorry, was that two point one five or two point five? | Xin lỗi, đó là 2,15 hay 2,5?
> Sure. Two point one five. It is on page two, row six. | Được. 2,15. Ở trang hai, dòng sáu.
? Nhắc lại để chắc là đã hiểu đúng.
+ So the wall in cavity four is two point one five. Is that right? | Vậy độ dày thành ở cavity bốn là 2,15. Đúng không ạ?
+ Let me repeat that: page two, row six, two point one five. | Để tôi nhắc lại: trang hai, dòng sáu, 2,15.
> Yes, that's right. Is it a mistake in the report, or is the part really too thick? | Vâng, đúng rồi. Báo cáo ghi nhầm, hay chi tiết dày thật?
? Bạn chưa biết. Hứa kiểm tra và nói khi nào sẽ trả lời.
+ I don't know yet. I will measure it again and send you an email by three o'clock. | Tôi chưa biết. Tôi sẽ đo lại và gửi email cho chị trước ba giờ.
+ I'm not sure. Can I check it and get back to you this afternoon? | Tôi không chắc. Tôi kiểm tra rồi trả lời chị chiều nay được không?
> Perfect. Thank you for your help. Talk to you later. | Tuyệt. Cảm ơn bạn. Nói chuyện sau nhé.

# late | The report will be late | Mark, a customer | Bạn phải báo tin không vui: máy CMM hỏng, báo cáo trễ hai ngày. | work
> Hello, Mark speaking. | A lô, Mark nghe đây.
? Giới thiệu mình và nói lý do gọi.
+ Hi Mark, this is Nam. I'm calling about the report for Friday. | Chào Mark, tôi là Nam. Tôi gọi về báo cáo hạn thứ Sáu.
+ Good morning, Mark. It's Nam. Do you have a moment? It's about Friday's report. | Chào buổi sáng Mark. Nam đây. Anh có một chút thời gian không? Về báo cáo thứ Sáu.
> Oh, hi. Is everything OK? | Ồ, chào bạn. Mọi thứ ổn chứ?
? Nói thẳng: báo cáo sẽ trễ, và lý do.
+ I'm afraid the report will be late. Our measuring machine broke down yesterday. | Tôi e là báo cáo sẽ trễ. Máy đo của chúng tôi hỏng hôm qua.
+ Not quite. Our measuring machine is down, so we can't finish the report on time. | Không hẳn. Máy đo của chúng tôi đang hỏng, nên chúng tôi không xong báo cáo đúng hạn được.
> I see. How late are we talking about? | Tôi hiểu. Trễ bao lâu?
? Nói ngày mới, và điều bạn làm được ngay bây giờ.
+ Two days. But I can send you the results we already have today. | Hai ngày. Nhưng hôm nay tôi gửi được các kết quả đã có.
+ You will have the full report on Tuesday. The first ten dimensions are ready now. | Anh sẽ có báo cáo đầy đủ vào thứ Ba. Mười kích thước đầu đã xong.
> OK, that helps. Can you put that in an email, so I can tell my team? | Được, vậy cũng đỡ. Bạn viết vào email để tôi báo với nhóm được không?
? Đồng ý, và xin lỗi một lần, ngắn gọn.
+ Of course. I'll send it in ten minutes. Sorry again for the delay. | Tất nhiên. Mười phút nữa tôi gửi. Một lần nữa xin lỗi vì chậm trễ.
+ Sure, I'll write it right away. I'm sorry for the trouble. | Được, tôi viết ngay. Xin lỗi vì sự phiền phức này.
> No problem. Thanks for telling me early. Bye. | Không sao. Cảm ơn vì đã báo sớm. Chào nhé.

# disagree | You do not agree | Tom, a toolmaker | Tom muốn đo bằng thước cặp cho nhanh. Bạn không đồng ý, nhưng nói lịch sự. | work
> We are short of time. Let's just measure the hole with a caliper. | Chúng ta thiếu thời gian. Cứ đo lỗ bằng thước cặp đi.
? Không đồng ý một cách lịch sự, và nói lý do.
+ I see your point, but a caliper is not accurate enough for this tolerance. | Tôi hiểu ý anh, nhưng thước cặp không đủ chính xác cho dung sai này.
+ I'm not sure that is a good idea. The tolerance is only two hundredths of a millimeter. | Tôi không chắc đó là ý hay. Dung sai chỉ có hai phần trăm milimét.
> But the machine is busy until tomorrow. | Nhưng máy bận tới ngày mai.
? Đề xuất cách khác.
+ How about using pin gauges? We could do it in ten minutes. | Dùng pin gauge thì sao? Mười phút là xong.
+ What if we measure two parts tonight, after the machine is free? | Nếu tối nay ta đo hai chi tiết, sau khi máy trống, thì sao?
> Hmm. Will the customer accept that? | Hừm. Khách có chấp nhận cách đó không?
? Bạn nghĩ là có, nhưng cần hỏi lại cho chắc.
+ I think so, but let me ask them to be sure. | Tôi nghĩ có, nhưng để tôi hỏi họ cho chắc.
+ They accepted it last time. I'll check with them again. | Lần trước họ chấp nhận. Tôi sẽ hỏi lại họ.
> All right. Let me know what they say. | Được rồi. Họ nói sao thì báo tôi nhé.
? Đồng ý, và nói khi nào báo lại.
+ I will. You'll hear from me before lunch. | Vâng. Trước giờ trưa anh sẽ có tin.
+ Sure. I'll call you as soon as I know. | Được. Biết là tôi gọi anh ngay.
> Good. Thanks for thinking about it. | Tốt. Cảm ơn vì đã nghĩ kỹ chuyện này.

# status | Your turn in the meeting | Anna, a project manager | Họp trực tuyến mỗi tuần. Anna mời từng người nói về việc của mình. | work
> Good morning, everyone. Nam, would you like to start? | Chào buổi sáng mọi người. Nam, bạn bắt đầu nhé?
? Nói tuần này bạn đã xong việc gì.
+ Sure. This week we finished measuring all eight cavities. | Vâng. Tuần này chúng tôi đã đo xong cả tám cavity.
+ Good morning. We finished the measurements yesterday. | Chào buổi sáng. Hôm qua chúng tôi đã đo xong.
> Great. Any problems? | Tuyệt. Có vấn đề gì không?
? Có một vấn đề nhỏ ở cavity ba. Nói bạn đang làm gì với nó.
+ Just one. Cavity three is a little too small, so the mold team is checking the core. | Chỉ một. Cavity ba hơi nhỏ, nên nhóm khuôn đang kiểm tra lõi.
+ There is a small problem with cavity three. We are looking for the cause now. | Có một vấn đề nhỏ ở cavity ba. Chúng tôi đang tìm nguyên nhân.
> When do you think it will be fixed? | Bạn nghĩ khi nào sửa xong?
? Chưa chắc ngày. Nói phỏng đoán, và nói rõ đó là phỏng đoán.
+ Probably by Wednesday, but I can't promise that yet. | Có lẽ trước thứ Tư, nhưng tôi chưa hứa được.
+ My best guess is Wednesday. I'll know more tomorrow. | Tôi đoán là thứ Tư. Ngày mai tôi sẽ biết rõ hơn.
> OK. Is there anything you need from us? | Được. Bạn có cần gì từ chúng tôi không?
? Nhờ một việc: gửi bản vẽ mới nhất.
+ Yes. Could someone send me the latest drawing, please? | Có. Ai đó gửi cho tôi bản vẽ mới nhất được không?
+ Just one thing. I need the latest version of the drawing. | Chỉ một thứ. Tôi cần phiên bản mới nhất của bản vẽ.
> I'll send it after the meeting. Thank you, Nam. Who is next? | Họp xong tôi gửi. Cảm ơn Nam. Ai tiếp theo nào?

# smalltalk | Two minutes before the meeting | Laura, a customer | Bạn vào phòng họp trực tuyến sớm. Chỉ có Laura ở đó. | work
> Hi Nam! You're early too. How are you today? | Chào Nam! Bạn cũng vào sớm. Hôm nay bạn thế nào?
? Trả lời ngắn, rồi hỏi lại.
+ I'm fine, thanks. How about you? | Tôi khỏe, cảm ơn. Còn chị?
+ Pretty good, thank you. It's Friday! How are you? | Khá tốt, cảm ơn chị. Thứ Sáu rồi mà! Chị thế nào?
> Good, thanks. It's snowing here. What's the weather like in Vietnam? | Tôi khỏe, cảm ơn. Bên này đang có tuyết. Thời tiết ở Việt Nam thế nào?
? Tả thời tiết, thêm một câu cho vui.
+ It's thirty-two degrees and sunny. I would love to see some snow. | Ba mươi hai độ và nắng. Tôi rất muốn được thấy tuyết.
+ Hot, as always. I have never seen snow in my life. | Nóng như mọi khi. Cả đời tôi chưa thấy tuyết.
> Ha, you can have ours! Do you have any plans for the weekend? | Ha, bạn lấy tuyết của chúng tôi đi! Cuối tuần bạn có kế hoạch gì không?
? Nói một kế hoạch đơn giản, rồi hỏi lại Laura.
+ Nothing special. I'm going to visit my parents. And you? | Không có gì đặc biệt. Tôi định về thăm bố mẹ. Còn chị?
+ I want to sleep late and read a book. What about you? | Tôi muốn ngủ nướng và đọc sách. Còn chị?
> I'm taking my kids skiing. Oh, I think the others are here now. | Tôi đưa bọn trẻ đi trượt tuyết. À, hình như mọi người vào rồi.
? Kết thúc chuyện phiếm một cách lịch sự.
+ That sounds fun. Shall we start? | Nghe vui đấy. Chúng ta bắt đầu nhé?
+ Have fun on the snow! OK, let's begin. | Chúc vui với tuyết! Nào, ta bắt đầu thôi.
> Yes. Good morning, everybody. | Vâng. Chào buổi sáng mọi người.

# hotel | A room for two nights | the hotel | Bạn gọi đặt phòng khách sạn cho chuyến công tác. | life
> Good evening, Lakeside Hotel. How can I help you? | Chào buổi tối, khách sạn Lakeside. Tôi giúp gì được cho quý khách?
? Nói bạn muốn đặt phòng, mấy đêm, từ ngày nào.
+ Hello. I'd like to book a single room for two nights, from the tenth of May. | Xin chào. Tôi muốn đặt một phòng đơn hai đêm, từ ngày 10 tháng 5.
+ Good evening. Do you have a room for one person, from May tenth to twelfth? | Chào buổi tối. Có phòng cho một người, từ ngày 10 tới 12 tháng 5 không?
> Let me check. Yes, we do. It's eighty-five dollars a night. | Để tôi xem. Vâng, có. 85 đô-la một đêm.
? Hỏi giá đó đã có bữa sáng chưa.
+ Is breakfast included? | Đã gồm bữa sáng chưa?
+ Does that include breakfast? | Giá đó có gồm bữa sáng không?
> Yes, breakfast is from six thirty to ten. What time will you arrive? | Có, bữa sáng từ sáu giờ rưỡi tới mười giờ. Mấy giờ quý khách tới?
? Bạn tới muộn, khoảng mười một giờ đêm. Hỏi có sao không.
+ Quite late, around eleven at night. Is that a problem? | Khá muộn, khoảng mười một giờ đêm. Có sao không?
+ My flight lands at ten, so about eleven. Will somebody be there? | Máy bay của tôi hạ cánh lúc mười giờ, nên khoảng mười một giờ. Lúc đó có người không?
> No problem at all. Somebody is always at the desk. Can I have your name, please? | Không sao cả. Quầy luôn có người. Cho tôi xin tên?
? Nói tên và đánh vần.
+ It's Nam. That's N, A, M. | Tôi tên Nam. N, A, M.
+ My name is Nam. Shall I spell it for you? N, A, M. | Tôi tên Nam. Tôi đánh vần nhé? N, A, M.
> Thank you, Nam. We'll see you in May. | Cảm ơn Nam. Hẹn gặp vào tháng 5.

# bag | Your bag did not arrive | the airport desk | Bạn vừa xuống máy bay, nhưng va-li không ra. | life
> Hello. What can I do for you? | Xin chào. Tôi giúp gì được cho bạn?
? Nói chuyện gì đã xảy ra.
+ My suitcase didn't arrive. I waited for forty minutes. | Va-li của tôi không tới. Tôi đã đợi bốn mươi phút.
+ I can't find my bag. Everyone else has left. | Tôi không tìm thấy túi của mình. Mọi người đi hết rồi.
> I'm sorry to hear that. Which flight were you on? | Rất tiếc. Bạn đi chuyến nào?
? Nói chuyến bay từ đâu tới.
+ The flight from Singapore. It landed at two fifteen. | Chuyến từ Singapore. Hạ cánh lúc hai giờ mười lăm.
+ I came from Hanoi, and I changed planes in Singapore. | Tôi đi từ Hà Nội, và đổi máy bay ở Singapore.
> And what does your suitcase look like? | Va-li của bạn trông thế nào?
? Tả kích cỡ, màu, và một dấu hiệu riêng.
+ It's medium-sized and dark blue, with a yellow ribbon on the handle. | Cỡ vừa, màu xanh đậm, có dải ruy băng vàng ở tay cầm.
+ It's a small black suitcase. My name is on the side. | Một va-li đen nhỏ. Tên tôi ở mặt bên.
> Thank you. It is still in Singapore. It will be here tomorrow morning. | Cảm ơn. Nó vẫn ở Singapore. Sáng mai nó sẽ tới đây.
? Hỏi họ có đưa tới khách sạn được không.
+ Could you send it to my hotel, please? | Gửi tới khách sạn của tôi được không?
+ Do I have to come back, or can you bring it to my hotel? | Tôi phải quay lại, hay các bạn mang tới khách sạn được?
> We'll bring it to you before noon. Please write the address here. | Chúng tôi sẽ mang tới trước trưa. Bạn ghi địa chỉ vào đây nhé.

# lost | Two tourists need help | a tourist | Trên phố, một du khách hỏi đường bạn. | life
> Excuse me, do you speak English? | Xin lỗi, bạn có nói tiếng Anh không?
? Nói có, một chút, và sẵn lòng giúp.
+ A little. How can I help you? | Một chút. Tôi giúp gì được?
+ Yes, a bit. Are you lost? | Có, một chút. Bạn bị lạc à?
> We're looking for the old post office. Is it far from here? | Chúng tôi tìm bưu điện cũ. Có xa đây không?
? Nói không xa, đi bộ khoảng mười phút.
+ Not at all. It's about ten minutes on foot. | Không xa. Đi bộ khoảng mười phút.
+ No, you can walk there in ten minutes. | Không, bạn đi bộ mười phút là tới.
> Great. Which way should we go? | Hay quá. Chúng tôi nên đi đường nào?
? Chỉ đường: đi thẳng, rẽ trái ở cây cầu.
+ Go straight, and turn left at the bridge. You will see a big yellow building. | Đi thẳng, rẽ trái ở cây cầu. Bạn sẽ thấy một tòa nhà lớn màu vàng.
+ Walk along this street to the bridge, then turn left. It's on your right. | Đi dọc con phố này tới cây cầu, rồi rẽ trái. Nó ở bên phải bạn.
> Thank you so much. Your city is beautiful! Is there a good place to eat near there? | Cảm ơn nhiều. Thành phố của bạn đẹp quá! Gần đó có chỗ nào ăn ngon không?
? Gợi ý một chỗ, và nói vì sao.
+ Try the small noodle shop next to it. It's cheap, and it's always full. | Thử quán mì nhỏ bên cạnh. Rẻ, và lúc nào cũng đông.
+ There is a night market behind the post office. My favorite is the grilled fish. | Có chợ đêm sau bưu điện. Món tôi thích nhất là cá nướng.
> That sounds perfect. Have a nice evening! | Nghe tuyệt quá. Chúc buổi tối vui vẻ!
`);
