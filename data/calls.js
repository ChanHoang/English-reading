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

# oot | The hole is too big | Ms. Park, a customer | Bốn trong năm mẫu của cavity 2 vượt giới hạn trên. Ms. Park hỏi chi tiết. | work
> Hello, I just opened your FAI report. Cavity two is red. What happened? | Xin chào, tôi vừa mở báo cáo FAI. Cavity hai màu đỏ. Có chuyện gì vậy?
? Nói vấn đề: kích thước nào, bao nhiêu mẫu, vượt bao nhiêu.
+ The hole in cavity two is too big. Four of the five samples are over the limit, by up to 0.02 millimeters. | Lỗ ở cavity hai bị to. Bốn trên năm mẫu vượt giới hạn, nhiều nhất 0,02 mm.
+ It's dimension twelve, the hole diameter. The other cavities are fine, but cavity two is 0.02 over the upper limit. | Đó là kích thước 12, đường kính lỗ. Các cavity khác tốt, nhưng cavity hai vượt giới hạn trên 0,02.
> Are you sure that it is the part, and not the measurement? | Bạn có chắc là do chi tiết, không phải do phép đo không?
? Nói bạn đã kiểm tra lại thế nào.
+ Yes. We measured the same parts again this morning and got the same values. | Vâng. Sáng nay chúng tôi đo lại đúng các chi tiết đó và được giá trị như cũ.
+ I think so. We used a second method, a pin gauge, and it gave the same answer. | Tôi nghĩ vậy. Chúng tôi dùng cách thứ hai, pin gauge, và kết quả giống nhau.
> OK. So what do you need from us? | Được. Vậy các bạn cần gì từ chúng tôi?
? Đưa ra hai lựa chọn cho khách quyết định.
+ We can correct the mold before T2, or you can check if the part works as it is. Which do you prefer? | Chúng tôi có thể sửa khuôn trước T2, hoặc chị kiểm tra xem chi tiết như hiện tại có dùng được không. Chị muốn cách nào?
+ Could you tell us if this hole is important for the assembly? If it is, we will fix the mold. | Chị cho biết lỗ này có quan trọng khi lắp ráp không? Nếu có, chúng tôi sẽ sửa khuôn.
> It is important. A pin goes into it. Please correct the mold. | Quan trọng. Có một chốt lắp vào đó. Xin hãy sửa khuôn.
? Xác nhận việc sẽ làm và thời hạn báo lại.
+ Understood. We will correct cavity two and send you new results after T2. | Tôi hiểu. Chúng tôi sẽ sửa cavity hai và gửi kết quả mới sau T2.
+ All right. I'll talk to the mold shop today and send you the date tomorrow. | Được. Hôm nay tôi nói với xưởng khuôn và ngày mai gửi chị ngày cụ thể.
> Thank you. That's clear. | Cảm ơn. Rõ rồi.

# audit | A question in an audit | Mr. Weber, an auditor | Ông Weber đánh giá phòng đo. Ông hỏi, bạn trả lời ngắn và đưa bằng chứng. | work
> How do you know that this caliper is correct? | Làm sao bạn biết thước cặp này đo đúng?
? Nói về hiệu chuẩn và nhãn trên thước.
+ It is calibrated every year. You can see the date on this label. | Nó được hiệu chuẩn mỗi năm. Ông thấy ngày trên nhãn này.
+ We calibrate it once a year, and we check the zero every morning. | Chúng tôi hiệu chuẩn mỗi năm một lần, và mỗi sáng kiểm tra điểm 0.
> And where is the record? | Hồ sơ ở đâu?
? Đề nghị cho xem hồ sơ.
+ It's in our system. Let me show you. | Có trong hệ thống. Để tôi cho ông xem.
+ We keep the certificates in this folder. Here is the one for this caliper. | Chúng tôi giữ giấy chứng nhận trong cặp này. Đây là giấy của thước này.
> Good. What do you do if someone drops it on the floor? | Tốt. Nếu ai đó làm rơi nó xuống sàn thì bạn làm gì?
? Nói các bước: ngừng dùng, kiểm tra, ghi lại.
+ We stop using it, put a red tag on it and check it with gauge blocks. | Chúng tôi ngừng dùng, gắn thẻ đỏ và kiểm tra bằng căn mẫu.
+ It goes back to the measuring room. We don't use it until somebody has checked it. | Nó được đưa về phòng đo. Chúng tôi không dùng tới khi có người kiểm tra.
> And the parts that you measured with it before? | Còn các chi tiết đã đo bằng nó trước đó?
? Câu này bạn chưa chắc. Nói thật và hứa tìm câu trả lời.
+ That's a good question. I'm not sure. Let me ask my manager and come back to you today. | Câu hỏi hay. Tôi không chắc. Để tôi hỏi quản lý và trả lời ông trong hôm nay.
+ I don't want to guess. Can I check the procedure first? | Tôi không muốn đoán. Tôi xem quy trình trước được không?
> Of course. I prefer an honest answer to a fast one. | Tất nhiên. Tôi thích câu trả lời thật hơn câu trả lời nhanh.

