EI.words('B1+job', `
# ---- car-16 Hand Tools on the Bench
caliper|n|/ˈkælɪpər/|a measuring tool with two parts that close on an object to measure how wide it is, the size of a hole, or how deep something is|A digital {caliper} reads to 0.01 mm.|a digital caliper; vernier caliper; dial caliper|thước cặp|2|Thường dùng số nhiều: calipers.|
micrometer|n|/maɪˈkrɑːmɪtər/|a tool that measures small sizes very exactly: you turn one part, and one end moves forward very slowly|Use a {micrometer} when a caliper is not exact enough.|outside micrometer; digital micrometer; a 0–25 mm micrometer|panme|3|Khác micrometre/micron (đơn vị µm).|
vernier|n|/ˈvɜːrniər/|a small extra line of marks that moves along the main marks and lets you read between them|Read the main scale first, then find the {vernier} line that matches.|vernier scale; vernier caliper|du xích (thang phụ)|3|Theo tên Pierre Vernier (thế kỷ 17).|
anvil|n|/ˈænvɪl/|(on a small exact measuring tool) the flat end that does not move and that the part is pushed against|Clean the {anvil} and the spindle before you set zero.|micrometer anvil; anvil face|đe (mặt đo cố định của panme)|3|Nghĩa gốc: cái đe của thợ rèn.|
spindle|n|/ˈspɪndl/|(on a small exact measuring tool) the moving end that comes forward to touch the part|Turn the thimble until the {spindle} touches the part.|micrometer spindle; spindle face|trục đo (đầu đo di động của panme)|3|Nghĩa khác: trục chính của máy.|
ratchet|n|/ˈrætʃɪt/|a part that turns freely and clicks when you reach a certain force, so you cannot push too hard|Turn the {ratchet} until it clicks two or three times.|ratchet stop; ratchet thimble|núm vặn tạo lực (cóc)|3||
thimble|n|/ˈθɪmbl/|(on a small exact measuring tool) the round part that you turn, with marks around it|Each line on the {thimble} is 0.01 mm.|thimble scale; turn the thimble|ống đo vòng (thimble) của panme|3|Nghĩa gốc: cái đê khâu.|
jaw|n|/dʒɔː/|one of the two parts of a tool that close on an object to hold or measure it|Use the outside {jaws=jaw} for widths and the inside {jaws=jaw} for holes.|outside jaws; inside jaws; jaw face|mỏ (của thước cặp, êtô)|2|Thường dùng số nhiều: jaws.|
parallax|n|/ˈpærəlæks/|the wrong reading you get when you look at the marks of a tool from the side instead of straight on|Look straight at the scale to avoid {parallax}.|parallax error; avoid parallax|sai số thị sai|3||
burr|n|/bɜːr/|a small, sharp, rough edge left on metal or plastic after cutting it or making it in a machine|A {burr} on the edge made the part measure 0.05 mm too big.|remove a burr; a sharp burr|bavia (cạnh sắc, thừa)|3||deburr (v)
plug|n|/plʌɡ/|(here) a short, exact metal pin used to check the size of a hole|A {plug} gauge is also called a pin gauge.|plug gauge; go plug; no-go plug|(chốt) đo lỗ|2|Nghĩa thường: phích cắm, nút bịt.|
slider|n|/ˈslaɪdər/|the part of a measuring tool that moves along the main bar|Move the {slider} gently with your thumb.|caliper slider; slide the slider|thân trượt (của thước cặp)|2||slide (v)
knob|n|/nɑːb/|a small round part on a tool or a machine that you turn or pull|Turn the small {knob} at the end of the micrometer to move the spindle quickly.|speeder knob; turn the knob|núm vặn|2||
clamp|n, v|/klæmp/|(v) to hold something tightly in place; (n) a tool that does this|{Clamp} the part gently; too much force bends thin plastic.|clamp a part; a clamp screw; clamped|(v) kẹp chặt; (n) cái kẹp|2||
analog|adj|/ˈænəlɔːɡ/|showing a value with a needle or with lines and marks, not with numbers on a screen|An {analog} caliper never needs a battery.|analog display; analog gauge|dạng kim/vạch (không hiện số)|3|Anh–Anh: analogue. Ngược nghĩa: digital.|
`);

