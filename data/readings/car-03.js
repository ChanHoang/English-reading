EI.words('B1+job', `
# ---- car-03 Building a CMM Program
coordinate|adj, n|/koʊˈɔːrdɪnət/|using numbers on lines X, Y and Z to show where a point is; also one of these numbers|A {coordinate} measuring machine finds the X, Y and Z position of each point.|coordinate measuring machine (CMM); coordinate system; X coordinate|(adj) thuộc tọa độ; (n) tọa độ|2|CMM = coordinate measuring machine (máy đo tọa độ).|coordinate (v) = điều phối (nghĩa khác)
probe|n|/proʊb/|(here) the part of a measuring machine that touches the part to take a point|The {probe} touches the hole at eight points.|a touch probe; a scanning probe; probe head|đầu dò|2||
stylus|n|/ˈstaɪləs/|a thin metal stick with a small ball at the end that touches the part|We use a long {stylus} to reach the bottom of deep holes.|a stylus tip; a stylus system; a star stylus|đầu kim dò (stylus)|3|Số nhiều: styli hoặc styluses.|
sphere|n|/sfɪr/|a perfectly round solid shape, like a ball|Every morning we check the probe on the reference {sphere}.|reference sphere; sphere diameter; a ruby sphere|khối cầu, quả cầu|2||spherical (adj)
alignment|n|/əˈlaɪnmənt/|(here) the system of X, Y and Z lines that tells the machine where the part is and which way it points|If the {alignment} is wrong, every result in the report is wrong.|base alignment; secondary alignment; best-fit alignment|hệ tọa độ chi tiết, sự căn chỉnh|3||align (v)
axis|n|/ˈæksɪs/|a line that X, Y or Z values are measured from, or that something turns around|The cylinder defines the Z {axis} of the part.|X axis; the axis of a hole; rotary axis|trục (tọa độ)|2|Số nhiều: axes /ˈæksiːz/.|axial (adj)
nominal|adj|/ˈnɑːmɪnl/|(here) the exact value that the drawing or computer model asks for|The {nominal} diameter is 10.00 mm, with a tolerance of ±0.05 mm.|nominal value; nominal dimension; nominal position|danh nghĩa (giá trị lý thuyết)|3|nominal + tolerance → giới hạn trên/dưới.|
clearance|n|/ˈklɪrəns/|the free space between two things, so that they do not touch|Set enough {clearance} above the part so the probe can move safely.|safety clearance; clearance plane; clearance height|khoảng hở, khoảng an toàn|3||clear (adj)
collision|n|/kəˈlɪʒn/|an accident in which something hits something else|A {collision} can break a stylus or damage the probe head.|probe collision; avoid a collision; collision detection|sự va chạm|2||collide (v)
simulation|n|/ˌsɪmjuˈleɪʃn/|a model on a computer that shows what will happen|The {simulation} shows the probe path before the real run.|run a simulation; path simulation; computer simulation|sự mô phỏng|2||simulate (v)
offline|adj, adv|/ˌɔːfˈlaɪn/|(here) done on a computer, without using the real machine|With a CAD model, much of the programming can be done {offline}.|offline programming; work offline; offline simulation|ngoại tuyến (không dùng máy thật)|2||online (adj)
granite|n|/ˈɡrænɪt/|a very hard, heavy grey or pink stone|The CMM table is a heavy block of {granite}.|a granite table; granite plate; granite surface|đá granite|2||
scanning|n|/ˈskænɪŋ/|(here) measuring many points by moving the touching part of the machine along a surface without lifting it|{Scanning} gives thousands of points on a profile.|scanning probe; continuous scanning; scanning speed|quét (đo quét)|3||scan (v)
retract|v|/rɪˈtrækt/|to move back or pull back|After each touch, the probe {retracts} a short distance.|retract the probe; retract distance; retracted position|rút lui, lùi lại|3||retraction (n)
workpiece|n|/ˈwɜːrkpiːs/|a part that is being measured or made on a machine|Clean the {workpiece} and let it reach room temperature.|clamp the workpiece; workpiece alignment; workpiece temperature|phôi, chi tiết gia công|2||
`);