# service | The CMM needs a repair | Julia, a service center | Máy CMM báo lỗi. Bạn gọi trung tâm dịch vụ để đặt lịch. | work
> Service center, Julia speaking. How can I help you? | Trung tâm dịch vụ, Julia nghe. Tôi giúp gì được cho bạn?
? Nói máy gì và lỗi gì.
+ Hello. Our CMM shows an error and doesn't move. | Xin chào. Máy CMM của chúng tôi báo lỗi và không di chuyển.
+ Hi. I'm calling about our measuring machine. It stops in the middle of a program. | Chào chị. Tôi gọi về máy đo. Nó dừng giữa chương trình.
> I'm sorry to hear that. Is there a number on the screen? | Rất tiếc khi nghe vậy. Trên màn hình có số nào không?
? Đọc mã lỗi. Đọc từng số một.
+ Yes. It says error four zero seven. | Có. Nó ghi lỗi bốn không bảy.
+ Just a second. It's four, zero, seven. | Chờ chút. Bốn, không, bảy.
> Thank you. Have you turned the machine off and on again? | Cảm ơn. Bạn đã tắt máy rồi bật lại chưa?
? Nói bạn đã thử, và kết quả ra sao.
+ Yes, twice. The error comes back after a few minutes. | Rồi, hai lần. Vài phút sau lỗi lại hiện.
+ We tried that, but it didn't help. | Chúng tôi đã thử, nhưng không được.
> Then we should send somebody. Is Wednesday morning OK? | Vậy chúng tôi nên cử người tới. Sáng thứ Tư được không?
? Hỏi có sớm hơn được không, vì có một khách đang chờ.
+ Is there anything earlier? A customer is waiting for the results. | Có lịch nào sớm hơn không? Một khách hàng đang chờ kết quả.
+ Wednesday is a little late for us. Could somebody come tomorrow? | Thứ Tư hơi muộn với chúng tôi. Ngày mai có người tới được không?
> Let me see. Yes, tomorrow at two o'clock is free. | Để tôi xem. Có, ngày mai hai giờ còn trống.
? Đồng ý và cảm ơn.
+ Two o'clock tomorrow is perfect. Thank you very much. | Hai giờ ngày mai thì tuyệt. Cảm ơn chị rất nhiều.
+ Great, we'll take that. Do you need anything from us before the visit? | Tốt quá, chúng tôi nhận lịch đó. Chị cần gì từ chúng tôi trước buổi tới không?
> Just keep the machine on, please. See you tomorrow. | Chỉ cần để máy bật. Hẹn gặp ngày mai.

# visitor | A visitor at the factory | Emma, a visitor | Bạn đón Emma ở cổng, trong lúc chờ sếp. Nói chuyện nhẹ nhàng vài phút. | work
> Hello, I'm Emma. I have a meeting with Mr. Long at ten. | Xin chào, tôi là Emma. Tôi có hẹn với ông Long lúc mười giờ.
? Chào, giới thiệu mình và mời ngồi.
+ Welcome, Emma. I'm Nam, from the quality team. Please have a seat. Mr. Long will be here soon. | Chào mừng chị Emma. Tôi là Nam, nhóm chất lượng. Mời chị ngồi. Ông Long sắp tới.
+ Nice to meet you, Emma. I'm Nam. Mr. Long is on his way. Please sit down. | Rất vui được gặp chị Emma. Tôi là Nam. Ông Long đang tới. Mời chị ngồi.
> Thank you. It's very hot today! | Cảm ơn. Hôm nay nóng quá!
? Đáp lại và mời nước.
+ It is! Would you like some cold water, or a coffee? | Đúng vậy! Chị dùng nước lạnh hay cà phê?
+ Yes, summer is long here. Can I get you something to drink? | Vâng, mùa hè ở đây dài. Tôi lấy gì cho chị uống nhé?
> Water would be lovely, thanks. Have you worked here long? | Cho tôi nước nhé, cảm ơn. Bạn làm ở đây lâu chưa?
? Trả lời, rồi hỏi lại một câu.
+ For about three years. Is this your first time in Vietnam? | Khoảng ba năm. Đây là lần đầu chị tới Việt Nam ạ?
+ Three years. I like it here. How was your trip? | Ba năm. Tôi thích ở đây. Chuyến đi của chị thế nào?
> It's my first time. I arrived last night, and I already love the food. | Lần đầu. Tôi tới tối qua, và đã mê đồ ăn rồi.
? Hỏi tiếp, hoặc gợi ý một món.
+ What did you eat? You should try bun cha, too. | Chị đã ăn gì? Chị nên thử cả bún chả.
+ That's great! There's a good noodle place near the hotel, if you like. | Tuyệt quá! Gần khách sạn có một quán bún phở ngon, nếu chị thích.
> Oh, thank you! I will try it tonight. Is that Mr. Long? | Ồ, cảm ơn! Tối nay tôi sẽ thử. Kia có phải ông Long không?

