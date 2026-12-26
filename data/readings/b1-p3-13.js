EI.reading({
  id: 'b1-p3-13', level: 'B1', pass: 3, n: 13,
  title: 'Malfunction 54',
  image: { q: 'linear accelerator radiation therapy machine', auto: true },
  topic: 'engineering', era: '1985–1987', year: 1986, region: 'USA / Canada',
  predict: { q: 'Từ 1985 đến 1987, máy xạ trị Therac-25 đã chiếu liều quá cao cho ít nhất sáu bệnh nhân. Lỗi phần mềm chỉ xảy ra khi nào?', o: ['Khi người vận hành sửa dữ liệu nhập rất nhanh', 'Khi máy chạy liên tục quá tám giờ trong một ngày', 'Khi bệnh nhân cử động'] },
  targets: ['tight', 'sharp', 'length', 'heavily', 'suitable', 'attach', 'pour', 'push~n', 'rise~n', 'frightened', 'horrible', 'horror', 'setting', 'mild', 'layer', 'block', 'stick', 'place', 'throughout', 'apart', 'complaint', 'keen', 'injure', 'note', 'point'],
  text: [
    [
      ["Radiation therapy is one of the main ways to treat {cancer}.", "Xạ trị là một trong những cách chính để chữa ung thư."],
      ["A machine called a linear accelerator sends a beam of electrons or X-rays into the body, and the beam destroys the cancer cells.", "Một cỗ máy gọi là máy gia tốc tuyến tính bắn một chùm electron hoặc tia X vào cơ thể, và chùm tia phá hủy tế bào ung thư."],
      ["The dose must be exactly right: too little does not help, and too much can burn and kill healthy tissue.", "Liều phải đúng tuyệt đối: quá ít thì không giúp gì, còn quá nhiều có thể làm bỏng và giết chết mô lành."],
      ["Control over the beam must be very {tight}.", "Việc kiểm soát chùm tia phải rất chặt."],
      ["In the early 1980s, the company Atomic Energy of Canada Limited (AECL) produced a new machine of this kind, the Therac-25.", "Đầu những năm 1980, công ty Atomic Energy of Canada Limited (AECL) sản xuất một máy mới loại này, Therac-25."],
      ["It could work in two modes, electrons or X-rays, so one machine was {suitable} for many different kinds of treatment.", "Nó có thể hoạt động ở hai chế độ, electron hoặc tia X, nên một máy phù hợp với nhiều kiểu điều trị khác nhau."],
      ["Eleven of these machines were {placed=place} in hospitals in the United States and Canada.", "Mười một chiếc máy như vậy được đặt ở các bệnh viện tại Hoa Kỳ và Canada."],
      ["Hospitals found it {suitable} for cancers both deep in the body and near the skin.", "Các bệnh viện thấy nó phù hợp cho cả ung thư nằm sâu trong cơ thể lẫn gần da."]
    ],
    [
      ["The Therac-25 had an important difference from the older machines in the same family, the Therac-6 and the Therac-20.", "Therac-25 có một khác biệt quan trọng so với các máy đời cũ cùng dòng, Therac-6 và Therac-20."],
      ["In the older machines, safety did not depend only on the computer.", "Ở các máy cũ, an toàn không chỉ phụ thuộc vào máy tính."],
      ["They had hardware interlocks, physical switches and circuits that could stop the beam if something was in the wrong position.", "Chúng có khóa liên động phần cứng, những công tắc và mạch điện vật lý có thể dừng chùm tia nếu có gì đó sai vị trí."],
      ["This was a solid second {layer} of protection under the software.", "Đây là một lớp bảo vệ thứ hai vững chắc bên dưới phần mềm."],
      ["The Therac-25 relied {heavily} on software instead.", "Thay vào đó, Therac-25 dựa nặng nề vào phần mềm."],
      ["Many of the old hardware interlocks were removed, and the computer became the main {layer} of safety.", "Nhiều khóa liên động phần cứng cũ bị bỏ đi, và máy tính trở thành lớp an toàn chính."],
      ["Because the company believed in the computer so {heavily}, it saw no need for extra switches.", "Vì công ty tin máy tính quá nhiều, họ không thấy cần thêm công tắc nào."],
      ["Some of the software was even taken from the Therac-20, where it had worked with the old hardware {block} behind it.", "Một phần phần mềm thậm chí được lấy từ Therac-20, nơi nó đã chạy với lớp chặn phần cứng cũ phía sau."]
    ],
    [
      ["Between June 1985 and January 1987, the Therac-25 gave massive overdoses to at least six patients.", "Từ tháng 6 năm 1985 đến tháng 1 năm 1987, Therac-25 đã chiếu liều cực lớn cho ít nhất sáu bệnh nhân."],
      ["The accidents happened in Georgia, in Ontario, in Washington State and in Texas, some of them months {apart}.", "Các tai nạn xảy ra ở Georgia, Ontario, bang Washington và Texas, có vụ cách nhau nhiều tháng."],
      ["Several patients died, and others were seriously {injured=injure}.", "Vài bệnh nhân đã chết, và những người khác bị thương nặng."],
      ["The machine was meant to heal people, but it {injured=injure} them instead.", "Cỗ máy được làm ra để chữa bệnh cho người ta, nhưng thay vào đó nó lại làm họ bị thương."],
      ["They have been called the worst series of {radiation} accidents in the history of medical accelerators.", "Chúng được gọi là chuỗi tai nạn phóng xạ tồi tệ nhất trong lịch sử máy gia tốc y tế."],
      ["Because the accidents were so far {apart}, nobody saw the pattern at first.", "Vì các tai nạn cách xa nhau như vậy, lúc đầu không ai thấy được quy luật."],
      ["Each hospital thought that its case was strange and alone.", "Mỗi bệnh viện nghĩ trường hợp của mình là lạ và duy nhất."]
    ],
    [
      ["When a hospital in Washington State reported that a patient’s skin showed a strange reaction after treatment, AECL answered that an overdose was impossible.", "Khi một bệnh viện ở bang Washington báo rằng da một bệnh nhân có phản ứng lạ sau điều trị, AECL trả lời rằng quá liều là không thể."],
      ["The company said that the machine could not hurt a patient, and it {pointed=point} to other possible causes.", "Công ty nói rằng máy không thể làm hại bệnh nhân, và họ chỉ ra những nguyên nhân có thể khác."],
      ["After an overdose in Hamilton, Ontario, in 1985, AECL had made some changes to the hardware and software, and it believed the problem was solved.", "Sau một vụ quá liều ở Hamilton, Ontario, năm 1985, AECL đã thay đổi một số phần cứng và phần mềm, và họ tin vấn đề đã được giải quyết."],
      ["But it had not found the real cause, so the accidents continued.", "Nhưng họ đã không tìm ra nguyên nhân thật, nên các tai nạn tiếp diễn."],
      ["Every {complaint} from a hospital was treated as a single event, not as a sign of a deeper problem.", "Mỗi lời phàn nàn từ một bệnh viện bị xem là một sự kiện đơn lẻ, không phải dấu hiệu của một vấn đề sâu hơn."]
    ],
    [
      ["The most detailed story comes from the East Texas Cancer Center in Tyler, Texas.", "Câu chuyện chi tiết nhất đến từ Trung tâm Ung thư Đông Texas ở Tyler, Texas."],
      ["On 21 March 1986, a man came in for his ninth treatment, a beam of electrons on his upper back.", "Ngày 21 tháng 3 năm 1986, một người đàn ông đến điều trị lần thứ chín, chiếu chùm electron vào phần lưng trên."],
      ["The operator, who was experienced and fast, typed the {settings=setting} for the treatment.", "Người vận hành, vốn có kinh nghiệm và nhanh tay, gõ các thông số cài đặt cho lần điều trị."],
      ["The operator made a small mistake and typed “x” for X-rays instead of “e” for electrons.", "Người vận hành mắc một lỗi nhỏ và gõ “x” cho tia X thay vì “e” cho electron."],
      ["The operator quickly moved the cursor up, changed the letter to “e”, and started the beam with the {push=push~n} of a key.", "Người vận hành nhanh chóng di con trỏ lên, đổi chữ thành “e”, và bắt đầu chiếu bằng một cái nhấn phím."],
      ["The screen now showed the correct {setting}, so everything looked normal.", "Màn hình lúc này hiển thị đúng thông số cài đặt, nên mọi thứ trông bình thường."]
    ],
    [
      ["The machine stopped, and the screen showed a short message: “Malfunction 54”.", "Máy dừng, và màn hình hiện một thông báo ngắn: “Malfunction 54”."],
      ["The message was only a few characters in {length}, and it did not explain what had happened.", "Thông báo chỉ dài vài ký tự, và không giải thích điều gì đã xảy ra."],
      ["A message of that {length} could not tell anyone that a patient was in danger.", "Một thông báo dài chừng ấy không thể cho ai biết rằng một bệnh nhân đang gặp nguy hiểm."],
      ["The screen also suggested that the patient had received only a very small dose, so the operator pressed “P” to proceed, as operators often did.", "Màn hình còn gợi ý rằng bệnh nhân chỉ nhận một liều rất nhỏ, nên người vận hành nhấn “P” để tiếp tục, như các nhân viên vẫn thường làm."],
      ["Error messages were common on this machine, and most of them seemed {mild}.", "Thông báo lỗi rất thường gặp trên máy này, và phần lớn có vẻ nhẹ."],
      ["One teacher of the case {notes=note} that a machine could show such pauses many times in a day’s work, so operators stopped worrying about them.", "Một người giảng dạy về vụ này lưu ý rằng máy có thể hiện những lần tạm dừng như vậy nhiều lần trong một ngày làm việc, nên người vận hành thôi lo về chúng."],
      ["The machine stopped again with the same message.", "Máy lại dừng với cùng thông báo."],
      ["Another {push=push~n} of the same key, and the same thing happened.", "Lại một lần nhấn cùng phím, và cùng điều đó xảy ra."]
    ],
    [
      ["Inside the treatment room, the patient was in terrible pain.", "Bên trong phòng điều trị, bệnh nhân đang đau khủng khiếp."],
      ["He later said that it felt as if someone had {poured=pour} hot coffee on his back.", "Sau này ông nói cảm giác như có ai đó đổ cà phê nóng lên lưng mình."],
      ["He felt a {sharp} hit, heat and a buzzing sound, and he was {frightened} and tried to get up.", "Ông cảm thấy một cú đánh mạnh, hơi nóng và một tiếng vo vo, và ông sợ hãi và cố ngồi dậy."],
      ["He was not the first patient to feel such pain {poured=pour} into the body by this machine, and he would not be the last.", "Ông không phải bệnh nhân đầu tiên cảm thấy cơn đau như vậy bị dội vào cơ thể bởi cỗ máy này, và cũng không phải người cuối cùng."],
      ["But the operator could not see or hear him: the video monitor was unplugged that day, and the sound monitor was broken.", "Nhưng người vận hành không thể thấy hay nghe ông: màn hình video hôm đó bị rút điện, còn thiết bị nghe thì hỏng."],
      ["Later estimates said that he had received a dose of about 16,500 to 25,000 rads to a small area in less than a second, many times more than a normal treatment.", "Các ước tính sau đó nói ông đã nhận một liều khoảng 16.500 đến 25.000 rad vào một vùng nhỏ trong chưa đầy một giây, gấp nhiều lần một lần điều trị bình thường."],
      ["He died five months later.", "Ông mất năm tháng sau đó."]
    ],
    [
      ["On 11 April 1986, the {horror} happened again in the same room, with the same operator.", "Ngày 11 tháng 4 năm 1986, nỗi kinh hoàng lại xảy ra trong cùng căn phòng, với cùng người vận hành."],
      ["This time the patient was being treated for skin cancer on his face.", "Lần này bệnh nhân đang được điều trị ung thư da trên mặt."],
      ["Again the operator corrected “x” to “e” with the up-arrow key, and again the machine stopped with Malfunction 54.", "Một lần nữa người vận hành sửa “x” thành “e” bằng phím mũi tên lên, và một lần nữa máy dừng với Malfunction 54."],
      ["This time the sound monitor worked, and the operator heard the patient shouting.", "Lần này thiết bị nghe hoạt động, và người vận hành nghe thấy bệnh nhân la hét."],
      ["He described a bright light and a {horrible} burning sound.", "Ông mô tả một luồng sáng chói và một âm thanh cháy xèo xèo khủng khiếp."],
      ["He died on 1 May 1986 from an injury to the brain caused by the very high dose.", "Ông mất ngày 1 tháng 5 năm 1986 vì tổn thương não do liều rất cao."],
      ["It was a {horrible} way to learn that the problem was real.", "Đó là một cách khủng khiếp để biết rằng vấn đề là có thật."]
    ]
    ,
    [
      ["The hospital physicist, Fritz Hager, was {keen} to find the cause, and he did not accept that it was impossible.", "Nhà vật lý của bệnh viện, Fritz Hager, rất quyết tâm tìm ra nguyên nhân, và ông không chấp nhận rằng điều đó là không thể."],
      ["He worked with the operator to repeat exactly what had been done, at the same speed.", "Ông làm việc với người vận hành để lặp lại chính xác những gì đã được làm, với cùng tốc độ."],
      ["When the data was entered and corrected very quickly, Malfunction 54 appeared.", "Khi dữ liệu được nhập và sửa rất nhanh, Malfunction 54 xuất hiện."],
      ["When it was typed slowly, it did not.", "Khi gõ chậm, nó không xuất hiện."],
      ["The software had a race condition: if an operator edited the {settings=setting} too fast, the screen showed the new values, but the machine was still set up partly for the old ones.", "Phần mềm có một điều kiện tranh chấp: nếu người vận hành sửa thông số quá nhanh, màn hình hiện giá trị mới, nhưng máy vẫn còn được cài một phần theo giá trị cũ."],
      ["AECL’s engineers had tested the machine many times, but they had not tested it with a fast, experienced user who was {keen} to save time.", "Các kỹ sư của AECL đã thử máy rất nhiều lần, nhưng họ chưa thử nó với một người dùng nhanh tay, có kinh nghiệm, muốn tiết kiệm thời gian."],
      ["Later, investigators {noted=note} that the screen and the machine did not agree.", "Sau này, các điều tra viên ghi nhận rằng màn hình và máy không khớp nhau."]
    ],
    [
      ["The news spread, and reports of the earlier accidents finally came together.", "Tin tức lan ra, và các báo cáo về những tai nạn trước đó cuối cùng được ghép lại với nhau."],
      ["In February 1987, after another overdose in Washington State, the U.S. Food and Drug Administration declared the Therac-25 defective, and AECL told hospitals to stop using it until changes were made.", "Tháng 2 năm 1987, sau một vụ quá liều khác ở bang Washington, Cục Quản lý Thực phẩm và Dược phẩm Hoa Kỳ tuyên bố Therac-25 bị lỗi, và AECL bảo các bệnh viện ngừng dùng máy cho đến khi có thay đổi."],
      ["The fixes included new hardware interlocks, the solid protection that the older machines had always had.", "Các sửa đổi bao gồm khóa liên động phần cứng mới, lớp bảo vệ vững chắc mà các máy cũ luôn có."],
      ["A hardware {block} like this stops the beam even when the software is wrong.", "Một lớp chặn phần cứng như vậy dừng chùm tia ngay cả khi phần mềm sai."],
      ["In 1993, the computer scientists Nancy Leveson and Clark Turner published a long investigation of the accidents, and it is still used in engineering classes {throughout} the world.", "Năm 1993, các nhà khoa học máy tính Nancy Leveson và Clark Turner công bố một cuộc điều tra dài về các tai nạn, và nó vẫn được dùng trong các lớp kỹ thuật trên khắp thế giới."],
      ["Their main message is that “focusing on particular software bugs is not the way to make a safe system.”", "Thông điệp chính của họ là “tập trung vào từng lỗi phần mềm cụ thể không phải là cách tạo ra một hệ thống an toàn.”"],
      ["They {point} to many causes, not one.", "Họ chỉ ra nhiều nguyên nhân, không phải một."]
    ],
    [
      ["{Throughout} the story, the same few mistakes appear again and again.", "Xuyên suốt câu chuyện, cùng vài sai lầm xuất hiện hết lần này đến lần khác."],
      ["Safety was {placed=place} in one {layer} only, the software.", "An toàn chỉ được đặt vào một lớp duy nhất, phần mềm."],
      ["Error messages did not say what was wrong, so users learned to ignore them.", "Thông báo lỗi không nói điều gì sai, nên người dùng học cách làm ngơ chúng."],
      ["The company believed its machine was safe and treated each {complaint} as the user’s problem.", "Công ty tin máy của mình an toàn và xem mỗi lời phàn nàn là vấn đề của người dùng."],
      ["And the tests did not copy real use: the real operators were faster than the testers.", "Và các phép thử không mô phỏng cách dùng thật: người vận hành thật nhanh hơn người thử."]
    ],
    [
      ["In a factory, these lessons are easy to {attach} to daily work.", "Trong nhà máy, những bài học này dễ gắn vào công việc hằng ngày."],
      ["A device that makes mistakes impossible, such as a pin or a sensor {attached=attach} to a fixture, is like a hardware interlock.", "Một thiết bị chống sai lỗi (poka-yoke), như một chốt hay cảm biến gắn vào đồ gá, giống như khóa liên động phần cứng."],
      ["It does not depend on a person or a screen to stop a mistake.", "Nó không phụ thuộc vào con người hay màn hình để chặn một lỗi."],
      ["Error messages on machines and in reports should be clear enough for a new person to understand.", "Thông báo lỗi trên máy và trong báo cáo nên đủ rõ để một người mới hiểu được."],
      ["When the same small alarm appears many times a day, it is not {mild}; it is a warning that the process is not under control.", "Khi cùng một cảnh báo nhỏ xuất hiện nhiều lần một ngày, nó không hề nhẹ; nó là lời cảnh báo rằng quy trình không được kiểm soát."],
      ["A sudden {rise=rise~n} in alarms, or in customer {complaints=complaint}, should be studied as one pattern, not as single events.", "Một sự gia tăng đột ngột về cảnh báo, hay về phàn nàn của khách hàng, nên được nghiên cứu như một quy luật, không phải những sự kiện đơn lẻ."],
      ["Even a small {rise=rise~n} can be the first sign of a big problem.", "Ngay cả một mức tăng nhỏ cũng có thể là dấu hiệu đầu tiên của một vấn đề lớn."]
    ],
    [
      ["Finally, test the way people really work.", "Cuối cùng, hãy thử theo cách con người thật sự làm việc."],
      ["If operators on the line are fast, test with fast operators; if the schedule is {tight}, test under a {tight} schedule.", "Nếu người đứng máy nhanh, hãy thử với người nhanh; nếu lịch trình gấp, hãy thử dưới lịch trình gấp."],
      ["If a customer is {frightened} or angry about a defect, do not answer “impossible” before you have checked.", "Nếu khách hàng lo sợ hay tức giận về một lỗi, đừng trả lời “không thể” trước khi bạn kiểm tra."],
      ["The Therac-25 story is a {sharp} reminder that a machine can show a correct screen while it is doing something completely different.", "Câu chuyện Therac-25 là một lời nhắc nhở sâu sắc rằng một cỗ máy có thể hiển thị màn hình đúng trong khi nó đang làm điều hoàn toàn khác."],
      ["Good engineers {stick} to one simple rule: believe in the system only after you have checked it in real conditions.", "Kỹ sư giỏi bám theo một quy tắc đơn giản: chỉ tin hệ thống sau khi đã kiểm tra nó trong điều kiện thật."],
      ["It is a rule worth remembering, because the {horror} of Tyler began with a single quick change that looked perfectly safe on the screen.", "Đó là quy tắc đáng nhớ, vì nỗi kinh hoàng ở Tyler bắt đầu từ một lần sửa nhanh trông hoàn toàn an toàn trên màn hình."],
      ["Let that lesson {stick} with you.", "Hãy để bài học đó in sâu trong bạn."]
    ]
  ],
  gloss: { investigators: 'điều tra viên', ninth: 'thứ chín', 'up-arrow': 'mũi tên lên', shallow: 'nông', heal: 'chữa lành', device: 'thiết bị', radiation: 'bức xạ, phóng xạ', therapy: 'liệu pháp', cancer: 'ung thư', linear: 'tuyến tính', accelerator: 'máy gia tốc', accelerators: 'máy gia tốc', beam: 'chùm tia', electrons: 'electron', destroys: 'phá hủy', cells: 'tế bào', dose: 'liều', tissue: 'mô', atomic: 'nguyên tử', modes: 'chế độ', treatment: 'sự điều trị', hardware: 'phần cứng', interlocks: 'khóa liên động', interlock: 'khóa liên động', physical: 'vật lý', switches: 'công tắc', circuits: 'mạch điện', protection: 'sự bảo vệ', software: 'phần mềm', relied: 'dựa vào', removed: 'bị bỏ đi', massive: 'cực lớn', overdoses: 'quá liều', overdose: 'quá liều', patients: 'bệnh nhân', patient: 'bệnh nhân', medical: 'y tế', pattern: 'quy luật, mô hình', reaction: 'phản ứng', operator: 'người vận hành', operators: 'người vận hành', experienced: 'có kinh nghiệm', cursor: 'con trỏ', malfunction: 'sự cố', characters: 'ký tự', proceed: 'tiếp tục', pauses: 'lần tạm dừng', buzzing: 'vo vo', monitor: 'màn hình, thiết bị theo dõi', unplugged: 'bị rút điện', estimates: 'ước tính', rads: 'rad (đơn vị liều)', injury: 'tổn thương', physicist: 'nhà vật lý', race: 'cuộc đua (race condition = điều kiện tranh chấp)', edited: 'sửa', engineers: 'kỹ sư', administration: 'cơ quan quản lý', declared: 'tuyên bố', defective: 'bị lỗi', fixes: 'bản sửa', investigation: 'cuộc điều tra', focusing: 'tập trung', particular: 'cụ thể', bugs: 'lỗi (phần mềm)', ignore: 'làm ngơ', testers: 'người thử nghiệm', sensor: 'cảm biến', fixture: 'đồ gá', alarm: 'cảnh báo', alarms: 'cảnh báo', defect: 'lỗi, khuyết tật', reminder: 'lời nhắc', schedule: 'lịch trình', spread: 'lan ra', solid: 'vững chắc', pin: 'chốt' },
  grammar: [['past-perfect', 'it had worked with the old hardware block behind it'], ['reported-speech', 'He later said that it felt as if someone had poured hot coffee on his back'], ['passive-tenses', 'Eleven of these machines were placed in hospitals'], ['too-enough', 'Error messages on machines and in reports should be clear enough for a new person to understand'], ['relative-non-defining', 'The operator, who was experienced and fast, typed the settings'], ['first-conditional', 'If operators on the line are fast, test with fast operators']],
  practiceNote: 'Bài Pass 3 cấp B1: không có từ mới, ôn 25 từ B1 lấy ngẫu nhiên trong cả cấp. Câu hiểu bài hỏi khác biệt giữa Therac-25 và máy cũ (bỏ khóa liên động phần cứng), thông báo “Malfunction 54”, vì sao người vận hành không thấy bệnh nhân, cách Fritz Hager tái hiện lỗi, và bài học về lớp bảo vệ, thông báo lỗi và thử nghiệm theo cách dùng thật; câu từ vựng hỏi heavily, keen, throughout.',
  practice: [
    { t: 'mc', k: 'c:difference', q: 'What was the big difference between the Therac-25 and the older machines?', o: [['It relied heavily on software, and many hardware interlocks were removed.', 'Đúng: đoạn 2.'], ['It used no computer at all, so the operator had to set everything by hand.', 'Sai ngược.'], ['It could only make X-rays.', 'Sai: nó có hai chế độ.']], a: 0, why: 'Một lớp an toàn thay vì hai.', ref: 'The Therac-25 relied heavily on software instead' },
    { t: 'mc', k: 'c:pattern', q: 'Why did nobody see the pattern at first?', o: [['The accidents happened far apart, and each hospital thought its case was alone.', 'Đúng: đoạn 3.'], ['There were no accidents.', 'Sai: ít nhất sáu vụ quá liều.'], ['All of the accidents happened on the same day in the same hospital, so people thought it was a power problem.', 'Sai ngược.']], a: 0, why: 'Từng sự kiện bị xem là đơn lẻ.', ref: 'Because the accidents were so far apart, nobody saw the pattern at first' },
    { t: 'mc', k: 'c:aecl', q: 'What did AECL first say about an overdose?', o: [['That it was impossible', 'Đúng: đoạn 4.'], ['That it was the software', 'Sai: lúc đầu họ không nhận ra.'], ['That it would stop all machines', 'Sai: việc dừng máy chỉ đến năm 1987.']], a: 0, why: 'Phủ nhận trước khi kiểm tra.', ref: 'AECL answered that an overdose was impossible' },
    { t: 'mc', k: 'c:mistake', q: 'What small mistake did the operator in Tyler make?', o: [['The operator typed “x” instead of “e” and quickly corrected it.', 'Đúng: đoạn 5.'], ['The operator forgot to switch on the machine before the treatment.', 'Sai: bài không nói vậy.'], ['The operator chose the wrong patient.', 'Sai: bài không nói vậy.']], a: 0, why: 'Sửa nhanh làm lộ lỗi phần mềm.', ref: 'typed “x” for X-rays instead of “e” for electrons' },
    { t: 'mc', k: 'c:message', q: 'Why was “Malfunction 54” a bad error message?', o: [['It was very short and did not explain what had happened.', 'Đúng: đoạn 6.'], ['It was too long to read, so operators only looked at the first two lines.', 'Sai ngược.'], ['It appeared in French.', 'Sai: bài không nói vậy.']], a: 0, why: 'Thông báo khó hiểu → người dùng bỏ qua.', ref: 'it did not explain what had happened' },
    { t: 'mc', k: 'c:monitor', q: 'Why could the operator not see or hear the first patient?', o: [['The video monitor was unplugged and the sound monitor was broken.', 'Đúng: đoạn 7.'], ['The operator was in another building and had no telephone there.', 'Sai: bài không nói vậy.'], ['The patient did not speak English.', 'Sai: bài không nói vậy.']], a: 0, why: 'Thêm một lớp an toàn bị mất.', ref: 'the video monitor was unplugged that day' },
    { t: 'mc', k: 'c:hager', q: 'How did Fritz Hager find the cause?', o: [['He repeated the operator’s actions at the same fast speed.', 'Đúng: gõ nhanh thì lỗi xuất hiện, gõ chậm thì không.'], ['He opened the computer and read all the code.', 'Sai: bài không nói vậy.'], ['AECL told him the answer.', 'Sai ngược: AECL nói là không thể.']], a: 0, why: 'Tái hiện điều kiện dùng thật.', ref: 'When the data was entered and corrected very quickly, Malfunction 54 appeared' },
    { t: 'mc', k: 'c:tf', q: 'True or false? “AECL had tested the machine with fast, experienced users.”', o: [['True', 'Sai: “they had not tested it with a fast, experienced user”.'], ['False', 'Đúng: phép thử không giống cách dùng thật.']], a: 1, why: 'Đoạn 9.', ref: 'they had not tested it with a fast, experienced user' },
    { t: 'mc', k: 'c:lesson', q: 'What is the factory version of a hardware interlock?', o: [['A device that makes mistakes impossible, such as a pin or a sensor on a fixture', 'Đúng: đoạn 12.'], ['A longer error message that explains every step of the work to the operator in two languages', 'Chưa đúng ở đây: đó là bài học khác.'], ['A faster operator', 'Sai: bài không nói vậy.']], a: 0, why: 'Chặn lỗi không phụ thuộc vào người hay màn hình.', ref: 'A device that makes mistakes impossible, such as a pin or a sensor' },
    { t: 'order', k: 'c:sequence', a: 'When it was typed slowly, it did not.', why: 'it did not = nó không (xuất hiện).', ref: 'When it was typed slowly, it did not' },
    { t: 'dict', k: 'c:listen', a: 'Finally, test the way people really work.', why: 'the way people work = cách con người làm việc.' }
  ],
  extra: [
    { t: 'mc', k: 'w:heavily', q: 'The Therac-25 relied ______ on software.', o: [['heavily', 'Đúng: rely heavily on = dựa nặng vào.'], ['heavy', 'Sai từ loại: tính từ.'], ['hardly', 'Sai nghĩa: hầu như không.']], a: 0, why: 'Trạng từ bổ nghĩa cho động từ relied.', ref: 'relied heavily on software' },
    { t: 'mc', k: 'w:keen', q: 'The physicist was ______ to find the cause.', o: [['keen', 'Đúng: be keen to + V = rất muốn, hăng hái.'], ['kind', 'Sai nghĩa: tử tế.'], ['keep', 'Sai từ loại: động từ.']], a: 0, why: 'keen to + V.', ref: 'was keen to find the cause' },
    { t: 'mc', k: 'w:throughout', q: 'The report is used in engineering classes ______ the world.', o: [['throughout', 'Đúng: throughout = khắp.'], ['through', 'Chưa đúng ở đây: through = xuyên qua.'], ['though', 'Sai nghĩa: mặc dù.']], a: 0, why: 'throughout the world = khắp thế giới.', ref: 'throughout the world' },
    { t: 'gap', k: 'w:complaint', q: 'Every ______ from a hospital was treated as a single event. (a statement that something is wrong)', a: ['complaint'], why: 'complaint = lời phàn nàn, khiếu nại.', ref: 'Every complaint from a hospital' },
    { t: 'match', k: 'w:set-b1-p3-13', q: 'Match the words with their meanings.', pairs: [['layer', 'one level of something that covers or protects'], ['suitable', 'right for a purpose'], ['attach', 'to fix one thing to another'], ['apart', 'separated by a distance or time']], why: 'layer = lớp; suitable = phù hợp; attach = gắn; apart = cách nhau.' },
    { t: 'mc', k: 'g:too-enough', q: 'Error messages should be clear ______ for a new person to understand.', o: [['enough', 'Đúng: tính từ + enough + for sb + to V.'], ['too', 'Sai nghĩa: too = quá (mang nghĩa không được).'], ['so', 'Sai: so không đi với for … to.']], a: 0, why: 'enough đứng sau tính từ.', ref: 'clear enough for a new person to understand' },
    { t: 'error', k: 'g:passive-tenses', q: 'Eleven of these machines were place in hospitals.', wrong: 'place', fix: 'placed', why: 'Bị động: were + V3.' }
  ],
  write: { vi: 'Viết 3–5 câu: một lỗi hoặc cảnh báo nào trên máy hay phần mềm ở chỗ làm của bạn khó hiểu hoặc hay bị bỏ qua? Nên sửa thế nào?', use: ['setting', 'mild', 'attach', 'layer'], model: 'Our injection machine shows “Alarm 12” when a setting is out of range. Operators think it is mild and press reset. I would like a clear message attached to the alarm, like “Cushion too low, check the screw”. A sensor could also add a second layer of protection.' },
  fact: { card: 'Từ 6/1985 đến 1/1987, máy xạ trị Therac-25 của AECL chiếu liều cực lớn cho ít nhất sáu bệnh nhân. Máy dựa nặng vào phần mềm và bỏ nhiều khóa liên động phần cứng của đời trước. Ở Tyler (Texas), khi người vận hành sửa “x” thành “e” rất nhanh, máy hiện “Malfunction 54” nhưng đã chiếu sai; nhà vật lý Fritz Hager tái hiện được lỗi bằng cách gõ nhanh. Năm 1987, FDA tuyên bố máy bị lỗi.', bonus: 'The first Tyler patient said it felt as if someone had poured hot coffee on his back.', bonusSrc: 'Leveson & Turner, An Investigation of the Therac-25 Accidents (IEEE Computer, 1993)' },
  sources: [
    { t: 'Leveson & Turner — An Investigation of the Therac-25 Accidents, Part II (MIT copy)', u: 'https://web.mit.edu/6.033/2004/wwwdocs/papers/Therac_2.html' },
    { t: 'Leveson & Turner — Part I (MIT copy)', u: 'https://web.mit.edu/6.033/2004/wwwdocs/papers/Therac_1.html' },
    { t: 'Leveson & Turner — Part IV (MIT copy)', u: 'https://web.mit.edu/6.033/2004/wwwdocs/papers/Therac_4.html' },
    { t: 'J. Jacky — Safety-Critical Computing: Hazards, Practices, Standards, and Regulation', u: 'https://staff.washington.edu/jon/pubs/safety-critical.html' },
    { t: 'D. Feitelson — slides on the Therac-25 (HUJI)', u: 'https://cs.huji.ac.il/w~feit/sem/se11/therac.pdf' }
  ],
  note: 'Pass 3 cấp B1 (không có từ mới): 25 từ B1 lấy ngẫu nhiên trong nhóm từ B1 mới gặp ở 1–2 bài. Leveson & Turner (1993, bản MIT, phần II đã mở): Tyler, Trung tâm Ung thư Đông Texas, 21/3/1986, bệnh nhân nam lần điều trị thứ chín, chùm electron 22 MeV vào lưng trên; người vận hành gõ “x” thay vì “e”, sửa bằng phím con trỏ lên rồi bắt đầu chiếu; máy dừng với “Malfunction 54”, hiển thị 6 đơn vị so với 202 yêu cầu; nhấn “P” để tiếp tục, máy lại dừng; bệnh nhân nói như có ai đổ cà phê nóng lên lưng, có cú đập, hơi nóng và tiếng vo vo; màn hình video bị rút điện, thiết bị nghe hỏng; liều ước tính 16.500–25.000 rad trong chưa đến một giây; mất năm tháng sau. 11/4/1986: ung thư da mặt, cùng kiểu sửa, Malfunction 54, liên lạc âm thanh hoạt động, bệnh nhân kêu, mô tả tia sáng và tiếng xèo; mất 1/5/1986 do tổn thương não liều cao. Fritz Hager tái hiện lỗi bằng cách sửa nhanh. AECL ban đầu nói không thể quá liều; Hamilton: sửa phần cứng và phần mềm tháng 9/1985; Yakima: thư AECL tháng 2/1986 nói quá liều là không thể; Therac-20 có mạch bảo vệ phần cứng độc lập; câu trích “focusing on particular software bugs is not the way to make a safe system”. Phần I (kết quả tìm kiếm): sáu tai nạn quá liều từ 6/1985 đến 1/1987; “worst series of radiation accidents in the 35-year history of medical accelerators”; Therac-6, Therac-20, máy hai chế độ; một số đoạn mã Therac-20 được dùng lại. Phần IV (kết quả tìm kiếm): FDA tháng 2/1987 khuyến nghị dừng tất cả Therac-25; 10/2/1987 thông báo máy bị lỗi theo luật Mỹ; AECL gửi thư 20/2/1987. Tóm tắt UVA: Therac-25 dựa nặng vào phần mềm hơn. Jacky: các tai nạn ở Canada, Georgia, Washington; thêm một vụ ở Washington tháng 1/1987. Slide Feitelson: 11 máy được lắp ở Mỹ và Canada; lỗi tạm dừng có thể đến 40 lần một ngày, người vận hành trở nên chai lì với lỗi (bài viết chỉ nói “nhiều lần”). Kiến thức phổ thông (chưa mở nguồn riêng): cách xạ trị hoạt động; liều quá ít hay quá nhiều; FDA là cơ quan quản lý thực phẩm và dược phẩm; poka-yoke. Bài không nêu tên bệnh nhân vì lý do tôn trọng. Ví dụ nhà máy và bài học là nhận xét của bài viết.',
  verified: '2026-11-30'
});
