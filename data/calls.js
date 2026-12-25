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

# method | How did you measure it? | Mark, a customer | Kết quả của khách khác với kết quả của bạn. Mark hỏi bạn đã đo thế nào. | work
> Nam, our result for the hole position is different from yours. How did you measure it? | Nam, kết quả vị trí lỗ của chúng tôi khác của bạn. Bạn đo thế nào?
? Nói máy đo và cách đặt chi tiết.
+ We used a CMM. The part sat on a fixture, with the flat side down. | Chúng tôi dùng CMM. Chi tiết đặt trên đồ gá, mặt phẳng úp xuống.
+ On the CMM, with the part on our fixture. We did not clamp it. | Trên CMM, chi tiết đặt trên đồ gá. Chúng tôi không kẹp.
> OK. And which surfaces did you use for the datums? | Được. Bạn dùng những mặt nào làm chuẩn?
? Trả lời: mặt đáy là A, hai lỗ định vị là B và C.
+ The bottom face is datum A, and the two locating holes are B and C. | Mặt đáy là chuẩn A, hai lỗ định vị là B và C.
+ We followed the drawing: the bottom face first, then the two locating holes. | Chúng tôi theo bản vẽ: mặt đáy trước, rồi hai lỗ định vị.
> Ah, that is the difference. We used the outside edge for B. | À, khác ở chỗ đó. Chúng tôi dùng cạnh ngoài làm B.
? Đề nghị hai bên đo lại cùng một cách.
+ Could you measure it again with the hole as B? Then we can compare the numbers. | Anh đo lại với lỗ làm B được không? Khi đó ta so được các con số.
+ Let's both use the holes, as the drawing says, and compare again. | Hai bên cùng dùng các lỗ như bản vẽ ghi, rồi so lại nhé.
> Good idea. Can you send me the part that you measured? | Ý hay. Bạn gửi tôi chi tiết bạn đã đo được không?
? Đồng ý, và nói thêm một việc bạn sẽ làm.
+ Sure. I'll send part number three today, together with the raw data. | Được. Hôm nay tôi gửi chi tiết số ba, kèm dữ liệu thô.
+ Yes, of course. I'll mark the points on a photo as well. | Vâng, tất nhiên. Tôi sẽ đánh dấu cả các điểm đo trên ảnh.
> That will help a lot. Thank you, Nam. | Vậy sẽ giúp rất nhiều. Cảm ơn Nam.

# chase | The parts have not arrived | a supplier | Bạn gọi hỏi nhà cung cấp về lô hàng đã trễ một tuần. | work
> Good afternoon, customer service. | Chào buổi chiều, dịch vụ khách hàng nghe.
? Nói bạn là ai và gọi về đơn hàng nào.
+ Good afternoon. This is Nam. I'm calling about order four seven two. | Chào buổi chiều. Tôi là Nam. Tôi gọi về đơn hàng 472.
+ Hello, my name is Nam. I'd like to ask about an order: number four seven two. | Xin chào, tôi tên Nam. Tôi muốn hỏi về một đơn hàng: số 472.
> One moment, please. Yes, I have it here. What seems to be the problem? | Xin chờ một chút. Vâng, tôi thấy rồi. Có vấn đề gì vậy?
? Hàng phải tới thứ Hai tuần trước mà chưa thấy. Nói bình tĩnh.
+ It should have arrived last Monday, but we still don't have it. | Đáng lẽ hàng tới thứ Hai tuần trước, nhưng chúng tôi vẫn chưa nhận được.
+ The parts are one week late, and nobody has told us why. | Hàng trễ một tuần, và chưa ai cho chúng tôi biết lý do.
> I'm very sorry. The truck had a problem. The parts will leave tomorrow. | Tôi rất xin lỗi. Xe tải gặp trục trặc. Ngày mai hàng sẽ đi.
? Hỏi chính xác ngày nào tới.
+ So when exactly will they be here? | Vậy chính xác khi nào hàng tới đây?
+ Can you give me an exact date, please? Our production is waiting. | Cho tôi một ngày chính xác được không? Sản xuất của chúng tôi đang chờ.
> By Thursday morning at the latest. | Chậm nhất là sáng thứ Năm.
? Nhờ họ xác nhận bằng email và gửi mã theo dõi.
+ Could you confirm that by email and send me the tracking number? | Bạn xác nhận qua email và gửi tôi mã theo dõi được không?
+ Thank you. Please send me an email with the date and the tracking number. | Cảm ơn. Nhờ bạn gửi email có ngày giao và mã theo dõi.
> Of course. You will have it in five minutes. Sorry again. | Tất nhiên. Năm phút nữa bạn sẽ nhận được. Một lần nữa xin lỗi.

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