# clinic | An appointment at a clinic | A receptionist | Bạn đau lưng mấy ngày nay. Gọi phòng khám đặt lịch. | life
> Good morning, City Clinic. | Chào buổi sáng, phòng khám City đây.
? Nói bạn muốn đặt lịch khám.
+ Good morning. I'd like to make an appointment with a doctor, please. | Chào buổi sáng. Tôi muốn đặt lịch gặp bác sĩ.
+ Hello. Can I see a doctor this week? | Xin chào. Tuần này tôi gặp bác sĩ được không?
> Of course. What is the problem? | Tất nhiên. Anh bị sao?
? Nói bị đau ở đâu và từ khi nào.
+ My back hurts. It started three days ago. | Tôi đau lưng. Bắt đầu từ ba ngày trước.
+ I've had pain in my back since Monday. | Tôi bị đau lưng từ thứ Hai.
> I'm sorry to hear that. Have you been here before? | Rất tiếc khi nghe vậy. Anh đã khám ở đây chưa?
? Trả lời: chưa, đây là lần đầu.
+ No, this is my first time. | Chưa, đây là lần đầu.
+ No, I haven't. Do I need to bring anything? | Chưa. Tôi có cần mang gì theo không?
> OK. Please bring your ID. Can you come on Thursday at half past four? | Được. Anh mang theo giấy tờ tùy thân nhé. Thứ Năm lúc bốn rưỡi anh tới được không?
? Bạn làm tới năm giờ. Hỏi giờ muộn hơn.
+ I work until five. Do you have anything after that? | Tôi làm tới năm giờ. Sau đó có giờ nào không?
+ That's a bit early for me. Is half past five possible? | Hơi sớm với tôi. Năm rưỡi được không?
> Yes, five thirty is free. What's your name, please? | Có, năm rưỡi còn trống. Anh tên gì ạ?
? Nói tên và đánh vần.
+ It's Nam. N, A, M. | Tôi tên Nam. N, A, M.
+ My name is Nam Tran. Tran is T, R, A, N. | Tôi tên Nam Trần. Trần là T, R, A, N.
> Thank you. See you on Thursday at five thirty. If it gets worse, please call us sooner. | Cảm ơn anh. Hẹn gặp thứ Năm lúc năm rưỡi. Nếu đau hơn, xin gọi sớm hơn.