EI.reading({
  id: 'car-03', level: 'B1', job: 1, pass: 1, n: 54,
  title: 'Building a CMM Program',
  image: { q: 'coordinate measuring machine', auto: true },
  topic: 'engineering', era: 'today', year: null, region: 'Vietnam / Germany',
  predict: { q: 'Bước nào phải làm trước khi một chương trình CMM đo được bất kỳ kích thước nào?', o: ['Hiệu chuẩn đầu dò và dựng hệ tọa độ chi tiết', 'In báo cáo', 'Gửi kết quả cho khách hàng'] },
  targets: ['coordinate', 'probe', 'stylus', 'sphere', 'alignment', 'axis', 'nominal', 'clearance', 'collision', 'simulation', 'offline', 'granite', 'scanning', 'retract', 'workpiece'],
  text: [
    [
      ["A {coordinate} measuring machine, or CMM, is a simple idea built with great care.", "Máy đo tọa độ, hay CMM, là một ý tưởng đơn giản được chế tạo hết sức cẩn thận."],
      ["A small {probe} moves in three directions, X, Y and Z, and touches the part.", "Một đầu dò nhỏ di chuyển theo ba hướng X, Y và Z, và chạm vào chi tiết."],
      ["Each time it touches, the machine records the position of that point as three numbers.", "Mỗi lần chạm, máy ghi lại vị trí của điểm đó thành ba con số."],
      ["From many points, the software calculates circles, planes, cylinders and distances, and compares them with the drawing.", "Từ nhiều điểm, phần mềm tính ra đường tròn, mặt phẳng, hình trụ và khoảng cách, rồi so sánh với bản vẽ."],
      ["The machine stands on a heavy {granite} table, because {granite} is hard, does not move and changes size very little when it gets warmer or cooler.", "Máy đặt trên một bàn đá granite nặng, vì granite cứng, không xê dịch và rất ít thay đổi kích thước khi nóng lên hay nguội đi."]
    ],
    [
      ["The machine itself does not know what to measure.", "Bản thân máy không biết phải đo gì."],
      ["A person must write a program, which ZEISS CALYPSO calls a measurement plan, and that is the job of a metrology programmer.", "Một người phải viết chương trình, mà ZEISS CALYPSO gọi là measurement plan, và đó là công việc của lập trình viên đo lường."],
      ["The Samtec posting for this role describes it in one line: the person creates and edits measurement programs, and also trains other people to use the equipment.", "Tin tuyển dụng của Samtec cho vị trí này mô tả nó trong một dòng: người đó tạo và chỉnh sửa chương trình đo, và đào tạo người khác dùng thiết bị."],
      ["This text follows the main steps of building a CMM program in CALYPSO, from an empty screen to a report that people can trust.", "Bài này đi theo các bước chính để xây dựng một chương trình CMM trong CALYPSO, từ màn hình trống đến một báo cáo mà mọi người có thể tin."]
    ],
    [
      ["Step one is to understand the part before you touch the software.", "Bước một là hiểu chi tiết trước khi động vào phần mềm."],
      ["Read the drawing and the GD&T, find the datums, and ask what the part does when it is assembled.", "Đọc bản vẽ và GD&T, tìm các chuẩn, và hỏi chi tiết làm gì khi được lắp ráp."],
      ["Samtec’s posting calls this understanding the “print intent”, and it also mentions fixture requirements: how the {workpiece} will be held on the machine.", "Tin của Samtec gọi việc này là hiểu “ý đồ bản vẽ”, và còn nhắc đến yêu cầu đồ gá: chi tiết sẽ được giữ trên máy như thế nào."],
      ["A {workpiece} that moves during measurement gives results that nobody can repeat.", "Một chi tiết bị dịch chuyển trong lúc đo cho kết quả mà không ai lặp lại được."]
    ],
    [
      ["Step two is to choose and qualify the {stylus} system.", "Bước hai là chọn và hiệu chuẩn hệ đầu kim dò."],
      ["A {stylus} is a thin metal stick with a small ball at the end, often made of ruby.", "Đầu kim dò là một thanh kim loại mảnh có viên bi nhỏ ở đầu, thường làm bằng hồng ngọc."],
      ["Deep holes need a long {stylus}; side walls may need a {stylus} that points to the side.", "Lỗ sâu cần kim dò dài; thành bên có thể cần kim dò hướng sang ngang."],
      ["Before it can be used, each {stylus} must be qualified on a reference {sphere}, a very exact ball fixed on the table.", "Trước khi dùng, mỗi kim dò phải được hiệu chuẩn trên một khối cầu chuẩn, một viên bi rất chính xác gắn cố định trên bàn."],
      ["The machine touches the {sphere} from several directions and calculates the real size and position of the ball at the end of the {stylus}.", "Máy chạm vào khối cầu từ nhiều hướng và tính ra kích thước và vị trí thật của viên bi ở đầu kim dò."],
      ["ZEISS notes that worn, damaged or dirty {stylus} systems are a common cause of measurement error, so many measuring rooms check them every day.", "ZEISS lưu ý rằng hệ kim dò bị mòn, hỏng hay bẩn là nguồn sai số đo phổ biến, nên nhiều phòng đo kiểm tra chúng hằng ngày."]
    ],
    [
      ["Step three is the most important: the {alignment}.", "Bước ba là quan trọng nhất: hệ tọa độ chi tiết."],
      ["The machine has its own {coordinate} system, but the drawing uses the part’s datums.", "Máy có hệ tọa độ riêng, nhưng bản vẽ dùng các chuẩn của chi tiết."],
      ["The base {alignment} connects the two: for example, a plane on datum A fixes the Z {axis}, a line or a second feature on datum B fixes the rotation, and a point or a hole on datum C fixes the origin.", "Hệ tọa độ cơ sở nối hai hệ này lại: ví dụ, một mặt phẳng trên chuẩn A cố định trục Z, một đường hay một yếu tố thứ hai trên chuẩn B cố định góc xoay, và một điểm hay một lỗ trên chuẩn C cố định gốc tọa độ."],
      ["When the part is placed in a new position, CALYPSO uses the base {alignment} to find it again.", "Khi chi tiết được đặt ở vị trí mới, CALYPSO dùng hệ tọa độ cơ sở để tìm lại nó."],
      ["Sometimes a second {alignment} is needed for one area of the part, and for curved plastic parts a best-fit {alignment} may match the measured surface to the CAD model.", "Đôi khi cần một hệ tọa độ phụ cho một vùng của chi tiết, và với chi tiết nhựa cong, hệ tọa độ best-fit có thể khớp bề mặt đo được với mô hình CAD."],
      ["ZEISS warns that {alignment} errors create the same mistake across the whole inspection plan, which is why a wrong {axis} can ruin hundreds of results at once.", "ZEISS cảnh báo rằng lỗi hệ tọa độ tạo ra cùng một sai sót trên toàn bộ kế hoạch đo, đó là lý do một trục sai có thể làm hỏng hàng trăm kết quả cùng lúc."]
    ]
    ,
    [
      ["Step four is to create the features and characteristics.", "Bước bốn là tạo các yếu tố và đặc tính đo."],
      ["With a CAD model, you can click on a hole or a face, and CALYPSO creates the feature with its {nominal} position and size.", "Với mô hình CAD, bạn có thể bấm vào một lỗ hay một mặt, và CALYPSO tạo yếu tố đó với vị trí và kích thước danh nghĩa."],
      ["The {nominal} value is the exact number on the drawing; the tolerance tells you how far the real part may be from it.", "Giá trị danh nghĩa là con số chính xác trên bản vẽ; dung sai cho biết chi tiết thật được phép lệch khỏi nó bao xa."],
      ["Each {coordinate} of a feature is compared with the CAD model.", "Mỗi tọa độ của một yếu tố được so với mô hình CAD."],
      ["Then you add characteristics, such as diameter, position, flatness or profile, and connect each one to the right datums.", "Sau đó bạn thêm các đặc tính, như đường kính, vị trí, độ phẳng hay biên dạng, và gắn mỗi đặc tính với đúng các chuẩn."],
      ["Because most of this work happens on the computer, it is often called {offline} programming.", "Vì phần lớn việc này diễn ra trên máy tính, nó thường được gọi là lập trình ngoại tuyến."],
      ["{Offline} work saves machine time, so production parts can be measured while a new program is being written.", "Làm ngoại tuyến tiết kiệm thời gian máy, nên chi tiết sản xuất vẫn được đo trong khi một chương trình mới đang được viết."]
    ],
    [
      ["Step five is the path: how the {probe} moves between points.", "Bước năm là đường đi: đầu dò di chuyển giữa các điểm như thế nào."],
      ["For each touch, the {probe} moves near the surface, slows down, touches, and then {retracts=retract} a short distance before it moves on.", "Với mỗi lần chạm, đầu dò di chuyển đến gần bề mặt, chậm lại, chạm, rồi lùi lại một đoạn ngắn trước khi đi tiếp."],
      ["If it does not {retract} far enough, it may pull along the surface or hit a wall.", "Nếu nó không lùi đủ xa, nó có thể kéo lê trên bề mặt hoặc đâm vào thành."],
      ["Between features, the program needs safe {clearance}: a height or a plane above the part where the {probe} can travel without hitting anything.", "Giữa các yếu tố, chương trình cần khoảng an toàn: một độ cao hay một mặt phẳng phía trên chi tiết, nơi đầu dò di chuyển mà không đâm vào gì."],
      ["Too little {clearance} causes a {collision}; too much {clearance} wastes time on every run.", "Khoảng an toàn quá nhỏ gây va chạm; quá lớn thì tốn thời gian ở mỗi lần chạy."],
      ["A {collision} can break a {stylus} in a second, so experienced programmers think about the path as carefully as about the results.", "Một va chạm có thể làm gãy kim dò trong một giây, nên lập trình viên có kinh nghiệm nghĩ về đường đi cẩn thận như nghĩ về kết quả."]
    ],
    [
      ["Before the first real run, use the {simulation}.", "Trước lần chạy thật đầu tiên, hãy dùng mô phỏng."],
      ["The {simulation} shows the model of the machine, the part and the {probe} moving along the planned path, so you can see a possible {collision} on the screen instead of on the {granite}.", "Mô phỏng hiển thị mô hình máy, chi tiết và đầu dò di chuyển theo đường đã lập, nên bạn có thể thấy một va chạm có thể xảy ra trên màn hình thay vì trên bàn đá."],
      ["Some features, such as profiles of curved surfaces, are better measured by {scanning}.", "Một số yếu tố, như biên dạng của bề mặt cong, nên được đo bằng cách quét."],
      ["In {scanning}, the {probe} stays on the surface and collects many points per second, which gives a much better picture of the shape than a few single touches.", "Khi quét, đầu dò bám trên bề mặt và thu nhiều điểm mỗi giây, cho hình ảnh về hình dạng tốt hơn nhiều so với vài lần chạm đơn."],
      ["{Scanning} is slower per feature, so a good program uses it only where the drawing needs it.", "Quét chậm hơn cho mỗi yếu tố, nên một chương trình tốt chỉ dùng nó ở nơi bản vẽ cần."]
    ],
    [
      ["The last step is the prove-out.", "Bước cuối là chạy thử để xác nhận chương trình."],
      ["Run the program slowly on a real {workpiece}, with your hand near the red stop button, and watch every move.", "Chạy chương trình chậm trên một chi tiết thật, tay đặt gần nút dừng màu đỏ, và quan sát mọi chuyển động."],
      ["Then check the results: do they make sense, and do they agree with a hand gauge or with a second measurement?", "Rồi kiểm tra kết quả: chúng có hợp lý không, và có khớp với dụng cụ đo cầm tay hay với một lần đo thứ hai không?"],
      ["Measure the same part several times to see whether the program repeats well.", "Đo cùng một chi tiết nhiều lần để xem chương trình có lặp lại tốt không."],
      ["Samtec’s posting asks the programmer to complete capability tests for new programs, which usually means a repeatability study or a Gage R&R.", "Tin của Samtec yêu cầu lập trình viên hoàn thành phép thử năng lực cho chương trình mới, thường là một nghiên cứu độ lặp lại hoặc Gage R&R."],
      ["Only after that should the program be released to operators.", "Chỉ sau đó chương trình mới nên được phát hành cho người vận hành."]
    ],
    [
      ["Finally, remember that a CMM program is a document that other people will use for years.", "Cuối cùng, hãy nhớ rằng một chương trình CMM là một tài liệu mà người khác sẽ dùng trong nhiều năm."],
      ["Give features clear names, keep a sensible order, write short notes where something is unusual, and save the right drawing revision with it.", "Đặt tên yếu tố rõ ràng, giữ thứ tự hợp lý, viết ghi chú ngắn ở chỗ bất thường, và lưu kèm đúng phiên bản bản vẽ."],
      ["A good program is not the one with the most features; it is the one that a new technician can run safely and that gives the same result tomorrow as today.", "Một chương trình tốt không phải là chương trình có nhiều yếu tố nhất; nó là chương trình mà một kỹ thuật viên mới có thể chạy an toàn và cho kết quả ngày mai giống hôm nay."]
    ]
  ],
  gloss: { stylus: 'kim dò', sensible: 'hợp lý', stable: 'ổn định', temperature: 'nhiệt độ', records: 'ghi lại', calculates: 'tính toán', planes: 'mặt phẳng', plane: 'mặt phẳng', cylinders: 'hình trụ', metrology: 'đo lường', programmer: 'lập trình viên', programmers: 'lập trình viên', posting: 'tin tuyển dụng', role: 'vị trí', equipment: 'thiết bị', datums: 'chuẩn', datum: 'chuẩn', assembled: 'được lắp ráp', intent: 'ý đồ', fixture: 'đồ gá', ruby: 'hồng ngọc', sideways: 'sang ngang', qualify: 'hiệu chuẩn (đầu dò)', qualified: 'được hiệu chuẩn', worn: 'bị mòn', labs: 'phòng thí nghiệm, phòng đo', rotation: 'sự xoay', origin: 'gốc tọa độ', secondary: 'phụ', curved: 'cong', inspection: 'kiểm tra', features: 'yếu tố hình học', feature: 'yếu tố hình học', characteristics: 'đặc tính (cần đo)', tolerance: 'dung sai', diameter: 'đường kính', flatness: 'độ phẳng', profile: 'biên dạng', profiles: 'biên dạng', production: 'sản xuất', drag: 'kéo lê', experienced: 'có kinh nghiệm', 'prove-out': 'chạy thử xác nhận', emergency: 'khẩn cấp', gauge: 'dụng cụ đo', repeatability: 'độ lặp lại', capability: 'năng lực', operators: 'người vận hành', released: 'được phát hành', document: 'tài liệu', logical: 'hợp lý', comments: 'chú thích', revision: 'phiên bản', technician: 'kỹ thuật viên', measurement: 'phép đo' },
  grammar: [['passive-tenses', 'each stylus must be qualified on a reference sphere'], ['relative-non-defining', 'a program, which ZEISS CALYPSO calls a measurement plan'], ['first-conditional', 'If it does not retract far enough, it may pull along the surface'], ['too-enough', 'Too little clearance causes a collision'], ['modals-obligation', 'A person must write a program']],
  practiceNote: 'Bài Career 3: xây dựng chương trình CMM trong ZEISS CALYPSO. 15 từ mới về máy đo tọa độ. Câu hiểu bài hỏi thứ tự các bước (hiểu bản vẽ → hiệu chuẩn kim dò → hệ tọa độ → yếu tố và đặc tính → đường đi → mô phỏng → chạy thử và phép thử năng lực); ngữ pháp chính là bị động với nhiều thì và động từ khuyết thiếu.',
  practice: [
    { t: 'mc', k: 'c:granite', q: 'Why does a CMM stand on a granite table?', o: [['Granite is hard, does not move and changes size very little with heat.', 'Đúng: đoạn 1.'], ['Granite is cheap and light, so the machine can be moved easily.', 'Sai: granite nặng.'], ['Granite is a good electric conductor.', 'Sai: bài không nói vậy.']], a: 0, why: 'Ổn định nhiệt.', ref: 'because granite is hard, does not move and changes size very little' },
    { t: 'mc', k: 'c:plan', q: 'What does ZEISS CALYPSO call a CMM program?', o: [['A measurement plan', 'Đúng: đoạn 2.'], ['A drawing', 'Sai: bài không nói vậy.'], ['A fixture', 'Sai: đồ gá là thứ giữ chi tiết.']], a: 0, why: 'Thuật ngữ của CALYPSO.', ref: 'which ZEISS CALYPSO calls a measurement plan' },
    { t: 'mc', k: 'c:step1', q: 'What is step one?', o: [['Understand the part, the drawing and the print intent before using the software', 'Đúng: đoạn 3.'], ['Run the program fast', 'Sai: bài không nói vậy.'], ['Print a report from an older part and use the same numbers for the new part', 'Sai: đó là bước sau.']], a: 0, why: 'Hiểu ý đồ bản vẽ và yêu cầu đồ gá.', ref: 'Step one is to understand the part before you touch the software' },
    { t: 'mc', k: 'c:sphere', q: 'What is the reference sphere used for?', o: [['To qualify each stylus: find the real size and position of its ball', 'Đúng: đoạn 4.'], ['To hold the part in the same place on the table during the whole program', 'Sai: đó là việc của đồ gá.'], ['To clean the probe', 'Sai: bài không nói vậy.']], a: 0, why: 'Hiệu chuẩn kim dò.', ref: 'each stylus must be qualified on a reference sphere' },
    { t: 'mc', k: 'c:alignment', q: 'In the example, what does a plane on datum A fix?', o: [['The Z axis', 'Đúng: đoạn 5.'], ['The origin', 'Chưa đúng ở đây: điểm/lỗ trên chuẩn C cố định gốc.'], ['The rotation', 'Chưa đúng ở đây: chuẩn B cố định góc xoay.']], a: 0, why: 'A → trục Z, B → xoay, C → gốc.', ref: 'a plane on datum A fixes the Z axis' },
    { t: 'mc', k: 'c:error', q: 'Why are alignment errors so dangerous?', o: [['They create the same mistake across the whole inspection plan.', 'Đúng: đoạn 5.'], ['They break the stylus.', 'Chưa đúng ở đây: va chạm mới làm gãy kim.'], ['They make the machine slower and the report much longer.', 'Sai: bài không nói vậy.']], a: 0, why: 'Một trục sai → hàng trăm kết quả sai.', ref: 'alignment errors create the same mistake across the whole inspection plan' },
    { t: 'mc', k: 'c:clearance', q: 'What happens with too much clearance?', o: [['It wastes time on every run.', 'Đúng: đoạn 7.'], ['It causes a collision.', 'Chưa đúng ở đây: đó là khi khoảng an toàn quá nhỏ.'], ['It changes the nominal value.', 'Sai: bài không nói vậy.']], a: 0, why: 'Cân bằng an toàn và thời gian.', ref: 'too much clearance wastes time on every run' },
    { t: 'mc', k: 'c:scanning', q: 'When should a program use scanning?', o: [['Only where the drawing needs it, for example profiles of curved surfaces', 'Đúng: đoạn 8.'], ['For every feature of every part, because scanning always gives a better result', 'Sai: quét chậm hơn.'], ['Never', 'Sai ngược.']], a: 0, why: 'Quét cho hình dạng tốt hơn nhưng chậm hơn.', ref: 'a good program uses it only where the drawing needs it' },
    { t: 'mc', k: 'c:tf', q: 'True or false? “A new program can be released before any capability test.”', o: [['True', 'Sai: chỉ phát hành sau chạy thử và phép thử năng lực.'], ['False', 'Đúng: đoạn 9.']], a: 1, why: 'Prove-out rồi mới release.', ref: 'Only after that should the program be released to operators' },
    { t: 'order', k: 'c:sequence', a: 'Before the first real run, use the simulation.', why: 'Câu mệnh lệnh.', ref: 'Before the first real run, use the simulation' },
    { t: 'dict', k: 'c:listen', a: 'The machine itself does not know what to measure.', why: 'itself nhấn mạnh chủ ngữ.' }
  ],
  extra: [
    { t: 'mc', k: 'w:retract', q: 'After each touch, the probe ______ a short distance.', o: [['retracts', 'Đúng: retract = lùi lại.'], ['retract', 'Sai dạng: chủ ngữ số ít cần -s.'], ['rotation', 'Sai từ loại: danh từ.']], a: 0, why: 'Hiện tại đơn, ngôi thứ ba số ít.', ref: 'and then retracts a short distance' },
    { t: 'mc', k: 'w:nominal', q: 'The ______ value is the exact number on the drawing.', o: [['nominal', 'Đúng: giá trị danh nghĩa.'], ['normal', 'Sai nghĩa: bình thường.'], ['minimal', 'Sai nghĩa: tối thiểu.']], a: 0, why: 'nominal value.', ref: 'The nominal value is the exact number on the drawing' },
    { t: 'mc', k: 'w:offline', q: 'Most of this work happens on the computer, so it is called ______ programming.', o: [['offline', 'Đúng: ngoại tuyến, không dùng máy thật.'], ['online', 'Sai ngược.'], ['outline', 'Sai nghĩa: dàn ý.']], a: 0, why: 'offline programming.', ref: 'it is often called offline programming' },
    { t: 'gap', k: 'w:collision', q: 'A ______ can break a stylus in a second. (an accident when one thing hits another)', a: ['collision'], why: 'collision = va chạm.', ref: 'A collision can break a stylus in a second' },
    { t: 'match', k: 'w:set-car-03', q: 'Match the words with their meanings.', pairs: [['stylus', 'a thin rod with a small ball at the end'], ['clearance', 'free space so two things do not touch'], ['simulation', 'a computer model that shows what will happen'], ['workpiece', 'a part that is being measured or made']], why: 'stylus = kim dò; clearance = khoảng an toàn; simulation = mô phỏng; workpiece = chi tiết.' },
    { t: 'mc', k: 'g:passive-tenses', q: 'Before it can be used, each stylus must ______ on a reference sphere.', o: [['be qualified', 'Đúng: bị động sau động từ khuyết thiếu: must be + V3.'], ['qualify', 'Sai: chủ ngữ stylus không tự hiệu chuẩn.'], ['been qualified', 'Sai dạng: thiếu be.']], a: 0, why: 'must + be + V3.', ref: 'each stylus must be qualified' },
    { t: 'error', k: 'g:passive-tenses', q: 'Production parts can be measure while a new program is written.', wrong: 'measure', fix: 'measured', why: 'can be + V3.' }
  ],
  write: { vi: 'Viết 4–5 câu mô tả cách bạn viết một chương trình CMM cho một chi tiết thật ở chỗ làm: chọn kim dò, dựng hệ tọa độ (chuẩn A/B/C), đường đi an toàn, chạy thử. Dùng ít nhất hai câu bị động.', use: ['alignment', 'stylus', 'clearance', 'simulation'], model: 'First, the drawing and the datums are checked. A long stylus is qualified on the reference sphere because the holes are deep. The base alignment is built from datum A (top face), B (two holes) and C (one slot). A clearance plane is set 20 mm above the part, and the path is checked in the simulation. Finally, the program is run slowly on a real part.' },
  fact: { card: 'Các bước xây chương trình CMM (CALYPSO gọi là measurement plan): hiểu bản vẽ và ý đồ thiết kế → chọn và hiệu chuẩn hệ kim dò trên khối cầu chuẩn → dựng hệ tọa độ cơ sở từ các chuẩn → tạo yếu tố và đặc tính từ CAD (ngoại tuyến) → đường đi có khoảng an toàn → mô phỏng → chạy thử, kiểm tra độ lặp lại/Gage R&R → phát hành.', bonus: 'ZEISS notes that daily checks may include probe qualification and reference sphere verification, to find drift or setup problems before they affect production decisions.', bonusSrc: 'ZEISS Metrology — Reducing inspection uncertainty' },
  sources: [
    { t: 'ZEISS Metrology — Reducing inspection uncertainty (CMM)', u: 'https://www.zeiss.com/metrology/us/explore/topics/reducing-cmm-inspection-errors.html' },
    { t: 'ZEISS CALYPSO manual (Quality Forum): stylus system, base alignment, CAD window', u: 'https://qualityforum.zeiss.com/migration/images/822_02091c7d657b30f92a37618b16f911aa.pdf' },
    { t: 'ZEISS — Stylus System Qualification Procedures (reference sphere)', u: 'https://qualityforum.zeiss.com/migration/images/2040_07bc0e2a4f8e7e78bc329efb88afaf99.pdf' },
    { t: 'ZEISS CALYPSO Tip — Stylus Qualification Methods', u: 'https://qualityforum.zeiss.com/migration/images/164_e60c4a8c7f44565079dc08954f3650fc.pdf' },
    { t: 'Samtec — Metrology Programmer job posting (NSBE Career Center)', u: 'https://careers.nsbe.org/job/metrology-programmer/83361864/' }
  ],
  note: 'Bài Career: giải thích quy trình kỹ thuật, không phải chuyện kể. ZEISS (kết quả tìm kiếm): có thể giảm độ không đảm bảo đo bằng hiệu chuẩn, kiểm soát môi trường, đồ gá, hiệu chuẩn đầu dò và chiến lược đo; kiểm tra hằng ngày gồm hiệu chuẩn đầu dò, kiểm tra khối cầu chuẩn; lỗi hiệu chuẩn đầu dò khi hệ kim dò mòn, hỏng, bẩn; lỗi hệ tọa độ gây sai số hệ thống trên toàn bộ kế hoạch đo. Tài liệu CALYPSO (Quality Forum): measurement plan, CAD window, stylus system, base/start alignment, Gaussian best fit, mô phỏng measurement plan, quy trình xác định vị trí khối cầu chuẩn trước khi hiệu chuẩn; CALYPSO nhận dạng yếu tố khi chạm; nhập dữ liệu CAD để tạo chương trình. Samtec (NSBE): tạo và chỉnh chương trình đo, hiểu print intent và yêu cầu đồ gá, hoàn thành phép thử năng lực cho chương trình mới, đào tạo người vận hành. CV: tự lập trình CALYPSO từ bản vẽ và CAD 3D, base/secondary/best-fit alignment, chọn đầu dò. Kiến thức phổ thông (chưa mở nguồn riêng): bàn đá granite ổn định nhiệt; bi kim dò thường bằng hồng ngọc; ví dụ chuẩn A/B/C cố định trục Z, góc xoay, gốc; đầu dò chạm rồi lùi lại; mặt phẳng an toàn; quét thu nhiều điểm mỗi giây; chạy thử chậm với tay gần nút dừng khẩn cấp; đặt tên và chú thích chương trình. Lời khuyên là nhận xét của bài viết.',
  verified: '2026-12-03'
});
