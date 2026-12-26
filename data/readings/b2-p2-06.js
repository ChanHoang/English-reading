EI.reading({
  id: 'b2-p2-06', level: 'B2', pass: 2, n: 6,
  title: 'The Supermarket in the Machine Shop',
  image: { q: 'kanban', auto: true },
  topic: 'work', era: '1938–1988', year: 1953, region: 'Japan',
  predict: { q: 'Câu chuyện phổ biến kể rằng Taiichi Ohno bước vào một siêu thị Mỹ và nghĩ ra kanban ngay tại chỗ. Theo các ghi chép, chuyện đó có đúng không?', o: ['Không hẳn — hệ thống bắt đầu trước khi ông sang Mỹ năm 1956', 'Đúng hoàn toàn — ông viết điều đó trong nhật ký chuyến đi', 'Kanban do một siêu thị Mỹ phát minh'] },
  targets: ['shortage', 'demand', 'consumption', 'grocery', 'obey', 'legend', 'operator', 'rush', 'trap', 'schedule~v', 'track~v', 'excessive', 'maximum', 'limited', 'proceed', 'instantly', 'overnight', 'stock', 'delivery', 'basket'],
  text: [
    [
      ["Walk into almost any modern factory and you will see small cards moving between work areas: on boxes of parts, on boards, or on screens.", "Bước vào gần như bất kỳ nhà máy hiện đại nào, bạn sẽ thấy những tấm thẻ nhỏ di chuyển giữa các khu vực làm việc: trên thùng chi tiết, trên bảng, hay trên màn hình."],
      ["They are called kanban, a Japanese word that, according to the history site Rework, means roughly a visible board that tells you what is here.", "Chúng được gọi là kanban, một từ tiếng Nhật mà theo trang lịch sử Rework có nghĩa đại khái là tấm bảng nhìn thấy được cho bạn biết ở đây có gì."],
      ["In the Edo period, shops hung painted kanban signs outside their doors.", "Thời Edo, các cửa hàng treo biển kanban sơn vẽ bên ngoài cửa."],
      ["In a factory, the card does a similar job: it tells workers what is needed and how much.", "Trong nhà máy, tấm thẻ làm việc tương tự: nó cho công nhân biết cần gì và bao nhiêu."],
      ["Behind this simple card is a story that is often told, and often told wrongly.", "Đằng sau tấm thẻ đơn giản này là một câu chuyện thường được kể, và thường bị kể sai."]
    ],
    [
      ["The popular {legend} goes like this.", "Truyền thuyết phổ biến kể như sau."],
      ["Taiichi Ohno, an engineer at Toyota, visited an American supermarket, watched how the shelves were refilled, and invented kanban on the spot.", "Taiichi Ohno, một kỹ sư ở Toyota, đến thăm một siêu thị Mỹ, quan sát cách các kệ hàng được bổ sung, và nghĩ ra kanban ngay tại chỗ."],
      ["It is a good story, but the record is more careful.", "Đó là một câu chuyện hay, nhưng ghi chép thì cẩn trọng hơn."],
      ["Rework points out that Toyota’s own history and other researchers give a slower and more interesting version.", "Rework chỉ ra rằng lịch sử của chính Toyota và các nhà nghiên cứu khác đưa ra một phiên bản chậm hơn và thú vị hơn."],
      ["Even Eiji Toyoda, a former head of Toyota, called the {grocery} store {legend} quite flawed if you check a few historical facts.", "Ngay cả Eiji Toyoda, một cựu lãnh đạo của Toyota, cũng gọi truyền thuyết về cửa hàng tạp hóa là khá sai lệch nếu kiểm tra vài sự kiện lịch sử."]
    ],
    [
      ["To understand the idea, think about how a supermarket works.", "Để hiểu ý tưởng, hãy nghĩ về cách một siêu thị vận hành."],
      ["A customer takes what she needs from the shelf and puts it in her {basket}.", "Một khách hàng lấy thứ mình cần từ kệ và bỏ vào giỏ."],
      ["The store does not try to guess exactly what each customer will buy next week.", "Cửa hàng không cố đoán chính xác mỗi khách hàng sẽ mua gì tuần sau."],
      ["Instead, it watches what disappears from the shelves and refills only those places.", "Thay vào đó, nó theo dõi thứ gì biến mất khỏi kệ và chỉ bổ sung những chỗ đó."],
      ["{Consumption=consumption}, not a forecast, decides what is brought in.", "Lượng tiêu thụ, chứ không phải dự báo, quyết định thứ gì được mang vào."],
      ["Every item in every {basket} is, in a sense, a small order for the next {delivery}.", "Mỗi món trong mỗi chiếc giỏ, theo một nghĩa nào đó, là một đơn đặt hàng nhỏ cho lần giao hàng tiếp theo."],
      ["Wikipedia’s article on the Toyota Production System says that Ohno, reading descriptions of American supermarkets, saw this as a model for what he wanted to do in the factory.", "Bài viết của Wikipedia về Hệ thống Sản xuất Toyota cho biết Ohno, khi đọc các mô tả về siêu thị Mỹ, đã xem đây là mô hình cho điều ông muốn làm trong nhà máy."]
    ],
    [
      ["Factories at the time worked the other way.", "Các nhà máy thời đó làm theo cách ngược lại."],
      ["Managers would {schedule=schedule~v} production from a central plan, and each department made parts in large batches and pushed them to the next step.", "Nhà quản lý lên lịch sản xuất từ một kế hoạch trung tâm, và mỗi bộ phận làm chi tiết theo những lô lớn rồi đẩy sang bước tiếp theo."],
      ["If the plan was wrong, the result was {excessive} {stock} of some parts and a {shortage} of others.", "Nếu kế hoạch sai, kết quả là tồn kho quá mức ở một số chi tiết và thiếu hụt ở các chi tiết khác."],
      ["The old method made {excessive} piles normal, so nobody noticed them anymore.", "Cách làm cũ khiến những đống hàng quá mức trở thành bình thường, nên không ai để ý đến chúng nữa."],
      ["Piles of parts waited between machines, taking space and money, while the assembly line stopped because of a {shortage} of one small part.", "Những đống chi tiết nằm chờ giữa các máy, chiếm chỗ và tiền, trong khi dây chuyền lắp ráp dừng lại vì thiếu một chi tiết nhỏ."],
      ["It was hard to {schedule=schedule~v} hundreds of parts correctly in advance.", "Rất khó lên lịch đúng cho hàng trăm chi tiết từ trước."],
      ["Ohno’s answer was to reverse the direction: the later process should take, or pull, what it needs from the earlier one, and the earlier one should make only what was taken.", "Câu trả lời của Ohno là đảo ngược hướng: công đoạn sau nên lấy, hay kéo, thứ nó cần từ công đoạn trước, và công đoạn trước chỉ làm những gì đã bị lấy đi."]
    ],
    [
      ["The change did not happen {overnight}.", "Sự thay đổi không diễn ra chỉ sau một đêm."],
      ["According to Rework, the Toyota researcher Art Smalley dates a key moment to 1951 or 1952, when a Toyota colleague came back from the United States with several photographs of a supermarket.", "Theo Rework, nhà nghiên cứu về Toyota Art Smalley xác định một thời điểm quan trọng vào năm 1951 hoặc 1952, khi một đồng nghiệp ở Toyota trở về từ Mỹ với vài bức ảnh chụp một siêu thị."],
      ["The Lean Enterprise Institute says that in 1953 Toyota set up its first “supermarket” in the machine shop of its main plant.", "Viện Lean Enterprise cho biết năm 1953 Toyota lập “siêu thị” đầu tiên trong xưởng cơ khí của nhà máy chính."],
      ["Toyota’s 75-year history says that the supermarket method was introduced in 1954 and then developed into kanban by adding an instruction card with the product name, the product number and the quantity.", "Lịch sử 75 năm của Toyota cho biết phương pháp siêu thị được đưa vào năm 1954 rồi phát triển thành kanban bằng cách thêm một thẻ chỉ dẫn ghi tên sản phẩm, mã sản phẩm và số lượng."],
      ["Only in 1963 was kanban used in all Toyota plants.", "Mãi đến năm 1963 kanban mới được dùng ở tất cả nhà máy Toyota."],
      ["And according to Rework, Ohno himself visited an American supermarket in 1956, after the system had already started.", "Và theo Rework, chính Ohno đến thăm một siêu thị Mỹ vào năm 1956, sau khi hệ thống đã bắt đầu."],
      ["A system used across a whole company in about ten years is fast for industry, but it is not a change made {overnight}.", "Một hệ thống được dùng khắp công ty trong khoảng mười năm là nhanh đối với ngành công nghiệp, nhưng không phải là thay đổi chỉ sau một đêm."]
    ],
    [
      ["How does the card work in practice?", "Thẻ hoạt động trong thực tế thế nào?"],
      ["Imagine a box of 20 brackets next to an assembly {operator}, with a card attached.", "Hãy tưởng tượng một thùng 20 giá đỡ bên cạnh một công nhân lắp ráp, có gắn một tấm thẻ."],
      ["When the box is empty, the {operator} sends the card back to the stamping area.", "Khi thùng trống, công nhân gửi tấm thẻ về khu dập."],
      ["The card is the only permission to make more: the stamping area makes 20 brackets, fills a box, attaches the card and sends it back.", "Tấm thẻ là sự cho phép duy nhất để làm thêm: khu dập làm 20 giá đỡ, xếp đầy một thùng, gắn thẻ và gửi trả lại."],
      ["Without a card, nobody may {proceed} with production, even if the machine is free.", "Không có thẻ, không ai được tiếp tục sản xuất, ngay cả khi máy đang rảnh."],
      ["When a new card arrives, the area can {proceed} at once.", "Khi có thẻ mới đến, khu vực đó có thể tiến hành ngay."],
      ["The number of cards sets the {maximum} amount of material that can sit between two steps.", "Số lượng thẻ đặt ra lượng vật liệu tối đa có thể nằm giữa hai bước."],
      ["Fewer cards means less waiting {stock}, so the {maximum} is a tool that managers can lower step by step.", "Ít thẻ hơn nghĩa là ít hàng chờ hơn, nên mức tối đa là một công cụ mà nhà quản lý có thể giảm dần từng bước."]
    ],
    [
      ["Kanban only works when people {obey} its rules.", "Kanban chỉ hoạt động khi con người tuân theo các quy tắc của nó."],
      ["Wikipedia notes that Ohno said kanban must follow strict rules to be effective, and that Toyota keeps a short list of them and monitors them constantly.", "Wikipedia ghi rằng Ohno nói kanban phải tuân theo các quy tắc nghiêm ngặt mới hiệu quả, và Toyota giữ một danh sách ngắn các quy tắc đó và giám sát chúng liên tục."],
      ["If one department ignores the cards and makes extra parts just in case, the whole system loses its meaning.", "Nếu một bộ phận phớt lờ các thẻ và làm thêm chi tiết “phòng khi cần”, cả hệ thống mất ý nghĩa."],
      ["To {obey} a small card can feel strange to a busy supervisor with an idle machine.", "Việc tuân theo một tấm thẻ nhỏ có thể khiến một tổ trưởng bận rộn đang có máy rảnh cảm thấy lạ."],
      ["Many people {rush} to produce when a machine stops, because an idle machine looks like waste.", "Nhiều người vội vàng sản xuất khi máy dừng, vì máy nhàn rỗi trông như lãng phí."],
      ["But a {rush} of parts that nobody needs is a bigger waste, because it uses material, space and money and may hide problems.", "Nhưng một loạt chi tiết vội vàng mà không ai cần là lãng phí lớn hơn, vì nó tốn vật liệu, chỗ và tiền, và có thể che giấu vấn đề."]
    ],
    [
      ["That last point matters for quality.", "Điểm cuối đó quan trọng với chất lượng."],
      ["When a large pile of parts waits between two processes, a defect made today may not be discovered for days or weeks.", "Khi một đống lớn chi tiết nằm chờ giữa hai công đoạn, một lỗi tạo ra hôm nay có thể không bị phát hiện trong nhiều ngày hay nhiều tuần."],
      ["By then, hundreds of bad parts may exist, and it is hard to {track=track~v} which machine or which shift made them.", "Đến lúc đó, có thể đã có hàng trăm chi tiết hỏng, và khó theo dõi máy nào hay ca nào đã làm ra chúng."],
      ["With small boxes moving quickly, a problem appears {instantly} at the next step.", "Với những thùng nhỏ di chuyển nhanh, một vấn đề lộ ra ngay lập tức ở bước kế tiếp."],
      ["The {operator} who finds a bad bracket can tell the stamping area {instantly}, while the cause is still fresh.", "Người công nhân phát hiện một giá đỡ hỏng có thể báo khu dập ngay lập tức, khi nguyên nhân còn mới."],
      ["Each card also makes it easier to {track=track~v} how many parts moved and when.", "Mỗi tấm thẻ cũng giúp dễ theo dõi bao nhiêu chi tiết đã di chuyển và khi nào."],
      ["Large {stock} can become a {trap}: it makes the line look safe while problems grow inside it.", "Tồn kho lớn có thể trở thành cái bẫy: nó làm dây chuyền trông an toàn trong khi vấn đề lớn dần bên trong."]
    ],
    [
      ["Kanban is not perfect, and it is not suited to every situation.", "Kanban không hoàn hảo, và không phù hợp với mọi tình huống."],
      ["It works best when {demand} is fairly steady and the same parts are used again and again.", "Nó hoạt động tốt nhất khi nhu cầu khá ổn định và cùng các chi tiết được dùng lặp đi lặp lại."],
      ["When {demand} changes suddenly, or when a product is made only once, a pull system has only {limited} information to work with.", "Khi nhu cầu thay đổi đột ngột, hoặc khi một sản phẩm chỉ làm một lần, hệ thống kéo chỉ có lượng thông tin hạn chế để làm việc."],
      ["Toyota also used kanban with outside suppliers from the mid-1960s, according to Rework, which made {delivery} times and supplier quality just as important as the factory’s own work.", "Theo Rework, Toyota cũng dùng kanban với các nhà cung cấp bên ngoài từ giữa những năm 1960, khiến thời gian giao hàng và chất lượng nhà cung cấp quan trọng ngang với công việc của chính nhà máy."],
      ["With {limited} {stock}, a late supplier can stop a line quickly.", "Với lượng tồn kho hạn chế, một nhà cung cấp giao trễ có thể làm dừng dây chuyền rất nhanh."],
      ["Falling into the opposite {trap}, too little {stock}, can be just as costly as too much.", "Rơi vào cái bẫy ngược lại, quá ít tồn kho, cũng có thể tốn kém như quá nhiều."]
    ],
    [
      ["Today, kanban has spread far beyond car factories.", "Ngày nay, kanban đã lan rộng ra ngoài các nhà máy ô tô."],
      ["Software teams use kanban boards to limit the amount of work in progress, and hospitals and offices use similar cards and boards.", "Các nhóm phần mềm dùng bảng kanban để giới hạn lượng công việc đang làm dở, và bệnh viện, văn phòng cũng dùng những thẻ và bảng tương tự."],
      ["The idea that Ohno described in his 1978 book is still simple: produce only what is needed, when it is needed, in the amount needed.", "Ý tưởng Ohno mô tả trong cuốn sách năm 1978 của ông vẫn đơn giản: chỉ làm những gì cần, khi cần, với số lượng cần."],
      ["The story of how it began is a useful reminder about {legend} and record as well.", "Câu chuyện về cách nó bắt đầu cũng là một lời nhắc hữu ích về truyền thuyết và ghi chép."],
      ["Good ideas are rarely born in a single moment in a {grocery} store; they grow through years of testing on a factory floor.", "Ý tưởng hay hiếm khi ra đời trong một khoảnh khắc ở cửa hàng tạp hóa; chúng lớn lên qua nhiều năm thử nghiệm trên sàn nhà máy."],
      ["Watching {consumption} instead of guessing it, and making the next step a customer of the previous one, is a lesson that any factory, including a molding shop with a small {stock} of parts, can still use.", "Theo dõi lượng tiêu thụ thay vì phỏng đoán, và biến bước sau thành khách hàng của bước trước, là bài học mà bất kỳ nhà máy nào, kể cả một xưởng ép nhựa với lượng tồn kho chi tiết nhỏ, vẫn có thể dùng."]
    ]
  ],
  gloss: { kanban: 'kanban (thẻ, bảng tín hiệu)', visible: 'nhìn thấy được', painted: 'được sơn vẽ', signs: 'biển hiệu', record: 'ghi chép', historical: 'thuộc lịch sử', flawed: 'sai lệch, có khiếm khuyết', supermarket: 'siêu thị', supermarkets: 'siêu thị', shelves: 'kệ hàng', shelf: 'kệ hàng', refilled: 'được bổ sung', refills: 'bổ sung', forecast: 'dự báo', descriptions: 'mô tả', department: 'bộ phận', batches: 'lô', assembly: 'lắp ráp', reverse: 'đảo ngược', colleague: 'đồng nghiệp', photographs: 'ảnh chụp', institute: 'viện', instruction: 'chỉ dẫn', quantity: 'số lượng', brackets: 'giá đỡ', bracket: 'giá đỡ', stamping: 'dập', attaches: 'gắn', attached: 'được gắn', permission: 'sự cho phép', monitors: 'giám sát', constantly: 'liên tục', supervisor: 'tổ trưởng', idle: 'nhàn rỗi', defect: 'lỗi', suppliers: 'nhà cung cấp', supplier: 'nhà cung cấp', costly: 'tốn kém', software: 'phần mềm', progress: 'tiến độ (đang làm dở)', hospitals: 'bệnh viện', molding: 'ép (nhựa)', according: 'theo', 'mid-1960s': 'giữa những năm 1960', 'mid-': 'giữa', rarely: 'hiếm khi', piles: 'đống', steady: 'ổn định' },
  grammar: [['inversion', 'Only in 1963 was kanban used in all Toyota plants'], ['past-perfect', 'after the system had already started'], ['passive', 'Consumption, not a forecast, decides what is brought in'], ['first-conditional', 'If one department ignores the cards and makes extra parts just in case, the whole system loses its meaning']],
  practiceNote: 'Bài Pass 2 cấp B2: không có từ mới, ôn 20 từ B2 mới gặp một lần ở Pass 1. Câu hỏi về nghĩa của từ kanban, truyền thuyết siêu thị và ghi chép thật (ảnh chụp 1951–52, siêu thị đầu tiên 1953, thẻ chỉ dẫn 1954, toàn bộ nhà máy 1963, Ohno sang Mỹ 1956), sản xuất đẩy so với kéo, cách thẻ hoạt động, vì sao phải tuân theo quy tắc, tồn kho lớn che giấu lỗi, giới hạn của kanban.',
  practice: [
    { t: 'mc', k: 'c:word', q: 'What does the word kanban roughly mean?', o: [['A visible board that tells you what is here', 'Đúng: đoạn 1.'], ['A secret plan', 'Sai: bài không nói vậy.'], ['A supermarket where customers take things from a shelf', 'Sai: siêu thị chỉ là nguồn cảm hứng.']], a: 0, why: 'Từ biển hiệu cửa hàng thời Edo.', ref: 'a visible board that tells you what is here' },
    { t: 'mc', k: 'c:legend', q: 'What does the popular legend say?', o: [['Ohno invented kanban on the spot in an American supermarket.', 'Đúng: đoạn 2.'], ['Kanban was invented by Eiji Toyoda in 1963.', 'Sai: bài không nói vậy.'], ['Kanban came from a small software company in America.', 'Sai ngược: phần mềm dùng kanban rất lâu sau.']], a: 0, why: 'Truyền thuyết, không phải ghi chép.', ref: 'invented kanban on the spot' },
    { t: 'mc', k: 'c:pull', q: 'How does a supermarket decide what to bring in?', o: [['It refills what has been taken from the shelves.', 'Đúng: đoạn 3 — đây là ý chính.'], ['It guesses what each customer will buy next week.', 'Sai ngược: siêu thị không cố đoán như vậy.'], ['It orders the same amount every day.', 'Sai: bài không nói vậy.']], a: 0, why: 'Tiêu thụ quyết định, không phải dự báo.', ref: 'it watches what disappears from the shelves' },
    { t: 'mc', k: 'c:push', q: 'What problem did the old “push” planning cause?', o: [['Too much stock of some parts and a shortage of others', 'Đúng: đoạn 4.'], ['Machines that were always too slow for the final assembly line', 'Sai: bài không nói vậy.'], ['No planning at all', 'Sai: có kế hoạch trung tâm, nhưng hay sai.']], a: 0, why: 'Kế hoạch sai → thừa và thiếu cùng lúc.', ref: 'excessive stock of some parts and a shortage of others' },
    { t: 'mc', k: 'c:1956', q: 'When did Ohno himself visit an American supermarket, according to Rework?', o: [['In 1956, after the system had already started', 'Đúng: đoạn 5.'], ['In 1951, before anything else', 'Chưa đúng ở đây: năm 1951–52 là khi đồng nghiệp mang ảnh về.'], ['He never went to the United States', 'Sai: ông đến năm 1956.']], a: 0, why: 'Ghi chép khác truyền thuyết.', ref: 'Ohno himself visited an American supermarket in 1956' },
    { t: 'mc', k: 'c:card', q: 'What does the card mean for the stamping area?', o: [['It is the only permission to make more parts.', 'Đúng: đoạn 6.'], ['It is a bill to pay.', 'Sai: bài không nói vậy.'], ['It means the machine is broken and must stop.', 'Sai: bài không nói vậy.']], a: 0, why: 'Không có thẻ thì không sản xuất.', ref: 'The card is the only permission to make more' },
    { t: 'mc', k: 'c:idle', q: 'Why can making parts on an idle machine be a bigger waste?', o: [['The parts are not needed, so they use material, space and money and may hide problems.', 'Đúng: đoạn 7 — câu hỏi suy luận.'], ['Idle machines break more often, so it is always better to keep every one of them running.', 'Sai: bài không nói vậy.'], ['The operator gets tired.', 'Sai: bài không nói vậy.']], a: 0, why: 'Sản xuất thừa là lãng phí lớn.', ref: 'a rush of parts that nobody needs is a bigger waste' },
    { t: 'mc', k: 'c:quality', q: 'How does a small stock help quality?', o: [['A problem appears quickly at the next step, while the cause is still fresh.', 'Đúng: đoạn 8.'], ['It removes the need for inspection, because every part is used at once.', 'Sai: bài không nói vậy.'], ['It makes defects impossible.', 'Sai: lỗi vẫn có thể xảy ra, chỉ được phát hiện sớm hơn.']], a: 0, why: 'Tồn kho lớn là cái bẫy che giấu lỗi.', ref: 'a problem appears instantly at the next step' },
    { t: 'mc', k: 'c:tf', q: 'True or false? “Kanban has limits when demand changes suddenly.”', o: [['True', 'Đúng: “it is not suited to every situation”.'], ['False', 'Sai: câu này đúng với bài. “it is not suited to every situation”.']], a: 0, why: '“it is not suited to every situation”.', ref: 'it is not suited to every situation' },
    { t: 'order', k: 'c:order', a: 'The change did not happen overnight.', why: 'Câu chủ đề đoạn 5.', ref: 'The change did not happen overnight' },
    { t: 'dict', k: 'c:listen', a: 'How does the card work in practice?', why: 'in practice = trong thực tế.' }
  ],
  extra: [
    { t: 'mc', k: 'w:excessive', q: 'The result was ______ stock of some parts.', o: [['excessive', 'Đúng: excessive = quá mức.'], ['excess', 'Chưa đúng ở đây: excess là danh từ (sự dư thừa), trước danh từ stock cần tính từ.'], ['exclusive', 'Sai nghĩa: độc quyền.']], a: 0, why: 'Tính từ bổ nghĩa cho stock.', ref: 'excessive stock of some parts' },
    { t: 'mc', k: 'w:proceed', q: 'Without a card, nobody may ______ with production.', o: [['proceed', 'Đúng: proceed with = tiếp tục, tiến hành.'], ['process', 'Sai nghĩa: xử lý.'], ['proceeding', 'Sai dạng: sau may cần V nguyên mẫu.']], a: 0, why: 'may + V.', ref: 'nobody may proceed with production' },
    { t: 'gap', k: 'w:obey', q: 'Kanban only works when people ______ its rules. (do what a rule or person says)', a: ['obey'], why: 'obey = tuân theo.', ref: 'Kanban only works when people obey its rules' },
    { t: 'gap', k: 'w:basket', q: 'A customer takes what she needs and puts it in her ______. (a container you carry in a shop)', a: ['basket'], why: 'basket = giỏ.', ref: 'puts it in her basket' },
    { t: 'match', k: 'w:set-b2-p2-06', q: 'Match the words with their meanings.', pairs: [['shortage', 'not having enough of something'], ['maximum', 'the largest amount allowed'], ['legend', 'a popular story that may not be true'], ['instantly', 'immediately']], why: 'shortage = thiếu hụt; maximum = tối đa; legend = truyền thuyết; instantly = ngay lập tức.' },
    { t: 'mc', k: 'g:inversion', q: 'Only in 1963 ______ used in all Toyota plants.', o: [['was kanban', 'Đúng: Only + trạng ngữ đầu câu → đảo trợ động từ.'], ['kanban was', 'Sai dạng: sau Only + trạng ngữ đầu câu phải đảo ngữ.'], ['did kanban', 'Sai dạng: câu bị động dùng was, không dùng did.']], a: 0, why: 'Đảo ngữ với Only.', ref: 'Only in 1963 was kanban used' },
    { t: 'error', k: 'g:past-perfect', q: 'Ohno visited a supermarket in 1956, after the system has already started.', wrong: 'has', fix: 'had', why: 'Việc xảy ra trước một mốc quá khứ → had + V3.' }
  ],
  write: { vi: 'Viết 4–5 câu bằng tiếng Anh mô tả cách nhà máy của bạn (hoặc một nhà máy ép nhựa) có thể dùng kanban giữa khâu ép và khâu lắp ráp, và một rủi ro cần tránh.', use: ['demand', 'maximum', 'track', 'shortage'], model: 'Between molding and assembly, we could keep a small supermarket with a maximum of four boxes for each part. When assembly empties a box, the card goes back to the molding machine. This way molding follows real demand, not a weekly forecast. The cards also help us track how many parts move each shift. The main risk is a shortage if a mold breaks, so we need a quick repair plan.' },
  fact: { card: 'Kanban nghĩa đại khái là “tấm bảng nhìn thấy được”. Theo các ghi chép: khoảng 1951–1952 một đồng nghiệp mang ảnh siêu thị Mỹ về Toyota; năm 1953 Toyota lập “siêu thị” đầu tiên trong xưởng cơ khí; năm 1954 thêm thẻ chỉ dẫn (tên, mã, số lượng sản phẩm); năm 1963 kanban dùng ở mọi nhà máy Toyota. Taiichi Ohno chỉ đến thăm siêu thị Mỹ năm 1956 — khác với truyền thuyết “phát minh tại chỗ”.', bonus: 'Eiji Toyoda called the grocery-store legend quite flawed if you bother to check a few historical facts.', bonusSrc: 'Rework — The History of Kanban' },
  sources: [
    { t: 'Rework — The History of Kanban', u: 'https://resources.rework.com/libraries/history-of-project-management/history-of-kanban' },
    { t: 'Wikipedia — Kanban', u: 'https://en.wikipedia.org/wiki/Kanban' },
    { t: 'Wikipedia — Toyota Production System', u: 'https://en.wikipedia.org/wiki/Toyota_Production_System' },
    { t: 'Kanban Tool — History of Kanban', u: 'https://kanbantool.com/kanban-guide/kanban-history' },
    { t: 'EBSCO Research Starters — Kanban', u: 'https://ebsco.com/research-starters/business-and-management/kanban' }
  ],
  note: 'Pass 2 cấp B2 (không có từ mới): 20 từ B2 chỉ gặp ở một bài Pass 1. Nguồn: Rework (đã mở) — truyền thuyết “Ohno vào cửa hàng tạp hóa Mỹ và phát minh tại chỗ”, ghi chép “cẩn trọng hơn”; biển kanban thời Edo; nghĩa “visible board that tells you what is here”; sách của Ohno nói một đồng nghiệp từng sang Mỹ mang về vài ảnh siêu thị; Ohno đến siêu thị Mỹ năm 1956; Art Smalley: chuyến của đồng nghiệp 1951 hoặc 1952; Lean Enterprise Institute: 1953 siêu thị đầu tiên trong xưởng cơ khí nhà máy chính; Eiji Toyoda: truyền thuyết “quite flawed if you bother to check a few historical facts”; lịch sử 75 năm của Toyota: phương pháp siêu thị đưa vào năm 1954, phát triển thành kanban bằng thẻ chỉ dẫn ghi tên, mã, số lượng; 1963 dùng ở mọi nhà máy; đến 1965 dùng kanban với nhà cung cấp; sách của Ohno xuất bản ở Nhật tháng 5/1978, tiếng Anh 1988. Wikipedia (Kanban) — Ohno phát triển kanban; kanban phải theo quy tắc nghiêm ngặt, Toyota có sáu quy tắc và giám sát liên tục; tiêu thụ thúc đẩy sản xuất. Wikipedia (TPS) — Ohno đọc mô tả siêu thị Mỹ, xem đó là mô hình; khách lấy hàng khỏi kệ. Kanban Tool — câu “produce only what is needed, when it is needed and in the amount needed” gán cho Ohno; Ohno thăm Mỹ 1956. Ví dụ thùng 20 giá đỡ và khu dập, tổ trưởng, xưởng ép nhựa là minh họa của bài viết; ý “tồn kho lớn che giấu lỗi” và giới hạn của kanban khi nhu cầu biến động là kiến thức phổ thông về sản xuất tinh gọn.',
  verified: '2026-12-13'
});