# airport | The flight is late | An airline agent | Chuyến bay của bạn trễ ba giờ, và bạn có chuyến nối. Hỏi ở quầy. | life
> Next, please. How can I help you? | Mời người tiếp theo. Tôi giúp gì được cho anh?
? Nói vấn đề: chuyến bay trễ, bạn sợ lỡ chuyến nối.
+ My flight is three hours late, and I'm afraid I'll miss my next one. | Chuyến của tôi trễ ba giờ, và tôi sợ lỡ chuyến kế tiếp.
+ Hi. Because of the delay, I can't catch my second flight. What should I do? | Xin chào. Vì trễ chuyến nên tôi không kịp chuyến thứ hai. Tôi nên làm gì?
> Let me have a look. Where are you flying to? | Để tôi xem. Anh bay đi đâu?
? Trả lời và đưa hộ chiếu.
+ To Frankfurt, through Singapore. Here is my passport. | Đi Frankfurt, qua Singapore. Hộ chiếu của tôi đây.
+ Frankfurt. I change planes in Singapore. | Frankfurt. Tôi đổi máy bay ở Singapore.
> I see. There is another flight to Frankfurt at eleven tonight, or one tomorrow morning at nine. | Tôi hiểu. Có một chuyến khác đi Frankfurt lúc mười một giờ tối nay, hoặc một chuyến chín giờ sáng mai.
? Chọn chuyến tối nay và hỏi có mất thêm tiền không.
+ I'd like the one tonight, please. Do I have to pay anything? | Cho tôi chuyến tối nay. Tôi có phải trả thêm gì không?
+ Tonight is better for me. Is it free of charge? | Tối nay tốt hơn với tôi. Có miễn phí không ạ?
> No, there is no charge. Would you like a window seat or an aisle seat? | Không, không mất phí. Anh muốn ghế cửa sổ hay ghế lối đi?
? Chọn ghế, và hỏi về hành lý ký gửi.
+ An aisle seat, please. And what happens to my suitcase? | Cho tôi ghế lối đi. Còn va li của tôi thì sao?
+ A window seat, please. Will my suitcase be on the same flight? | Cho tôi ghế cửa sổ. Va li của tôi có đi cùng chuyến không?
> Your suitcase will go on the new flight, too. Here is your boarding pass. | Va li của anh cũng sẽ đi chuyến mới. Thẻ lên máy bay của anh đây.
# datum | Which datum did you use? | Ms. Park, a customer | Ms. Park thấy độ vị trí của bạn lớn hơn của họ. Chị hỏi bạn dựng hệ tọa độ thế nào. | work
> Hello, Kai. Your position result for hole five is much bigger than ours. Can we talk about it? | Chào Kai. Kết quả độ vị trí lỗ số năm của bạn lớn hơn của chúng tôi nhiều. Mình nói về chuyện đó được không?
? Đồng ý, và nhờ chị cho biết con số của họ.
+ Of course. What result did you get? | Tất nhiên rồi. Bên chị ra kết quả bao nhiêu?
+ Yes, let's compare. What was your number? | Vâng, mình so thử nhé. Số của chị là bao nhiêu?
> We got zero point zero eight. You got zero point one five. Which datums did you use? | Chúng tôi ra 0,08. Bạn ra 0,15. Bạn dùng chuẩn nào?
? Nói chuẩn A, B, C theo bản vẽ, và bạn đo B bằng mấy điểm.
+ We used A, B and C, as the drawing says. We measured datum B with four points. | Chúng tôi dùng A, B và C như bản vẽ ghi. Chuẩn B chúng tôi đo bốn điểm.
+ A first, then B, then C. For B, we took four points on the long edge. | A trước, rồi B, rồi C. Với B, chúng tôi lấy bốn điểm trên cạnh dài.
> I see. We used only two points on B, near the ends. The edge may not be straight. | Tôi hiểu rồi. Chúng tôi chỉ lấy hai điểm trên B, gần hai đầu. Có thể cạnh đó không thẳng.
? Đề nghị cả hai bên đo lại cùng một cách.
+ Then let's both measure it again with the same points. I'll send you a picture. | Vậy hai bên cùng đo lại với các điểm giống nhau nhé. Tôi sẽ gửi chị một hình.
+ That could be the reason. Shall we agree on the points and measure again? | Có thể đó là lý do. Mình thống nhất các điểm rồi đo lại nhé?
> Good idea. Can you send me the picture today? | Ý hay đấy. Hôm nay bạn gửi hình cho tôi được không?
? Hứa gửi, nói giờ cụ thể.
+ Yes. I'll send it before four o'clock. | Vâng. Tôi sẽ gửi trước bốn giờ.
+ Sure. You will have it this afternoon. | Được ạ. Chiều nay chị sẽ có.
> Thank you, Kai. Talk to you soon. | Cảm ơn Kai. Hẹn nói chuyện sau.
# revision | The wrong drawing | Mark, a customer | Mark nói bản vẽ của bạn đã cũ. Bạn cần biết bản nào mới và cái gì đã đổi. | work
> Hi, Kai. I think you measured the parts with the old drawing. | Chào Kai. Tôi nghĩ bạn đã đo theo bản vẽ cũ.
? Ngạc nhiên lịch sự, nói bạn đang dùng bản C.
+ Oh, really? We are using revision C. | Ồ, thật vậy sao? Chúng tôi đang dùng bản C.
+ I'm sorry to hear that. The drawing we have is revision C. | Tôi rất tiếc. Bản vẽ chúng tôi có là bản C.
> The latest one is revision D. We changed it two weeks ago. | Bản mới nhất là bản D. Chúng tôi đổi cách đây hai tuần.
? Nói bạn chưa nhận được, và hỏi cái gì đã đổi.
+ We didn't receive it. What changed? | Chúng tôi chưa nhận được. Có gì thay đổi vậy?
+ I haven't seen that one. Which dimensions are different? | Tôi chưa thấy bản đó. Những kích thước nào khác?
> Only two dimensions, twelve and fifteen. The tolerance is tighter now. | Chỉ hai kích thước, số 12 và số 15. Giờ dung sai chặt hơn.
? Nhờ gửi bản D, và nói bạn sẽ kiểm tra lại hai kích thước.
+ Please send me revision D. I'll check those two dimensions again. | Anh gửi tôi bản D nhé. Tôi sẽ kiểm tra lại hai kích thước đó.
+ Could you email me the new one? Then we'll compare our results with it. | Anh gửi email bản mới cho tôi được không? Rồi chúng tôi sẽ đối chiếu kết quả.
> I'll send it now. When can you send the new report? | Tôi gửi ngay. Khi nào bạn gửi được báo cáo mới?
? Hẹn ngày mai, và xin báo trước khi bản vẽ đổi lần sau.
+ Tomorrow morning. And please tell us when the drawing changes next time. | Sáng mai. Và lần sau bản vẽ có đổi thì xin báo cho chúng tôi.
+ By noon tomorrow. Next time, could you add me to the email list? | Trước trưa mai. Lần sau anh thêm tôi vào danh sách email được không?
> Fair enough. I'll make sure you get it. Bye, Kai. | Hợp lý. Tôi sẽ lo để bạn nhận được. Chào Kai.
# grr | The gauge study failed | Mr. Weber, an auditor | GR&R ra 32%. Ông Weber hỏi vì sao và bạn sẽ làm gì. | work
> I see a gauge study here with thirty-two percent. Is that good? | Tôi thấy ở đây có một nghiên cứu GR&R 32 phần trăm. Như vậy có tốt không?
? Nói thẳng là chưa đạt: trên 30%.
+ No, it isn't. Over thirty percent is not acceptable. | Dạ không. Trên 30 phần trăm là không chấp nhận được.
+ Not really. We want it under ten percent, and thirty is the limit. | Thật ra là không. Chúng tôi muốn dưới 10 phần trăm, còn 30 là giới hạn.
> So what was the problem? | Vậy vấn đề là gì?
? Nói lý do: ba người giữ chi tiết ba kiểu khác nhau.
+ Three people held the part in three different ways. | Ba người giữ chi tiết theo ba cách khác nhau.
+ The part was not clamped, so every operator got a different number. | Chi tiết không được kẹp, nên mỗi người vận hành ra một số khác.
> And what did you do about it? | Rồi các anh đã làm gì?
? Nói đã làm đồ gá và viết lại hướng dẫn đo.
+ We made a simple fixture and wrote the method again. | Chúng tôi làm một đồ gá đơn giản và viết lại phương pháp đo.
+ Now there is a fixture, and there are pictures in the instructions. | Giờ đã có đồ gá, và trong hướng dẫn có hình.
> Good. Did you repeat the study? | Tốt. Các anh đã làm lại nghiên cứu chưa?
? Nói đang làm, thứ Sáu có kết quả.
+ We are repeating it this week. The result will be ready on Friday. | Tuần này chúng tôi đang làm lại. Thứ Sáu sẽ có kết quả.
+ Not yet. We will finish it by Friday, and I can send it to you. | Chưa ạ. Thứ Sáu chúng tôi sẽ xong, và tôi có thể gửi cho ông.
> Please do. That is all I needed. Thank you. | Nhờ anh gửi nhé. Tôi chỉ cần vậy thôi. Cảm ơn.
# sort | Check every part, please | Laura, a customer | Khách tìm thấy ba chi tiết có bavia và muốn kiểm tra toàn bộ lô hàng. | work
> Kai, we found three parts with flash in the last shipment. It cut a worker's finger. | Kai, chúng tôi tìm thấy ba chi tiết có bavia trong lô hàng vừa rồi. Nó cắt vào ngón tay một công nhân.
? Xin lỗi, hỏi thăm người công nhân.
+ I'm very sorry. Is the worker all right? | Tôi rất xin lỗi. Người công nhân có sao không?
+ I'm so sorry to hear that. I hope the finger is not too bad. | Tôi thật sự rất tiếc. Mong là ngón tay không nặng lắm.
> It's a small cut, thank you. But we need you to check every part before you ship again. | Vết cắt nhỏ thôi, cảm ơn anh. Nhưng chúng tôi cần các anh kiểm tra từng chi tiết trước khi giao tiếp.
? Đồng ý, và hỏi số lô.
+ Of course. We'll check all of them. What is the lot number? | Tất nhiên rồi. Chúng tôi sẽ kiểm tra hết. Số lô là gì vậy chị?
+ Yes, we will. Could you give me the lot number? | Vâng, chúng tôi sẽ làm. Chị cho tôi số lô được không?
> It's on the photo that I sent you. How long will it take? | Nó ở trong tấm ảnh tôi gửi anh. Sẽ mất bao lâu?
? Nói có 2.000 cái, mất hai ngày.
+ There are two thousand parts here, so we need two days. | Ở đây có hai nghìn cái, nên chúng tôi cần hai ngày.
+ About two days. We have two thousand pieces in the warehouse. | Khoảng hai ngày. Trong kho chúng tôi có hai nghìn cái.
> All right. And what about the mold? | Được rồi. Còn khuôn thì sao?
? Nói sẽ sửa khuôn tuần này và gửi mẫu mới.
+ We'll repair the mold this week and send you new samples. | Tuần này chúng tôi sẽ sửa khuôn và gửi chị mẫu mới.
+ The toolmaker will look at it tomorrow. After that, I'll send you new samples. | Mai thợ khuôn sẽ xem. Sau đó tôi gửi chị mẫu mới.
> Thanks for the quick answer, Kai. | Cảm ơn anh đã trả lời nhanh, Kai.
# dayoff | A day off | David, your manager | Bạn cần nghỉ thứ Sáu để đi thi ở trường. Xin sếp bằng tiếng Anh. | work
> Come in, Kai. What's up? | Vào đi Kai. Có chuyện gì vậy?
? Hỏi xem sếp có rảnh một phút, rồi xin nghỉ thứ Sáu.
+ Do you have a minute? I'd like to take Friday off. | Anh rảnh một phút không? Tôi muốn xin nghỉ thứ Sáu.
+ Hi, David. Could I have a day off this Friday? | Chào anh David. Thứ Sáu này tôi xin nghỉ một ngày được không?
> This Friday? Is everything OK? | Thứ Sáu này à? Mọi chuyện ổn chứ?
? Nói ổn, bạn có bài thi ở trường.
+ Yes, everything is fine. I have an exam at school. | Vâng, mọi chuyện ổn. Tôi có bài thi ở trường.
+ Yes, thank you. I study in the evenings, and my exam is on Friday. | Vâng, cảm ơn anh. Tôi học buổi tối, và thứ Sáu tôi thi.
> I see. But the T2 report is due on Friday. | Tôi hiểu. Nhưng báo cáo T2 đến hạn vào thứ Sáu.
? Trấn an: bạn sẽ làm xong trước thứ Năm.
+ Don't worry. I'll finish it by Thursday evening. | Anh yên tâm. Tối thứ Năm tôi sẽ làm xong.
+ I've already done half of it. It will be ready on Thursday. | Tôi làm được một nửa rồi. Thứ Năm sẽ xong.
> And if the customer calls? | Còn nếu khách hàng gọi thì sao?
? Nói ai sẽ thay bạn.
+ Lan knows the project. She can answer for me. | Lan nắm dự án này. Cô ấy trả lời thay tôi được.
+ I'll ask Lan to take my calls. She has all the files. | Tôi sẽ nhờ Lan nghe điện thoại thay. Cô ấy có đủ file.
> Sounds good. Good luck with your exam! | Nghe được đấy. Chúc anh thi tốt!
# quote | A price for a gauge | Sofia, a gauge supplier | Bạn cần mua một chốt đo go/no-go. Hỏi giá và thời gian giao. | work
> Good morning. How can I help you? | Chào buổi sáng. Tôi giúp gì được cho anh?
? Nói bạn cần một chốt đo cho lỗ 6 mm.
+ Good morning. I need a go/no-go gauge for a six-millimeter hole. | Chào chị. Tôi cần một chốt đo go/no-go cho lỗ sáu mi-li-mét.
+ Hello. I'm looking for a pin gauge for a hole of six millimeters. | Chào chị. Tôi đang tìm chốt đo cho lỗ sáu mi-li-mét.
> No problem. What is the tolerance of the hole? | Không vấn đề gì. Dung sai của lỗ là bao nhiêu?
? Nói cộng 0,05, trừ 0.
+ Plus zero point zero five, minus zero. | Cộng 0,05, trừ 0.
+ The hole can be from six to six point zero five. | Lỗ được phép từ 6 đến 6,05.
> Good. We can make that. It's forty-five dollars. | Được. Chúng tôi làm được. Giá là 45 đô.
? Hỏi giá có gồm giấy chứng nhận hiệu chuẩn không.
+ Does the price include a calibration certificate? | Giá đó có gồm giấy chứng nhận hiệu chuẩn không?
+ Is the calibration certificate included? | Có kèm giấy chứng nhận hiệu chuẩn không ạ?
> The certificate is ten dollars more. | Giấy chứng nhận thêm mười đô.
? Đồng ý, và hỏi bao lâu thì giao.
+ That's fine. How long will it take? | Được ạ. Mất bao lâu?
+ OK. When can you deliver it? | Vâng. Khi nào chị giao được?
> About two weeks. I'll send you a quotation today. | Khoảng hai tuần. Hôm nay tôi sẽ gửi anh báo giá.
# newhire | Your first day here? | Nina, a new colleague | Nina mới vào làm, chưa biết gì. Bạn chỉ cho cô ấy. | work
> Excuse me. I'm new here. Is this the measuring room? | Xin lỗi. Tôi mới vào làm. Đây có phải phòng đo không?
? Chào mừng cô ấy và giới thiệu mình.
+ Yes, it is. Welcome! I'm Kai. | Đúng rồi. Chào mừng bạn! Tôi là Kai.
+ That's right. Nice to meet you. I'm Kai, a quality engineer. | Đúng vậy. Rất vui được gặp bạn. Tôi là Kai, kỹ sư chất lượng.
> Nice to meet you, Kai. I'm Nina. Do I need special shoes in here? | Rất vui được gặp anh, Kai. Tôi là Nina. Vào đây có cần giày đặc biệt không?
? Nói không cần, nhưng phải đóng cửa vì nhiệt độ.
+ No, but please keep the door closed. The room must stay at twenty degrees. | Không, nhưng bạn nhớ đóng cửa. Phòng phải giữ ở 20 độ.
+ Not here. But close the door behind you, because of the temperature. | Ở đây thì không. Nhưng nhớ đóng cửa lại, vì nhiệt độ.
> OK. And what is that big machine? | Vâng. Còn cái máy to kia là gì?
? Giải thích CMM bằng một câu dễ.
+ That's a CMM. It touches the part and measures it in three directions. | Đó là máy CMM. Nó chạm vào chi tiết và đo theo ba chiều.
+ It's our measuring machine. A small ball touches the part and finds the size. | Đó là máy đo của chúng tôi. Một viên bi nhỏ chạm vào chi tiết để tìm kích thước.
> Wow. Where can I eat lunch around here? | Ồ. Quanh đây ăn trưa ở đâu được?
? Rủ cô ấy đi ăn cùng.
+ The canteen is downstairs. Come with us at noon! | Căng tin ở tầng dưới. Trưa đi cùng chúng tôi nhé!
+ Do you want to join us? We go at twelve. | Bạn đi cùng chúng tôi không? Chúng tôi đi lúc mười hai giờ.
> I'd love to. Thank you, Kai! | Hay quá. Cảm ơn anh, Kai!
# taxi | In a taxi | a taxi driver | Bạn ở nước ngoài, đi taxi tới nhà máy khách hàng và đang vội. | life
> Hello! Where are you going? | Xin chào! Anh đi đâu?
? Đưa địa chỉ, nói đó là một nhà máy.
+ Hello. To this address, please. It's a factory. | Chào anh. Cho tôi tới địa chỉ này. Đó là một nhà máy.
+ Hi. Can you take me to this factory? Here is the address. | Chào anh. Anh chở tôi tới nhà máy này được không? Địa chỉ đây.
> Sure. It's a bit far. Are you in a hurry? | Được. Hơi xa đấy. Anh có vội không?
? Nói có, bạn có cuộc họp lúc mười giờ.
+ Yes, a little. My meeting is at ten. | Vâng, hơi vội. Tôi họp lúc mười giờ.
+ I have to be there at ten. How long will it take? | Tôi phải tới đó lúc mười giờ. Đi mất bao lâu?
> With this traffic, about forty minutes. | Đường thế này thì khoảng bốn mươi phút.
? Hỏi có đường nào nhanh hơn không.
+ Is there a faster way? | Có đường nào nhanh hơn không?
+ Can we take another road? | Mình đi đường khác được không?
> We can take the highway, but you have to pay four dollars more. | Đi đường cao tốc được, nhưng anh phải trả thêm bốn đô.
? Đồng ý, và hỏi trả bằng thẻ được không.
+ That's fine. Can I pay by card? | Được ạ. Tôi trả bằng thẻ được không?
+ OK, let's do that. Do you take cards? | Vâng, đi vậy đi. Anh có nhận thẻ không?
> Yes, no problem. Put on your seat belt, please. | Được, không vấn đề gì. Anh thắt dây an toàn giúp tôi.
# phonefix | A broken phone | a shop assistant | Màn hình điện thoại của bạn bị vỡ. Vào tiệm sửa hỏi giá. | life
> Hi there. What's the problem? | Chào anh. Có vấn đề gì vậy?
? Nói bạn làm rơi điện thoại và màn hình vỡ.
+ I dropped my phone, and the screen is broken. | Tôi làm rơi điện thoại, và màn hình bị vỡ.
+ The screen broke when my phone fell. | Điện thoại rơi nên màn hình vỡ.
> Let me see. Does it still turn on? | Để tôi xem. Nó còn lên không?
? Nói còn lên, nhưng góc dưới không bấm được.
+ Yes, but I can't use the bottom of the screen. | Có, nhưng phần dưới màn hình không bấm được.
+ It turns on, but the bottom part does not work. | Nó lên, nhưng phần dưới không chạy.
> We can change the screen. It's ninety dollars. | Chúng tôi thay màn hình được. Chín mươi đô.
? Nói hơi đắt, hỏi có loại rẻ hơn không.
+ That's a little expensive. Do you have a cheaper one? | Hơi đắt. Anh có loại rẻ hơn không?
+ Hmm, that's a lot. Is there a cheaper screen? | Ừm, nhiều quá. Có màn hình nào rẻ hơn không?
> There is one for sixty, but the colors are not as good. | Có loại sáu mươi, nhưng màu không đẹp bằng.
? Chọn một loại, và hỏi khi nào lấy được.
+ I'll take the cheaper one. When can I pick it up? | Tôi lấy loại rẻ. Khi nào tôi tới lấy được?
+ I'd rather have the good one. How long does it take? | Tôi thích loại tốt hơn. Mất bao lâu?
> Come back at five. It will be ready. | Năm giờ anh quay lại. Sẽ xong.
# table | A table for eight | a restaurant | Bạn gọi đặt bàn ăn tối với khách nước ngoài. | life
> Good afternoon, Green Garden. How can I help you? | Chào buổi chiều, nhà hàng Green Garden. Tôi giúp gì được cho anh?
? Đặt bàn cho tám người, tối thứ Tư.
+ Hello. I'd like to book a table for eight on Wednesday evening. | Chào chị. Tôi muốn đặt bàn cho tám người vào tối thứ Tư.
+ Hi. Do you have a table for eight people on Wednesday night? | Chào chị. Tối thứ Tư còn bàn cho tám người không?
> Yes, we do. What time would you like to come? | Còn ạ. Anh muốn tới lúc mấy giờ?
? Bảy giờ, và hỏi có phòng yên tĩnh không.
+ At seven. Do you have a quiet room? | Bảy giờ. Chị có phòng yên tĩnh không?
+ Around seven, please. Could we sit somewhere quiet? | Khoảng bảy giờ. Chúng tôi ngồi chỗ yên tĩnh được không?
> There is a small room upstairs. Is there anything that your guests can't eat? | Có một phòng nhỏ trên lầu. Khách của anh có món nào không ăn được không?
? Nói một người không ăn thịt, một người không ăn được đậu phộng.
+ One guest doesn't eat meat, and one can't have peanuts. | Một khách không ăn thịt, và một khách không ăn được đậu phộng.
+ Yes. One person is a vegetarian, and another is allergic to peanuts. | Có. Một người ăn chay, và một người khác dị ứng đậu phộng.
> Thank you for telling me. May I have your name and phone number? | Cảm ơn anh đã cho biết. Cho tôi xin tên và số điện thoại.
? Đọc tên, đánh vần, và nói sẽ gọi nếu có thay đổi.
+ It's Kai, K, A, I. I'll call you if anything changes. | Tên tôi là Kai, K, A, I. Có gì thay đổi tôi sẽ gọi.
+ My name is Kai. I'll send you my number in a message. | Tôi tên Kai. Tôi sẽ nhắn số cho chị.
> Perfect. See you on Wednesday, Kai. | Tuyệt. Hẹn gặp anh thứ Tư, Kai.
`);