EI.reading({
  id: 'car-16', level: 'B1', job: 1, pass: 1, n: 61,
  title: 'Hand Tools on the Bench',
  image: { q: 'vernier caliper', auto: true },
  topic: 'engineering', era: 'today', year: null, region: 'any workshop',
  predict: { q: 'Với chốt đo lỗ (pin gauge), khi nào lỗ được coi là đạt dung sai?', o: ['Chốt “go” vào được và chốt “no-go” không vào được', 'Cả hai chốt đều vào được', 'Cả hai chốt đều không vào được'] },
  targets: ['caliper', 'micrometer', 'vernier', 'anvil', 'spindle', 'ratchet', 'thimble', 'jaw', 'parallax', 'burr', 'plug', 'slider', 'knob', 'clamp', 'analog'],
  text: [
    [
      ["A CMM can measure almost anything, but most measurements in a factory are still made with simple hand tools.", "Máy CMM có thể đo gần như mọi thứ, nhưng phần lớn phép đo trong nhà máy vẫn được làm bằng dụng cụ cầm tay đơn giản."],
      ["They are fast, cheap and close to the machine, so operators can check parts every hour without waiting for the lab.", "Chúng nhanh, rẻ và ở gần máy, nên người vận hành có thể kiểm tra chi tiết mỗi giờ mà không phải chờ phòng đo."],
      ["The CV in these readings lists four of them: the {caliper}, the {micrometer}, the height gauge and the pin gauge.", "CV trong loạt bài này liệt kê bốn loại: thước cặp, panme, thước đo cao và chốt đo."],
      ["A metrology engineer must know how to use each one correctly, because he or she trains the people who use them.", "Một kỹ sư đo lường phải biết dùng đúng từng loại, vì họ đào tạo những người sử dụng chúng."]
    ],
    [
      ["The {caliper} is the most common.", "Thước cặp là loại phổ biến nhất."],
      ["It has a long bar with a scale and a {slider} that moves along it.", "Nó có một thanh dài có thang chia và một thân trượt di chuyển dọc theo thanh."],
      ["Guides from tool sellers and from Wikipedia describe the same parts: large outside {jaws=jaw} for outside sizes and diameters, small inside {jaws=jaw} for holes and slots, and a thin depth rod that comes out of the end when the {slider} opens.", "Hướng dẫn của các hãng bán dụng cụ và của Wikipedia mô tả cùng các bộ phận: mỏ ngoài lớn để đo bề rộng và đường kính ngoài, mỏ trong nhỏ để đo lỗ và rãnh, và một thanh đo sâu mỏng thò ra ở đầu thước khi thân trượt mở ra."],
      ["Many calipers can also measure a step between two faces.", "Nhiều thước cặp còn đo được bậc giữa hai mặt."],
      ["A small lock screw holds the {slider} in place, so you can take the tool away from the part without changing the reading.", "Một vít khóa nhỏ giữ thân trượt cố định, để bạn có thể lấy dụng cụ ra khỏi chi tiết mà không làm thay đổi số đọc."]
    ],
    [
      ["Calipers come in three main types: {vernier}, dial and digital.", "Thước cặp có ba loại chính: du xích, đồng hồ và điện tử."],
      ["On a {vernier} {caliper}, you read the main scale first and then look for the line on the small sliding scale that matches a line on the main scale.", "Trên thước cặp du xích, bạn đọc thang chính trước, rồi tìm vạch trên thang trượt nhỏ trùng với một vạch trên thang chính."],
      ["A dial {caliper} shows the small part of the reading with a needle, and a digital {caliper} shows numbers on a screen.", "Thước cặp đồng hồ cho thấy phần nhỏ của số đọc bằng một kim, còn thước cặp điện tử hiện số trên màn hình."],
      ["Both {vernier} and dial calipers are {analog}: they need no battery, but they need a careful eye.", "Cả thước du xích và thước đồng hồ đều là dạng vạch/kim: chúng không cần pin, nhưng cần mắt nhìn cẩn thận."],
      ["When you read an {analog} scale, look straight at it.", "Khi đọc thang dạng vạch hay kim, hãy nhìn thẳng vào nó."],
      ["If you look from the side, the line seems to move, and you read the wrong value; this error is called {parallax}.", "Nếu nhìn từ bên cạnh, vạch có vẻ dịch đi, và bạn đọc sai giá trị; lỗi này được gọi là sai số thị sai."],
      ["A digital screen removes {parallax}, which is one reason why digital calipers are now the most common type.", "Màn hình điện tử loại bỏ sai số thị sai, đó là một lý do thước cặp điện tử hiện nay là loại phổ biến nhất."]
    ],
    [
      ["Before every measurement, check zero.", "Trước mỗi phép đo, hãy kiểm tra số không."],
      ["Clean the {jaw} faces, close them, and look at the reading.", "Lau sạch các mặt mỏ, đóng lại, và nhìn số đọc."],
      ["If a closed {caliper} does not read zero, it has a zero error, and guides explain that this error must be subtracted from the reading, or the tool must be set to zero again.", "Nếu thước đóng lại mà không chỉ số không, nó có sai số điểm không, và các hướng dẫn giải thích rằng sai số này phải được trừ khỏi số đọc, hoặc dụng cụ phải được chỉnh về không lại."],
      ["Dirt matters more than most people think: one tool seller warns that a thin layer of oil or small metal pieces can be tens of microns thick, which may be the whole error you can accept.", "Bụi bẩn quan trọng hơn hầu hết mọi người nghĩ: một hãng bán dụng cụ cảnh báo rằng một lớp dầu hay mạt kim loại mỏng có thể dày hàng chục micromet, có khi bằng cả sai số bạn có thể chấp nhận."],
      ["Check the part, too: a {burr} on a plastic or metal edge can make a part measure too big.", "Hãy kiểm tra cả chi tiết: một bavia trên cạnh nhựa hay kim loại có thể làm chi tiết đo ra lớn hơn thật."],
      ["Never measure on top of a {burr}; measure next to it, or tell production that the part needs to be cleaned.", "Đừng bao giờ đo đè lên bavia; hãy đo bên cạnh nó, hoặc báo cho sản xuất rằng chi tiết cần được làm sạch."]
    ],
    [
      ["When a {caliper} is not exact enough, use a {micrometer}.", "Khi thước cặp không đủ chính xác, hãy dùng panme."],
      ["An outside {micrometer} has a C-shaped frame with a fixed {anvil} on one side and a moving {spindle} on the other.", "Panme đo ngoài có khung hình chữ C với một đe cố định ở một bên và một trục đo di động ở bên kia."],
      ["You turn the {thimble}, and a very fine screw moves the {spindle} toward the {anvil} until the part is held between them.", "Bạn xoay ống đo vòng, và một con vít rất mịn đẩy trục đo về phía đe cho đến khi chi tiết được giữ giữa chúng."],
      ["To read it, you read the scale on the sleeve and then the scale around the {thimble}.", "Để đọc, bạn đọc thang trên ống cố định rồi đọc thang quanh ống đo vòng."],
      ["A metric model, such as one 0–25 mm {micrometer} listed by McMaster-Carr, reads in steps of 0.01 mm with an accuracy of ±0.002 mm.", "Một mẫu hệ mét, như một panme 0–25 mm được McMaster-Carr liệt kê, đọc theo bước 0,01 mm với độ chính xác ±0,002 mm."]
    ],
    [
      ["The biggest danger with a {micrometer} is force.", "Nguy hiểm lớn nhất với panme là lực."],
      ["If you turn the {thimble} too hard, you press the part and get a smaller reading; if you turn it too softly, the reading is too big.", "Nếu bạn xoay ống đo vòng quá mạnh, bạn ép chi tiết và đọc ra số nhỏ hơn; nếu xoay quá nhẹ, số đọc sẽ lớn hơn."],
      ["That is why most micrometers have a {ratchet} stop at the end.", "Đó là lý do hầu hết panme có núm cóc ở đầu."],
      ["McMaster-Carr explains that a {ratchet} stop gives the same force every time, so the result does not depend on how each operator feels: when the {spindle} reaches the part, the {ratchet} turns freely and clicks.", "McMaster-Carr giải thích rằng núm cóc tạo ra một lực không đổi, để kết quả không phụ thuộc vào cảm giác của từng người vận hành: khi trục đo chạm chi tiết, núm cóc quay tự do và kêu tách tách."],
      ["Many models also have a small speeder {knob} that moves the {spindle} quickly before the final turns.", "Nhiều mẫu còn có một núm vặn nhanh nhỏ để đẩy trục đo nhanh trước những vòng xoay cuối."],
      ["Use the {knob} to come close, and the {ratchet} to finish.", "Dùng núm vặn nhanh để tiến lại gần, và núm cóc để hoàn tất."]
    ],
    [
      ["Force also matters with soft plastic parts.", "Lực cũng quan trọng với chi tiết nhựa mềm."],
      ["If you {clamp} a thin wall too tightly between {caliper} {jaws=jaw}, it bends, and the reading is smaller than the real size.", "Nếu bạn kẹp một thành mỏng quá chặt giữa các mỏ thước cặp, nó sẽ cong, và số đọc nhỏ hơn kích thước thật."],
      ["For this reason, an MSOP should say how to hold the part, and sometimes a fixture is needed to {clamp} it in the same way every time.", "Vì lý do này, MSOP nên ghi rõ cách giữ chi tiết, và đôi khi cần một đồ gá để kẹp nó theo cùng một cách mỗi lần."],
      ["When a part is too soft for any contact, the answer is often a vision machine instead of a hand tool.", "Khi chi tiết quá mềm để tiếp xúc, câu trả lời thường là máy đo hình ảnh thay vì dụng cụ cầm tay."]
    ],
    [
      ["Pin gauges work in a different way: they do not give a number, only a decision.", "Chốt đo hoạt động theo cách khác: chúng không cho ra một con số, chỉ cho ra một quyết định."],
      ["A pin gauge, also called a {plug} gauge, is a short steel pin made to a very exact diameter.", "Chốt đo, còn gọi là calip nút, là một chốt thép ngắn được làm theo đường kính rất chính xác."],
      ["McMaster-Carr states the rule clearly: if the go gauge can enter the hole and the no-go gauge cannot, the hole is within tolerance.", "McMaster-Carr nêu quy tắc rõ ràng: nếu chốt “go” vào được lỗ và chốt “no-go” không vào được, lỗ nằm trong dung sai."],
      ["The go gauge checks the smallest allowed diameter, and the no-go gauge checks the largest.", "Chốt “go” kiểm tra đường kính nhỏ nhất cho phép, còn chốt “no-go” kiểm tra đường kính lớn nhất."],
      ["A training book for machinists gives an example of a holder with a green cap for the go pin and a red cap for the no-go pin, so operators can check holes quickly in production.", "Một sách đào tạo thợ máy đưa ra ví dụ về một tay cầm có nắp xanh cho chốt “go” và nắp đỏ cho chốt “no-go”, để người vận hành kiểm tra lỗ nhanh trong sản xuất."],
      ["Never push a {plug} gauge into a hole by force; if it does not enter under its own weight or with a light push, it does not fit.", "Đừng bao giờ dùng lực ấn calip nút vào lỗ; nếu nó không vào bằng trọng lượng của chính nó hay với một cú đẩy nhẹ, thì nó không vừa."]
    ],
    [
      ["Hand tools look simple, but every one of them can give a wrong answer if it is dirty, out of calibration or used in the wrong way.", "Dụng cụ cầm tay trông đơn giản, nhưng mỗi loại đều có thể cho câu trả lời sai nếu bẩn, quá hạn hiệu chuẩn hoặc dùng sai cách."],
      ["Good practice is the same for all of them: clean the tool and the part, check zero, use the right force, look straight at the scale, and write down the result at once.", "Thói quen tốt giống nhau cho tất cả: lau sạch dụng cụ và chi tiết, kiểm tra điểm không, dùng đúng lực, nhìn thẳng vào thang đo, và ghi kết quả ngay lập tức."],
      ["These small steps are the base of every measurement, from the shop floor to the CMM room.", "Những bước nhỏ này là nền tảng của mọi phép đo, từ xưởng sản xuất đến phòng CMM."]
    ]
  ],
  gloss: { sellers: 'người bán, hãng bán', mm: 'milimét', screw: 'vít', layer: 'lớp', measurements: 'phép đo', measurement: 'phép đo', operators: 'người vận hành', operator: 'người vận hành', lab: 'phòng đo', gauge: 'dụng cụ đo, calip', gauges: 'dụng cụ đo', metrology: 'đo lường', scale: 'thang chia', diameters: 'đường kính', diameter: 'đường kính', slots: 'rãnh', depth: 'chiều sâu', rod: 'thanh', calipers: 'thước cặp', dial: 'đồng hồ (mặt số)', digital: 'điện tử, hiện số', sliding: 'trượt', needle: 'kim', battery: 'pin', subtracted: 'bị trừ đi', film: 'lớp mỏng', microns: 'micromet', frame: 'khung', sleeve: 'ống cố định (của panme)', typical: 'điển hình', metric: 'hệ mét', accuracy: 'độ chính xác', constant: 'không đổi', micrometers: 'panme', speeder: 'quay nhanh', fixture: 'đồ gá', vision: 'hình ảnh', hardened: 'được tôi cứng', steel: 'thép', tolerance: 'dung sai', machinists: 'thợ máy', holder: 'tay cầm', calibration: 'hiệu chuẩn', immediately: 'ngay lập tức', habits: 'thói quen', floor: 'sàn (shop floor = xưởng)', wall: 'thành (chi tiết)', contact: 'sự tiếp xúc' },
  grammar: [['first-conditional', 'If you look from the side, the line seems to move'], ['passive', 'most measurements in a factory are still made with simple hand tools'], ['too-enough', 'When a caliper is not exact enough, use a micrometer'], ['relative-clauses', 'the people who use them'], ['modals-obligation', 'this error must be subtracted from the reading']],
  practiceNote: 'Bài Career 16: dụng cụ đo cầm tay — thước cặp, panme, chốt đo. 15 từ mới về bộ phận dụng cụ và lỗi đo. Câu hiểu bài hỏi các bộ phận của thước cặp, ba loại thước cặp, sai số thị sai, sai số điểm không, bụi bẩn và bavia, cấu tạo và cách đọc panme, núm cóc, kẹp chi tiết nhựa mỏng, quy tắc go/no-go; ngữ pháp chính là câu điều kiện loại 1.',
  practice: [
    { t: 'mc', k: 'c:why', q: 'Why are hand tools still used for most measurements in a factory?', o: [['They are fast, cheap and close to the machine.', 'Đúng: đoạn 1.'], ['They are more exact than a CMM in most cases.', 'Sai: bài không nói vậy.'], ['They never need checking.', 'Sai ngược: bài cuối nói chúng có thể sai.']], a: 0, why: 'Người vận hành kiểm tra mỗi giờ.', ref: 'They are fast, cheap and close to the machine' },
    { t: 'mc', k: 'c:jaws', q: 'Which part of a caliper measures holes and slots?', o: [['The small inside jaws', 'Đúng: đoạn 2.'], ['The large outside jaws', 'Chưa đúng ở đây: đo bề rộng và đường kính ngoài.'], ['The lock screw', 'Sai: vít khóa giữ thân trượt.']], a: 0, why: 'Mỏ trong.', ref: 'small inside jaws for holes and slots' },
    { t: 'mc', k: 'c:parallax', q: 'What is parallax?', o: [['A wrong reading caused by looking at a scale from the side', 'Đúng: đoạn 3.'], ['A broken battery', 'Sai: bài không nói vậy.'], ['A type of caliper that you can read from the side', 'Sai: bài không nói vậy.']], a: 0, why: 'Hãy nhìn thẳng vào thang đo.', ref: 'this error is called parallax' },
    { t: 'mc', k: 'c:zero', q: 'What should you do if a closed caliper does not read zero?', o: [['Subtract the zero error from the reading or set it to zero again', 'Đúng: đoạn 4.'], ['Add the zero error two times to every reading of that day', 'Sai: bài không nói vậy.'], ['Ignore it', 'Sai ngược.']], a: 0, why: 'Sai số điểm không.', ref: 'this error must be subtracted from the reading' },
    { t: 'mc', k: 'c:burr', q: 'What can a burr on an edge do?', o: [['Make a part measure too big', 'Đúng: đoạn 4.'], ['Make the caliper read zero', 'Sai: bài không nói vậy.'], ['Clean the jaws', 'Sai: bài không nói vậy.']], a: 0, why: 'Đừng đo đè lên bavia.', ref: 'a burr on a plastic or metal edge can make a part measure too big' },
    { t: 'mc', k: 'c:micrometer', q: 'Which part of an outside micrometer is fixed?', o: [['The anvil', 'Đúng: đoạn 5.'], ['The spindle', 'Chưa đúng ở đây: trục đo di động.'], ['The thimble', 'Chưa đúng ở đây: ống đo vòng được xoay.']], a: 0, why: 'Đe cố định, trục đo di động.', ref: 'a fixed anvil on one side and a moving spindle on the other' },
    { t: 'mc', k: 'c:ratchet', q: 'What does a ratchet stop do?', o: [['It gives the same force every time, so the result does not depend on the operator’s feel.', 'Đúng: đoạn 6.'], ['It locks the spindle, so that nobody can change the reading before the supervisor has seen it.', 'Sai: bài không nói vậy.'], ['It shows the reading on a screen.', 'Sai: bài không nói vậy.']], a: 0, why: 'Quay tự do và kêu tách khi chạm.', ref: 'a ratchet stop gives the same force every time' },
    { t: 'mc', k: 'c:gonogo', q: 'When is a hole within tolerance, according to McMaster-Carr?', o: [['When the go gauge enters and the no-go gauge does not', 'Đúng: đoạn 8.'], ['When both gauges enter the hole without any force', 'Sai: lỗ quá lớn.'], ['When neither gauge enters', 'Sai: lỗ quá nhỏ.']], a: 0, why: 'Go kiểm min, no-go kiểm max.', ref: 'if the go gauge can enter the hole and the no-go gauge cannot' },
    { t: 'mc', k: 'c:tf', q: 'True or false? “You should push a plug gauge into the hole by force if it does not enter.”', o: [['True', 'Sai ngược: bài nói đừng bao giờ dùng lực.'], ['False', 'Đúng: đoạn 8.']], a: 1, why: 'Không vào nhẹ nhàng nghĩa là không vừa.', ref: 'Never push a plug gauge into a hole by force' },
    { t: 'order', k: 'c:sequence', a: 'Before every measurement, check zero.', why: 'Câu mệnh lệnh mở đầu đoạn 4.', ref: 'Before every measurement, check zero' },
    { t: 'dict', k: 'c:listen', a: 'The biggest danger with a micrometer is force.', why: 'the biggest = lớn nhất.' }
  ],
  extra: [
    { t: 'mc', k: 'w:thimble', q: 'You turn the ______, and a fine screw moves the spindle.', o: [['thimble', 'Đúng: ống đo vòng của panme.'], ['thumb', 'Sai nghĩa: ngón cái.'], ['timber', 'Sai nghĩa: gỗ.']], a: 0, why: 'turn the thimble.', ref: 'You turn the thimble' },
    { t: 'mc', k: 'w:analog', q: 'Both vernier and dial calipers are ______: they need no battery.', o: [['analog', 'Đúng: dạng vạch/kim.'], ['digital', 'Sai ngược: dạng hiện số, cần pin.'], ['analogy', 'Sai nghĩa: sự tương tự.']], a: 0, why: 'analog ≠ digital.', ref: 'Both vernier and dial calipers are analog' },
    { t: 'mc', k: 'w:clamp', q: 'If you ______ a thin wall too tightly, it bends.', o: [['clamp', 'Đúng: kẹp chặt.'], ['clap', 'Sai nghĩa: vỗ tay.'], ['camp', 'Sai nghĩa: cắm trại.']], a: 0, why: 'clamp = kẹp.', ref: 'If you clamp a thin wall too tightly' },
    { t: 'gap', k: 'w:slider', q: 'A small lock screw holds the ______ in place. (the moving part of a caliper)', a: ['slider'], why: 'slider = thân trượt.', ref: 'A small lock screw holds the slider in place' },
    { t: 'match', k: 'w:set-car-16', q: 'Match the words with their meanings.', pairs: [['anvil', 'the fixed face of a micrometer'], ['spindle', 'the moving rod of a micrometer'], ['burr', 'a small sharp edge left after cutting'], ['plug', 'an exact pin that checks a hole']], why: 'anvil = đe; spindle = trục đo; burr = bavia; plug (gauge) = chốt đo lỗ.' },
    { t: 'mc', k: 'g:first-conditional', q: 'If you ______ the thimble too hard, you will get a smaller reading.', o: [['turn', 'Đúng: mệnh đề if loại 1 dùng hiện tại đơn.'], ['will turn', 'Sai thì: không dùng will trong mệnh đề if loại 1.'], ['turned', 'Chưa đúng ở đây: quá khứ dùng cho loại 2.']], a: 0, why: 'If + hiện tại đơn, will/hiện tại đơn.', ref: 'If you turn the thimble too hard' },
    { t: 'error', k: 'g:first-conditional', q: 'If you will look from the side, you read the wrong value.', wrong: 'will', fix: '(bỏ will) If you look', why: 'Mệnh đề if loại 1 không dùng will.' }
  ],
  write: { vi: 'Viết 4–5 câu bằng tiếng Anh hướng dẫn người vận hành mới đo đường kính ngoài bằng panme. Dùng ít nhất hai câu điều kiện loại 1.', use: ['micrometer', 'ratchet', 'anvil', 'If + present'], model: 'First, clean the anvil, the spindle and the part. Close the micrometer with the ratchet and check that it reads zero. If it does not read zero, tell me before you measure. Put the part between the anvil and the spindle and turn the ratchet until it clicks three times. If the reading is outside the tolerance, measure again and write both results.' },
  fact: { card: 'Thước cặp: mỏ ngoài (bề rộng, đường kính ngoài), mỏ trong (lỗ, rãnh), thanh đo sâu, đo bậc, vít khóa; ba loại du xích, đồng hồ, điện tử. Sai số điểm không phải trừ khỏi số đọc. Panme: đe cố định, trục đo di động, ống đo vòng, đọc thang trên ống cố định và ống đo vòng; núm cóc tạo lực không đổi. Chốt đo: “go” vào và “no-go” không vào thì lỗ đạt; go kiểm đường kính nhỏ nhất, no-go kiểm lớn nhất.', bonus: 'A typical 0–25 mm outside micrometer listed by McMaster-Carr reads in 0.01 mm steps with an accuracy of ±0.002 mm.', bonusSrc: 'McMaster-Carr — Mitutoyo series 103 micrometers' },
  sources: [
    { t: 'Wikipedia — Caliper', u: 'https://en.wikipedia.org/wiki/Caliper' },
    { t: 'The Home Depot — How to Read Calipers', u: 'https://www.homedepot.com/c/ah/how-to-read-calipers/9ba683603be9fa5395fab90109e52391' },
    { t: 'Rapid Electronics — How to read a vernier caliper', u: 'https://www.rapidonline.com/news/how-to-read-vernier-calipers' },
    { t: 'McMaster-Carr — Mitutoyo outside micrometers', u: 'https://www.mcmaster.com/mitutoyo-series-103-micrometers' },
    { t: 'McMaster-Carr — Class ZZ plug gauges', u: 'https://www.mcmaster.com/class-zz-gauge-pins' },
    { t: 'Open Washington — Intro to Machining: 4.8 Pin Gages', u: 'https://openwa.pressbooks.pub/intromachining1/chapter/wa4-8/' }
  ],
  note: 'Bài Career: giải thích kỹ thuật. Nguồn (kết quả tìm kiếm): Home Depot, Wikipedia, DigiKey — mỏ trong đo lỗ/rãnh, mỏ ngoài đo bề rộng/đường kính ngoài, thanh đo sâu, vít khóa, đo bậc. Open Washington 4.3 — ba kiểu thước cặp vernier, dial, digital, digital phổ biến nhất; đo ngoài, trong, sâu, bậc. Wikipedia và UCR — sai số điểm không phải trừ khỏi số đọc. RS — đóng mỏ và làm sạch trước khi đọc. Rapid Electronics — lớp dầu hay mạt dày hàng chục micromet, bằng cả ngân sách sai số; lau trước mỗi phép đo. McMaster-Carr — núm cóc tạo lực không đổi, không phụ thuộc cảm giác người vận hành; khi trục đo dừng, núm kêu tách; núm quay nhanh; đọc thang trên ống cố định và ống đo vòng; đe và trục được mài chính xác; panme 0–25 mm, ±0,002 mm, bước 0,01 mm; chốt go vào và no-go không vào thì lỗ đạt; go kiểm min, no-go kiểm max; còn gọi pin gauges. Open Washington 4.8 — cấp Z và ZZ; tay cầm nắp xanh/đỏ cho chốt go/no-go dùng trong sản xuất. CV: thước đo cao, chốt đo, thước cặp, panme. Kiến thức phổ thông (chưa mở nguồn riêng): sai số thị sai khi nhìn nghiêng; màn hình điện tử không có thị sai; lực quá mạnh làm số nhỏ đi; kẹp thành mỏng bị cong; không ấn chốt bằng lực; dùng máy đo hình ảnh cho chi tiết mềm. Lời khuyên là nhận xét của bài viết.',
  verified: '2026-12-03'
});