# dish | This is not what I ordered | a waiter | Trong nhà hàng, người phục vụ mang nhầm món. | life
> Here you are: the chicken soup. Enjoy your meal! | Món của quý khách đây: súp gà. Chúc ngon miệng!
? Nói lịch sự rằng đây không phải món bạn gọi.
+ Excuse me, I think there is a mistake. I ordered the fish. | Xin lỗi, hình như có nhầm lẫn. Tôi gọi món cá.
+ Sorry, this isn't mine. I asked for the grilled fish. | Xin lỗi, món này không phải của tôi. Tôi gọi cá nướng.
> Oh, I'm so sorry! I'll bring your fish right away. It will take about ten minutes. | Ôi, tôi xin lỗi! Tôi mang cá ra ngay. Mất khoảng mười phút.
? Nói không sao, và gọi thêm một ly nước trong lúc chờ.
+ No problem. Could I have a glass of water while I wait? | Không sao. Cho tôi một ly nước trong lúc chờ nhé?
+ That's OK, I'm not in a hurry. Some water would be nice. | Không sao, tôi không vội. Cho tôi ít nước nhé.
> Of course. Is there anything you can't eat? | Tất nhiên. Quý khách có kiêng món gì không?
? Nói bạn không ăn được cay.
+ Yes, I can't eat very spicy food. Is the fish spicy? | Có, tôi không ăn được món quá cay. Cá có cay không?
+ I don't like spicy food. Can you make it mild? | Tôi không thích món cay. Làm nhạt cay được không?
> Don't worry, it isn't spicy at all. Here is your fish. How is everything? | Đừng lo, không cay chút nào. Cá của quý khách đây. Mọi thứ thế nào ạ?
? Khen món ăn và xin hóa đơn.
+ It's delicious, thank you. Could I have the bill, please? | Ngon lắm, cảm ơn. Cho tôi xin hóa đơn nhé?
+ Really good! I'd like to pay now, please. | Ngon thật! Cho tôi thanh toán nhé.
> Certainly. The soup is free, of course. Thank you for being so patient. | Vâng. Món súp dĩ nhiên miễn phí. Cảm ơn quý khách đã kiên nhẫn.

# neighbor | A new neighbor | a new neighbor | Trong thang máy, bạn gặp người hàng xóm nước ngoài mới chuyển tới. | life
> Hi! I don't think we've met. I'm Emma. I just moved in on the fifth floor. | Chào! Hình như ta chưa gặp nhau. Tôi là Emma. Tôi mới chuyển tới tầng năm.
? Chào, nói tên và bạn ở tầng nào.
+ Nice to meet you, Emma. I'm Nam. I live on the seventh floor. | Rất vui được gặp chị, Emma. Tôi là Nam. Tôi ở tầng bảy.
+ Welcome! My name is Nam. I live two floors above you. | Chào mừng chị! Tôi tên Nam. Tôi ở trên chị hai tầng.
> Nice to meet you too. How long have you lived here? | Tôi cũng rất vui được gặp bạn. Bạn ở đây bao lâu rồi?
? Trả lời: khoảng ba năm. Nói bạn thích điều gì ở đây.
+ For about three years. It's quiet, and the people are friendly. | Khoảng ba năm. Ở đây yên tĩnh, và mọi người thân thiện.
+ Three years now. I like it because my office is close. | Ba năm rồi. Tôi thích vì chỗ làm gần đây.
> That's good to hear. Do you know where I can buy fresh vegetables? | Nghe vậy thì vui quá. Bạn biết chỗ nào mua rau tươi không?
? Chỉ một cái chợ gần đó, và nên đi lúc nào.
+ There is a market behind the building. Go early, before seven. | Có một cái chợ sau tòa nhà. Chị đi sớm nhé, trước bảy giờ.
+ Try the market on the next street. The best time is early in the morning. | Chị thử chợ ở phố bên. Đi sáng sớm là tốt nhất.
> Great, thank you! And is the elevator always this slow? | Tuyệt, cảm ơn bạn! Mà thang máy lúc nào cũng chậm vậy à?
? Đùa một câu, và nói chị cần gì cứ hỏi.
+ Always! That's why I'm so fit. If you need anything, just knock on my door. | Lúc nào cũng vậy! Nên tôi mới khỏe thế này. Cần gì chị cứ gõ cửa nhé.
+ Yes, but you meet your neighbors this way. Ask me if you need any help. | Vâng, nhưng nhờ vậy mới gặp được hàng xóm. Cần giúp gì chị cứ hỏi tôi.
> Ha ha, thank you, Nam. See you around! | Ha ha, cảm ơn Nam. Hẹn gặp lại!
`);
