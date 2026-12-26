EI.reading({
  id: 'b1-p3-18', level: 'B1', pass: 3, n: 18,
  title: 'The Bug That Did Not Bite',
  image: { q: 'Year 2000 problem', auto: true },
  topic: 'engineering', era: '1960s–2000', year: 2000, region: 'International',
  predict: { q: 'Thế giới chi khoảng 300 tỷ USD để sửa lỗi “Y2K” trước năm 2000. Ngày 1/1/2000 hầu như không có gì hỏng. Vậy số tiền đó có lãng phí không?', o: ['Nhiều chuyên gia cho rằng không: không có gì hỏng chính vì đã sửa trước', 'Có, các nước không sửa gì cũng không hề có máy nào gặp lỗi, dù nhỏ nhất', 'Không ai biết lỗi đó là gì'] },
  targets: ['count~n', 'trend', 'statistic', 'spending', 'waste', 'economy', 'benefit~v', 'treat', 'solid', 'old-fashioned', 'grateful', 'annoyed', 'admire', 'payment', 'goods', 'move', 'deep~adv', 'repeat', 'except~conj', 'flood', 'key~v', 'arrival', 'academic', 'political', 'neither'],
  text: [
    [
      ["In the 1960s and 1970s, computer memory was very expensive, and programmers tried to save every small piece of it.", "Những năm 1960 và 1970, bộ nhớ máy tính rất đắt, và lập trình viên cố tiết kiệm từng chút một."],
      ["One easy way was to write years with only two digits: 1973 became 73, and 1999 became 99.", "Một cách dễ là viết năm chỉ với hai chữ số: 1973 thành 73, và 1999 thành 99."],
      ["The first two digits, 19, were simply understood.", "Hai chữ số đầu, 19, chỉ đơn giản là được ngầm hiểu."],
      ["In the programming language COBOL, a date was often stored with six digits, two each for the month, the day and the year.", "Trong ngôn ngữ lập trình COBOL, một ngày thường được lưu bằng sáu chữ số, mỗi phần tháng, ngày và năm hai chữ số."],
      ["People {keyed=key~v} in dates like 04/15/53, and the computer {treated=treat} 53 as 1953.", "Người ta nhập những ngày như 04/15/53, và máy tính coi 53 là 1953."],
      ["Over the years, people {keyed=key~v} in millions of such dates.", "Qua nhiều năm, người ta đã nhập hàng triệu ngày như vậy."],
      ["It was a {solid}, practical decision at the time, and it worked perfectly for many years.", "Đó là một quyết định vững chắc, thực tế vào thời đó, và nó hoạt động hoàn hảo trong nhiều năm."]
    ],
    [
      ["There was one problem: the year 2000.", "Chỉ có một vấn đề: năm 2000."],
      ["After 99, a two-digit year goes back to 00, and many programs would {treat} 00 as 1900, not 2000.", "Sau 99, năm hai chữ số quay về 00, và nhiều chương trình sẽ coi 00 là 1900, chứ không phải 2000."],
      ["A program that worked out someone’s age, the extra money paid on a loan or the date of a {payment} could suddenly get a result that was 100 years wrong.", "Một chương trình tính tuổi của ai đó, tiền lãi phải trả cho khoản vay hay ngày thanh toán có thể đột nhiên cho kết quả sai 100 năm."],
      ["A system that checked whether something had expired might decide that it had expired a century ago and stop working.", "Một hệ thống kiểm tra xem thứ gì đó đã hết hạn chưa có thể kết luận rằng nó đã hết hạn từ một thế kỷ trước và ngừng hoạt động."],
      ["A wrong date on a {payment} could mean a bill sent a hundred years late.", "Một ngày sai trên một khoản thanh toán có thể có nghĩa là một hóa đơn bị gửi trễ một trăm năm."],
      ["The problem became known as Y2K, short for “Year 2 Kilo”, or the millennium bug.", "Vấn đề được biết đến với tên Y2K, viết tắt của “Year 2 Kilo” (năm 2000), hay lỗi thiên niên kỷ."],
      ["Some computer scientists, including Robert Bemer, one of the people who helped to create COBOL, had warned about it years before.", "Một số nhà khoa học máy tính, trong đó có Robert Bemer, một trong những người phát triển COBOL, đã cảnh báo về nó từ nhiều năm trước."]
    ],
    [
      ["For a long time, few people listened.", "Trong một thời gian dài, ít ai lắng nghe."],
      ["Programmers believed that their old systems would be replaced long before 2000, so the risk seemed far away.", "Lập trình viên tin rằng hệ thống cũ của họ sẽ được thay thế từ lâu trước năm 2000, nên rủi ro có vẻ xa vời."],
      ["But the systems were not replaced.", "Nhưng các hệ thống đã không bị thay thế."],
      ["Banks, governments and power companies kept building new programs on top of the old ones, and two-digit years were hidden {deep=deep~adv} inside millions of lines of code.", "Ngân hàng, chính phủ và công ty điện tiếp tục xây chương trình mới trên nền chương trình cũ, và năm hai chữ số bị giấu sâu bên trong hàng triệu dòng mã."],
      ["Some were hidden {deep=deep~adv} inside chips in machines, where the bug was part of the hardware itself.", "Một số bị giấu sâu, bên trong các con chip trong máy móc, nơi lỗi là một phần của chính phần cứng."],
      ["By the time the problem was taken seriously in the middle of the 1990s, it was everywhere.", "Đến khi vấn đề được coi trọng vào giữa những năm 1990, nó đã có ở khắp nơi."]
    ],
    [
      ["Then the fear began to grow.", "Rồi nỗi sợ bắt đầu lớn dần."],
      ["Newspapers and television described what might happen at midnight: power cuts, no water, banks losing records, planes falling from the sky.", "Báo chí và truyền hình mô tả điều có thể xảy ra lúc nửa đêm: mất điện, mất nước, ngân hàng mất hồ sơ, máy bay rơi từ trên trời."],
      ["Some people bought food, water and generators.", "Một số người mua thực phẩm, nước và máy phát điện."],
      ["Y2K became a {political} question too.", "Y2K cũng trở thành một vấn đề chính trị."],
      ["In 1998, U.S. President Bill Clinton warned, “This is not one of the summer movies where you can close your eyes during the scary parts.”", "Năm 1998, Tổng thống Mỹ Bill Clinton cảnh báo: “Đây không phải một bộ phim mùa hè mà bạn có thể nhắm mắt ở những đoạn đáng sợ.”"],
      ["{Political} leaders in many countries set up special offices to check that important systems were ready.", "Các nhà lãnh đạo chính trị ở nhiều nước lập văn phòng đặc biệt để kiểm tra các hệ thống quan trọng đã sẵn sàng."]
    ],
    [
      ["The work that followed was huge.", "Khối lượng công việc theo sau là khổng lồ."],
      ["Programmers went through old code line by line, looking for dates.", "Lập trình viên rà từng dòng mã cũ để tìm ngày tháng."],
      ["The best fix was to change two-digit years into four-digit years, but this was not always possible.", "Cách sửa tốt nhất là đổi năm hai chữ số thành năm bốn chữ số, nhưng điều này không phải lúc nào cũng làm được."],
      ["In some systems they used a “window”: 00 to 50 meant the 2000s, and 51 to 99 meant the 1900s.", "Ở một số hệ thống, họ dùng một “cửa sổ”: 00 đến 50 nghĩa là những năm 2000, còn 51 đến 99 nghĩa là những năm 1900."],
      ["Machines with the bug in their chips had to have the hardware replaced.", "Máy có lỗi trong chip phải được thay phần cứng."],
      ["Every changed system then needed testing, and many companies wanted a “Y2K ready” paper before they would accept {goods} or software from a supplier.", "Mỗi hệ thống được sửa sau đó cần được thử nghiệm, và nhiều công ty muốn có giấy chứng nhận “Y2K ready” trước khi chấp nhận hàng hóa hay phần mềm từ nhà cung cấp."],
      ["Old programmers who still knew COBOL were suddenly in demand, and some who had stopped working came back to help.", "Những lập trình viên lớn tuổi vẫn biết COBOL bỗng nhiên được săn đón, và một số người đã nghỉ việc quay lại để giúp."]
    ]
    ,
    [
      ["The {spending} was enormous.", "Khoản chi tiêu là vô cùng lớn."],
      ["Estimates of the total cost of preparing for Y2K were around 300 billion U.S. dollars worldwide, and almost half of that was spent in the United States.", "Ước tính tổng chi phí chuẩn bị cho Y2K vào khoảng 300 tỷ đô la Mỹ trên toàn thế giới, và gần một nửa số đó được chi ở Hoa Kỳ."],
      ["In November 1999, the U.S. Department of Commerce put the cost of fixing the problem in the United States at 100 billion dollars.", "Tháng 11 năm 1999, Bộ Thương mại Hoa Kỳ ước tính chi phí khắc phục vấn đề ở Hoa Kỳ là 100 tỷ đô la."],
      ["Money {flooded=flood} into IT departments, and the number of jobs for programmers grew quickly.", "Tiền đổ vào các phòng công nghệ thông tin, và số việc làm cho lập trình viên tăng nhanh."],
      ["Work {flooded=flood} in for anyone who knew the old programming languages.", "Công việc đổ về cho bất kỳ ai biết các ngôn ngữ lập trình cũ."],
      ["The {statistic} that people remember most is the 300 billion, but the real {count=count~n} is hard to know, because each country and company counted differently.", "Con số thống kê mà người ta nhớ nhất là 300 tỷ, nhưng con số thật khó biết, vì mỗi nước và mỗi công ty tính theo cách khác nhau."],
      ["One later {count=count~n} for the United States alone was 134 billion dollars for preparation, plus 13 billion for fixing small problems after 2000.", "Một con số sau này cho riêng Hoa Kỳ là 134 tỷ đô la cho việc chuẩn bị, cộng thêm 13 tỷ để sửa các vấn đề nhỏ sau năm 2000."]
    ],
    [
      ["Then the {arrival} of the new year came.", "Rồi năm mới đến."],
      ["As midnight passed in each time zone, from the Pacific islands to Asia, Europe and America, people watched the news with worry.", "Khi nửa đêm đi qua từng múi giờ, từ các đảo Thái Bình Dương đến châu Á, châu Âu và châu Mỹ, người ta theo dõi tin tức trong lo lắng."],
      ["Almost nothing happened.", "Hầu như không có gì xảy ra."],
      ["There were a few small problems: wrong dates on some bills from shops, and a few computers showing the year 1900.", "Có vài vấn đề nhỏ: ngày sai trên một số hóa đơn của cửa hàng, và vài máy tính hiện năm 1900."],
      ["There were also stories such as a video shop that asked a customer to pay for being late for a hundred years.", "Cũng có những chuyện như một cửa hàng cho thuê băng video đòi một khách hàng trả tiền vì trả muộn một trăm năm."],
      ["The planes did not fall, the lights stayed on, and the world {economy} kept working.", "Máy bay không rơi, đèn vẫn sáng, và nền kinh tế thế giới vẫn hoạt động."],
      ["Shops sold their {goods}, banks paid their customers, and the {economy} did not notice the change of century.", "Cửa hàng bán hàng hóa, ngân hàng trả tiền cho khách, và nền kinh tế không hề nhận ra sự đổi thế kỷ."],
      ["For the engineers who had worked for years, the {arrival} of 1 January 2000 was a quiet, tired success.", "Với các kỹ sư đã làm việc nhiều năm, việc ngày 1 tháng 1 năm 2000 đến là một thành công lặng lẽ, mệt mỏi."]
    ],
    [
      ["Soon a new question appeared: had it all been a {waste} of money?", "Chẳng bao lâu một câu hỏi mới xuất hiện: tất cả có phải là phí tiền không?"],
      ["Some people were {annoyed} and said that the danger had been made to look bigger than it was, perhaps to make money for programmers and advisers.", "Một số người bực mình và nói rằng mối nguy đã bị làm cho trông lớn hơn thực tế, có lẽ để kiếm tiền cho lập trình viên và người tư vấn."],
      ["They were {annoyed} by the size of the bill.", "Họ bực mình vì độ lớn của hóa đơn."],
      ["They pointed out that South Korea and Russia did little to prepare, and so did some small businesses, but they seemed to have no serious problems.", "Họ chỉ ra rằng Hàn Quốc và Nga làm rất ít để chuẩn bị, một số doanh nghiệp nhỏ cũng vậy, nhưng có vẻ họ không gặp vấn đề nghiêm trọng nào."],
      ["One {academic} paper from Australia also noted that problems had been small even where little work had been done.", "Một bài báo học thuật ở Úc cũng ghi nhận rằng các vấn đề vẫn nhỏ ngay cả ở nơi ít việc được làm."],
      ["{Academic=academic} researchers still discuss the question today.", "Các nhà nghiên cứu học thuật đến nay vẫn bàn về câu hỏi này."],
      ["In their view, much of the {spending} was {waste}.", "Theo họ, phần lớn khoản chi tiêu là lãng phí."]
    ],
    [
      ["Others disagree strongly.", "Những người khác phản đối mạnh mẽ."],
      ["They say that nothing went wrong exactly because so much was fixed, and that countries which did little {benefited=benefit~v} from the fixes made by others, because software fixes were shared worldwide.", "Họ nói rằng không có gì hỏng chính vì đã sửa rất nhiều, và những nước làm ít đã hưởng lợi từ các bản sửa của nước khác, vì các bản sửa phần mềm được chia sẻ khắp thế giới."],
      ["As one article put it, “Those who did not prepare were protected thanks to the efforts of those who did.”", "Như một bài báo viết: “Những người không chuẩn bị đã được bảo vệ nhờ nỗ lực của những người đã chuẩn bị.”"],
      ["John Koskinen, who led the U.S. government’s Y2K work, made a similar point: companies do not spend 100 billion dollars on a problem they think is not serious.", "John Koskinen, người dẫn dắt công việc Y2K của chính phủ Mỹ, cũng nói điều tương tự: các công ty không chi 100 tỷ đô la cho một vấn đề mà họ cho là không nghiêm trọng."],
      ["This is sometimes called the preparedness paradox: when prevention works, it looks unnecessary.", "Điều này đôi khi được gọi là nghịch lý chuẩn bị: khi phòng ngừa thành công, nó trông như không cần thiết."],
      ["Everyone {benefited=benefit~v}, even the people who complained about the cost.", "Ai cũng được hưởng lợi, kể cả những người phàn nàn về chi phí."],
      ["The bug did not care about borders, and {neither} did the fix.", "Lỗi không quan tâm đến biên giới, và bản sửa cũng vậy."]
    ],
    [
      ["Who is right?", "Ai đúng?"],
      ["The honest answer is that we cannot run the year 2000 again without the fixes.", "Câu trả lời trung thực là chúng ta không thể chạy lại năm 2000 mà không có các bản sửa."],
      ["So the people who criticize it cannot completely prove that the money was wasted, and {neither} can the other side prove that disaster was stopped.", "Vì vậy những người phê bình không thể chứng minh hoàn toàn rằng tiền đã bị lãng phí, và phía bên kia cũng không thể chứng minh rằng thảm họa đã được ngăn chặn."],
      ["Some money was probably wasted, especially in the last months, when everyone was afraid.", "Có lẽ một phần tiền đã bị lãng phí, nhất là trong những tháng cuối, khi ai cũng sợ."],
      ["But many engineers who did the work found real errors that would have caused real damage, and they {admire} the quiet work of the people who fixed them.", "Nhưng nhiều kỹ sư làm công việc đó đã tìm ra những lỗi thật có thể gây thiệt hại thật, và họ ngưỡng mộ công việc thầm lặng của những người đã sửa chúng."],
      ["It is easy to {admire} a hero who stops a fire, but harder to notice the person who checked the wires so that the fire never started.", "Dễ ngưỡng mộ một anh hùng dập tắt đám cháy, nhưng khó nhận ra người đã kiểm tra dây điện để đám cháy không bao giờ xảy ra."],
      ["Perhaps the world should be more {grateful} to those people.", "Có lẽ thế giới nên biết ơn những người đó nhiều hơn."],
      ["Most of them never received a thank-you, but many users are {grateful} today without knowing it.", "Phần lớn họ chưa bao giờ nhận được lời cảm ơn, nhưng nhiều người dùng ngày nay biết ơn họ mà không hề hay biết."]
    ],
    [
      ["The Y2K story is not completely finished, {except=except~conj} that the next dates are less famous.", "Câu chuyện Y2K chưa hoàn toàn kết thúc, chỉ có điều những mốc tiếp theo ít nổi tiếng hơn."],
      ["Systems that use the “window” fix will read 51 as 1951, so some of them may have trouble around 2050.", "Các hệ thống dùng cách sửa “cửa sổ” sẽ đọc 51 là 1951, nên một số có thể gặp rắc rối quanh năm 2050."],
      ["They should be safe for many years, {except=except~conj} that nobody knows how long some old programs will stay in use.", "Chúng sẽ an toàn trong nhiều năm, chỉ có điều không ai biết một số chương trình cũ sẽ còn được dùng bao lâu."],
      ["Another problem is expected in 2038, when some older computers that count time in seconds from 1 January 1970 will run out of numbers.", "Một vấn đề khác được dự đoán vào năm 2038, khi một số máy tính cũ đếm thời gian bằng giây từ ngày 1 tháng 1 năm 1970 sẽ hết số."],
      ["One project manager even wrote that he found a brand-new system, written in 1999, that still used two-digit years.", "Một quản lý dự án thậm chí viết rằng ông đã gặp một hệ thống hoàn toàn mới, viết năm 1999, mà vẫn dùng năm hai chữ số."],
      ["The {old-fashioned} habit had survived into the new systems.", "Thói quen lỗi thời đã tồn tại sang cả hệ thống mới."],
      ["Every saving that looks smart today can become tomorrow’s {old-fashioned} problem.", "Mọi sự tiết kiệm trông thông minh hôm nay đều có thể thành vấn đề lỗi thời của ngày mai."]
    ],
    [
      ["For a quality engineer, Y2K is the clearest example of prevention.", "Với một kỹ sư chất lượng, Y2K là ví dụ rõ nhất về phòng ngừa."],
      ["The same {trend} appears in many industries: good prevention is quiet.", "Cùng một xu hướng xuất hiện ở nhiều ngành: phòng ngừa tốt thì lặng lẽ."],
      ["When a design review, an FMEA or a careful FAI finds a problem before mass production, nobody sees the defect, and the work may look unnecessary.", "Khi một buổi xét duyệt thiết kế, một FMEA hay một FAI cẩn thận tìm ra vấn đề trước khi sản xuất hàng loạt, không ai thấy lỗi, và công việc đó có thể trông như không cần thiết."],
      ["A manager may look at the cost and ask why so much time was spent on a part that never failed.", "Một quản lý có thể nhìn chi phí và hỏi tại sao tốn nhiều thời gian như vậy cho một chi tiết chưa bao giờ hỏng."],
      ["The answer is that it never failed because the problem was found early.", "Câu trả lời là nó chưa bao giờ hỏng vì vấn đề đã được tìm ra sớm."],
      ["Keep a clear record of what you found and fixed, so that the value of prevention can be seen.", "Hãy giữ hồ sơ rõ ràng về những gì bạn tìm thấy và sửa, để giá trị của phòng ngừa có thể được nhìn thấy."],
      ["A single {statistic}, such as the number of issues found before T1, is often a strong {move}.", "Một con số thống kê duy nhất, như số vấn đề tìm được trước T1, thường là một nước đi mạnh."],
      ["Watch the {trend} over many projects, not one. A downward {trend} in customer complaints is the real result of good prevention.", "Hãy theo dõi xu hướng qua nhiều dự án, không chỉ một. Một xu hướng giảm về khiếu nại của khách hàng mới là kết quả thật của phòng ngừa tốt."]
    ],
    [
      ["There is also a lesson about shortcuts.", "Còn có một bài học về lối tắt."],
      ["The two-digit year was a smart {move} in the 1960s, but nobody wrote down clearly when it would stop being safe.", "Năm hai chữ số là một nước đi khôn ngoan vào những năm 1960, nhưng không ai ghi rõ khi nào nó sẽ hết an toàn."],
      ["In a factory, a temporary fix may be a thin piece of metal in a mold or a special setting on a machine.", "Trong nhà máy, một cách sửa tạm thời có thể là một miếng kim loại mỏng chêm trong khuôn hay một thông số cài đặt đặc biệt trên máy."],
      ["It can stay for years after everyone has forgotten why it is there.", "Nó có thể tồn tại nhiều năm sau khi mọi người đã quên vì sao nó ở đó."],
      ["Write down every shortcut and how long it is safe, so that the next person does not {repeat} the story of Y2K.", "Hãy ghi lại mọi lối tắt và nó an toàn trong bao lâu, để người tiếp theo không lặp lại câu chuyện Y2K."],
      ["A {repeat} of that story would be expensive, and this time the bill might arrive with real damage.", "Một lần lặp lại câu chuyện đó sẽ rất tốn kém, và lần này hóa đơn có thể đến kèm thiệt hại thật."],
      ["Good engineering is often hard to see, and it should get {solid} respect.", "Kỹ thuật tốt thường khó thấy, và nó đáng được tôn trọng một cách vững vàng."]
    ]
  ],
  gloss: { advisers: 'người tư vấn', criticize: 'phê bình', industries: 'ngành', 'two-digit': 'hai chữ số', 'four-digit': 'bốn chữ số', clerks: 'nhân viên văn phòng', requests: 'yêu cầu', 'thank-you': 'lời cảm ơn', memory: 'bộ nhớ', programmers: 'lập trình viên', digits: 'chữ số', programming: 'lập trình', stored: 'được lưu', calculated: 'tính', interest: 'tiền lãi', loan: 'khoản vay', expired: 'hết hạn', century: 'thế kỷ', millennium: 'thiên niên kỷ', bug: 'lỗi (phần mềm)', developed: 'phát triển', replaced: 'được thay thế', insurance: 'bảo hiểm', hidden: 'bị giấu', code: 'mã', chips: 'chip', hardware: 'phần cứng', seriously: 'nghiêm túc', midnight: 'nửa đêm', supplies: 'nguồn cung cấp', records: 'hồ sơ', generators: 'máy phát điện', president: 'tổng thống', scary: 'đáng sợ', window: 'cửa sổ', certificate: 'giấy chứng nhận', software: 'phần mềm', supplier: 'nhà cung cấp', demand: 'nhu cầu', retirement: 'sự nghỉ hưu', enormous: 'vô cùng lớn', estimates: 'ước tính', commerce: 'thương mại', departments: 'phòng ban', preparation: 'sự chuẩn bị', zone: 'vùng (time zone = múi giờ)', nervously: 'một cách lo lắng', receipts: 'hóa đơn', fees: 'phí', exaggerated: 'bị thổi phồng', consultants: 'chuyên gia tư vấn', precisely: 'chính xác', patches: 'bản vá', efforts: 'nỗ lực', preparedness: 'sự sẵn sàng', paradox: 'nghịch lý', prevention: 'sự phòng ngừa', unnecessary: 'không cần thiết', borders: 'biên giới', prove: 'chứng minh', wasted: 'bị lãng phí', damage: 'thiệt hại', hero: 'anh hùng', wires: 'dây điện', habit: 'thói quen', survived: 'tồn tại', review: 'buổi xét duyệt', defect: 'lỗi, khuyết tật', production: 'sản xuất', issues: 'vấn đề', complaints: 'khiếu nại', downward: 'đi xuống', shortcuts: 'lối tắt', shortcut: 'lối tắt', temporary: 'tạm thời', shim: 'miếng chêm', mold: 'khuôn', invisible: 'vô hình', deserves: 'xứng đáng', respect: 'sự tôn trọng', bill: 'hóa đơn', limits: 'giới hạn', engineering: 'kỹ thuật', engineers: 'kỹ sư' },
  grammar: [['passive-tenses', 'By the time the problem was taken seriously in the middle of the 1990s'], ['past-perfect', 'had warned about it years before'], ['third-conditional', 'real errors that would have caused real damage'], ['comparatives', 'harder to notice the person who checked the wires'], ['relative-non-defining', 'John Koskinen, who led the U.S. government’s Y2K work'], ['linking', 'Some money was probably wasted, especially in the last months']],
  practiceNote: 'Bài Pass 3 cấp B1: không có từ mới, ôn 25 từ B1 lấy ngẫu nhiên trong cả cấp. Câu hiểu bài hỏi vì sao lập trình viên dùng năm hai chữ số, lỗi xảy ra thế nào, cách sửa (bốn chữ số, “cửa sổ”, thay phần cứng), chi phí, điều xảy ra ngày 1/1/2000, hai quan điểm (lãng phí hay phòng ngừa thành công), và bài học về phòng ngừa và lối tắt; câu từ vựng hỏi treat, benefit, neither.',
  practice: [
    { t: 'mc', k: 'c:why', q: 'Why did programmers write years with only two digits?', o: [['Computer memory was very expensive.', 'Đúng: đoạn 1.'], ['They did not know about the year 2000.', 'Chưa đúng ở đây: một số người đã cảnh báo; lý do chính là tiết kiệm bộ nhớ.'], ['It was a law.', 'Sai: bài không nói vậy.']], a: 0, why: 'Tiết kiệm bộ nhớ.', ref: 'computer memory was very expensive' },
    { t: 'mc', k: 'c:problem', q: 'What would many programs do after 99?', o: [['Treat 00 as 1900, not 2000', 'Đúng: đoạn 2.'], ['Stop the clock at 99', 'Sai: bài không nói vậy.'], ['Jump to 2100', 'Sai: bài không nói vậy.']], a: 0, why: 'Kết quả sai 100 năm.', ref: 'many programs would treat 00 as 1900' },
    { t: 'mc', k: 'c:hidden', q: 'Why was the problem so hard to fix by the 1990s?', o: [['Two-digit years were hidden deep inside millions of lines of code and even in chips.', 'Đúng: đoạn 3.'], ['Nobody could read COBOL any more, because all of the programmers who had learned it were already dead.', 'Sai: vẫn có lập trình viên biết COBOL.'], ['Computers had no dates.', 'Sai ngược.']], a: 0, why: 'Hệ thống cũ không bị thay thế.', ref: 'two-digit years were hidden deep inside millions of lines of code' },
    { t: 'mc', k: 'c:window', q: 'What was the “window” fix?', o: [['00 to 50 meant the 2000s, and 51 to 99 meant the 1900s.', 'Đúng: đoạn 5.'], ['Opening a window in the room to cool the old computers at night', 'Sai: hiểu theo nghĩa đen.'], ['Changing all years to 2000', 'Sai: bài không nói vậy.']], a: 0, why: 'Khi không đổi được sang bốn chữ số.', ref: '00 to 50 meant the 2000s' },
    { t: 'mc', k: 'c:cost', q: 'About how much was spent worldwide to prepare for Y2K?', o: [['About 300 billion dollars', 'Đúng: gần một nửa ở Mỹ.'], ['About 300 million dollars', 'Sai: triệu thay vì tỷ.'], ['Nothing', 'Sai ngược.']], a: 0, why: 'Con số thường được nhớ nhất.', ref: 'around 300 billion U.S. dollars worldwide' },
    { t: 'mc', k: 'c:day', q: 'What happened on 1 January 2000?', o: [['Almost nothing; there were only a few small problems.', 'Đúng: đoạn 7.'], ['Many planes fell from the sky, and most banks were closed.', 'Sai: đó là nỗi sợ trước đó.'], ['All banks lost their records.', 'Sai: bài không nói vậy.']], a: 0, why: 'Thành công lặng lẽ.', ref: 'Almost nothing happened' },
    { t: 'mc', k: 'c:critics', q: 'What did critics point out?', o: [['South Korea and Russia did little to prepare but seemed to have no serious problems.', 'Đúng: đoạn 8.'], ['The bug never existed in any computer, and the engineers had known this since the beginning of 1995.', 'Sai: bài không nói vậy.'], ['Programmers worked for free.', 'Sai: bài không nói vậy.']], a: 0, why: 'Quan điểm cho rằng đã lãng phí.', ref: 'South Korea and Russia did little to prepare' },
    { t: 'mc', k: 'c:paradox', q: 'What is the “preparedness paradox”?', o: [['When prevention works, it looks unnecessary.', 'Đúng: đoạn 9.'], ['People who prepare always lose money.', 'Sai: bài không nói vậy.'], ['Nobody can prepare for anything.', 'Sai: bài không nói vậy.']], a: 0, why: 'Phòng ngừa thành công thì không ai thấy.', ref: 'when prevention works, it looks unnecessary' },
    { t: 'mc', k: 'c:tf', q: 'True or false? “The text says that neither side can completely prove its case.”', o: [['True', 'Đúng: không thể chạy lại năm 2000 mà không có bản sửa.'], ['False', 'Sai: câu này đúng với bài. Không thể chạy lại năm 2000 mà không có bản sửa.']], a: 0, why: 'Đoạn 10.', ref: 'and neither can the other side prove that disaster was stopped' },
    { t: 'order', k: 'c:sequence', a: 'Almost nothing happened.', why: 'Almost nothing = hầu như không có gì.', ref: 'Almost nothing happened' },
    { t: 'dict', k: 'c:listen', a: 'For a long time, few people listened.', why: 'few = ít (mang nghĩa gần như không).' }
  ],
  extra: [
    { t: 'mc', k: 'w:treat', q: 'Many programs would ______ 00 as 1900.', o: [['treat', 'Đúng: treat A as B = coi A là B.'], ['trade', 'Sai nghĩa: buôn bán.'], ['treatment', 'Sai từ loại: danh từ.']], a: 0, why: 'treat … as …', ref: 'treat 00 as 1900' },
    { t: 'mc', k: 'w:benefit', q: 'Countries which did little ______ from the fixes made by others.', o: [['benefited', 'Đúng: benefit from = hưởng lợi từ.'], ['beneficial', 'Sai từ loại: tính từ.'], ['benefits', 'Chưa đúng ở đây: cần thì quá khứ.']], a: 0, why: 'benefit from + danh từ.', ref: 'benefited from the fixes made by others' },
    { t: 'mc', k: 'w:neither', q: 'The bug did not care about borders, and ______ did the fix.', o: [['neither', 'Đúng: phủ định + and neither did … = … cũng không.'], ['either', 'Sai: either đứng cuối câu (… did not either).'], ['so', 'Sai: so did dùng cho câu khẳng định.']], a: 0, why: 'neither + trợ động từ + chủ ngữ.', ref: 'and neither did the fix' },
    { t: 'gap', k: 'w:spending', q: 'The ______ was enormous. (the money that is spent)', a: ['spending'], why: 'spending (n) = khoản chi tiêu.', ref: 'The spending was enormous' },
    { t: 'match', k: 'w:set-b1-p3-18', q: 'Match the words with their meanings.', pairs: [['grateful', 'feeling thankful'], ['trend', 'a general direction of change'], ['arrival', 'the moment when something comes'], ['old-fashioned', 'not modern']], why: 'grateful = biết ơn; trend = xu hướng; arrival = sự đến; old-fashioned = lỗi thời.' },
    { t: 'mc', k: 'g:passive-tenses', q: 'By the time the problem ______ seriously, it was everywhere.', o: [['was taken', 'Đúng: bị động quá khứ.'], ['took', 'Sai: vấn đề không tự “lấy”.'], ['was take', 'Sai dạng: thiếu V3.']], a: 0, why: 'was + V3.', ref: 'the problem was taken seriously' },
    { t: 'error', k: 'g:third-conditional', q: 'They found real errors that would have cause real damage.', wrong: 'cause', fix: 'caused', why: 'would have + V3.' }
  ],
  write: { vi: 'Viết 3–5 câu: kể một lần bạn tìm ra vấn đề trước T1 hoặc trước sản xuất hàng loạt. Nếu không tìm ra, điều gì có thể đã xảy ra?', use: ['trend', 'statistic', 'waste', 'benefit'], model: 'Before T1, our FAI review found a wrong datum on the drawing. If we had not found it, the CMM program would have measured the wrong positions. Some people said the review was a waste of time. Now we keep a statistic of issues found early, and the trend shows how much the customer benefits.' },
  fact: { card: 'Từ những năm 1960, lập trình viên viết năm bằng hai chữ số để tiết kiệm bộ nhớ đắt tiền; năm 2000 (“00”) có thể bị hiểu là 1900. Thế giới chi khoảng 300 tỷ USD để sửa (đổi sang bốn chữ số, dùng “cửa sổ” 00–50 = 2000s, thay phần cứng). Ngày 1/1/2000 hầu như không có gì hỏng. Người phê bình cho là lãng phí; người khác nói đó là “nghịch lý chuẩn bị”: phòng ngừa thành công thì trông như không cần.', bonus: '“Those who did not prepare were protected thanks to the efforts of those who did.”', bonusSrc: 'The Conversation — If you think the millennium bug was a hoax, here comes a history lesson' },
  sources: [
    { t: 'The Conversation — If you think the millennium bug was a hoax, here comes a history lesson', u: 'https://theconversation.com/if-you-think-the-millennium-bug-was-a-hoax-here-comes-a-history-lesson-129042' },
    { t: 'Britannica — Y2K bug', u: 'https://www.britannica.com/technology/Y2K-bug' },
    { t: 'TIME — Looking back at the Y2K bug', u: 'https://time.com/5752129/y2k-bug-history/' },
    { t: 'Computerworld — Y2K: The good, the bad and the crazy', u: 'https://www.computerworld.com/article/1557998/y2k-the-good-the-bad-and-the-crazy.html' },
    { t: 'EBSCO Research Starters — Y2K “Crisis”', u: 'https://ebsco.com/research-starters/computer-science/y2k-crisis' },
    { t: 'PMI — Reflection on Y2K', u: 'https://www.pmi.org/learning/library/reflection-y2k-time-crunch-3157' },
    { t: 'AgEcon — working paper on Y2K in Australia', u: 'https://ageconsearch.umn.edu/record/151503/files/WPP04_1.pdf' }
  ],
  note: 'Pass 3 cấp B1 (không có từ mới): 25 từ B1 lấy ngẫu nhiên trong nhóm từ B1 mới gặp ở 1–2 bài. The Conversation (đã mở): năm hai chữ số, “99” thành “100” và bị đọc là 1900; lãi có thể tính sai; phần mềm giám sát có thể tưởng đã hết hạn và ngừng; câu của Clinton năm 1998; ngày đó chỉ có vấn đề nhỏ; viết lại phần mềm, giấy chứng nhận “Y2K ready”; bốn chữ số là cách tốt nhất, nếu không thì dùng ngưỡng 00–50 = 2000s, 51–99 = 1900s; hệ thống nhúng có lỗi phần cứng phải thay phần cứng; chi phí khoảng 300 tỷ USD; vài tỷ nữa cho sự cố sau năm 2000; quan điểm cho rằng bị thổi phồng để có tiền cho lập trình viên; Hàn Quốc, Nga và một số doanh nghiệp nhỏ làm ít mà có vẻ không bị hại; bản vá được phát hành khắp thế giới; câu “Those who did not prepare were protected thanks to the efforts of those who did”; vấn đề năm 2050 với ngưỡng 50 và năm 2038 với hệ Unix. Britannica (kết quả tìm kiếm): khoảng 300 tỷ USD, gần một nửa ở Mỹ; ít sự cố lớn (bản tóm tắt khác của Britannica ghi tới 200 tỷ). EBSCO: COBOL dùng sáu chữ số cho ngày (“04/15/53”); Robert Bemer, một người phát triển COBOL, đã cảnh báo. TIME: John Koskinen, câu về 100 tỷ USD; chuyện phí trả muộn cả thế kỷ ở cửa hàng cho thuê video. Computerworld: Bộ Thương mại Mỹ tháng 11/1999 ước tính 100 tỷ USD; IDC 2006: 134 tỷ USD chuẩn bị ở Mỹ cộng 13 tỷ sửa sự cố 2000–2001; toàn cầu 308 tỷ. PMI: một hệ thống mới viết năm 1999 vẫn dùng năm hai chữ số. Bài AgEcon (Úc): sự cố không đáng kể ngay cả nơi ít sửa; lập trình viên tưởng hệ thống sẽ bị bỏ trước năm 2000; vấn đề được coi trọng từ giữa những năm 1990. The Register: hóa đơn xăng ghi sai ngày. Kiến thức phổ thông (chưa mở nguồn riêng): bộ nhớ đắt những năm 1960–1970; người dân mua thực phẩm và máy phát điện; lập trình viên COBOL lớn tuổi được săn đón; nhiều nước lập văn phòng Y2K; nửa đêm đi qua các múi giờ từ Thái Bình Dương. Ví dụ nhà máy và bài học là nhận xét của bài viết.',
  verified: '2026-11-30'
});
