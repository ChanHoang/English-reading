/* A2 grammar path. Each lesson is finished in one sitting. Examples marked with a reading id come from that story.
   Question types: mc (every option has its own explanation), gap, error, order, write (rewrite with a model). */
EI.grammar({ id: 'past-simple', n: 1, level: 'A2', title: 'Past simple', vi: 'Thì quá khứ đơn', mins: 9,
  use: ['Việc đã xảy ra và đã kết thúc ở một thời điểm trong quá khứ (in 1945, yesterday, two years ago).', 'Chuỗi hành động nối tiếp nhau khi kể chuyện.', 'Tiếng Việt dùng “đã” hoặc không dùng gì; tiếng Anh bắt buộc phải đổi dạng động từ.'],
  forms: [
    ['Affirmative', 'S + V-ed / V2', 'Stookey noticed something strange. The plate fell to the floor.', 'Khẳng định: động từ có quy tắc thêm -ed; bất quy tắc phải học thuộc (fall → fell).'],
    ['Negative', 'S + did not (didn’t) + V', 'He did not plan this discovery.', 'Phủ định: did not + động từ nguyên mẫu. Chỉ “did” mang dấu quá khứ.'],
    ['Yes/No question', 'Did + S + V?', 'Did the plan succeed? — Yes, it did. / No, it didn’t.', 'Câu hỏi Yes/No: Did đứng đầu, động từ về nguyên mẫu.'],
    ['Wh- question', 'Wh- + did + S + V?', 'Why did the British move their ships?', 'Câu hỏi Wh-: từ hỏi + did + chủ ngữ + V. Hỏi về chủ ngữ thì không dùng did: Who built the Turtle?'],
    ['be', 'was / were (not)', 'The plate was white. The two men were safe.', 'Động từ be không dùng did: was not, were not; Was it…? Were they…?']
  ],
  ex: [['The king did not agree.', 'Nhà vua không đồng ý.', 'a2-p1-02'], ['He opened the door, and he was surprised.', 'Ông mở cửa lò và ngạc nhiên.', 'a2-p1-01'], ['Why did the windows break?', 'Vì sao các cửa sổ vỡ?', 'a2-p1-09'], ['He knocked, and the message went away.', 'Anh gõ, và thông báo biến mất.', 'a2-p1-07']],
  errors: [['He did not went home.', 'He did not go home.', 'Sau did not / Did…? luôn là động từ nguyên mẫu.'], ['Yesterday I go to the factory.', 'Yesterday I went to the factory.', 'Có mốc thời gian quá khứ thì động từ phải ở dạng quá khứ; tiếng Việt không đổi động từ nên rất dễ quên.'], ['Did he was at work?', 'Was he at work?', 'Với be, đảo was/were lên đầu; không dùng did.']],
  note: '7 câu: bốn dạng câu, động từ bất quy tắc và động từ be — chủ điểm rộng và là thì dùng nhiều nhất trong các bài đọc.',
  q: [
    { t: 'mc', q: 'The men on the ship ______ about the small boat.', o: [['did not know', 'Đúng: phủ định quá khứ = did not + V nguyên mẫu; chỉ did mang dấu quá khứ.'], ['did not knew', 'Sai: quá khứ đã nằm ở did, nên động từ sau did not phải về nguyên mẫu (know), không dùng V2.'], ['not knew', 'Sai: tiếng Anh không đặt not thẳng trước động từ thường; cần trợ động từ did. Lỗi hay gặp vì tiếng Việt chỉ cần thêm “không”.']], a: 0 },
    { t: 'gap', q: 'Caillié ______ (leave) home at the age of sixteen.', a: 'left', why: 'leave – left – left (bất quy tắc).' },
    { t: 'mc', q: '______ the experiment work yesterday?', o: [['Did', 'Đúng: câu hỏi Yes/No ở quá khứ với động từ thường: Did + S + V nguyên mẫu (work).'], ['Was', 'Sai: was đi với tính từ, danh từ hoặc V-ing (Was it working?); với động từ thường ở dạng nguyên mẫu phải dùng Did.'], ['Does', 'Sai thì: does là hiện tại; “yesterday” cho thấy câu hỏi về quá khứ → Did.']], a: 0 },
    { t: 'error', q: 'When did the family opened the factory?', wrong: 'opened', fix: 'open', why: 'Trong câu hỏi đã có did, động từ chính về nguyên mẫu: When did the family open…?' },
    { t: 'order', a: 'Why did the windows fall from the tower?', why: 'Wh- + did + S + V + tân ngữ.' },
    { t: 'mc', q: 'Who ______ the new drug?', o: [['discovered', 'Đúng: Who là CHỦ NGỮ (ai khám phá) → không cần did, dùng thẳng V2 như câu khẳng định.'], ['did discovered', 'Sai: did không bao giờ đi cùng V2; và khi Who là chủ ngữ thì không cần did.'], ['discover', 'Sai: chuyện năm 1943 cần quá khứ discovered; “Who discover” sai cả thì lẫn ngôi.']], a: 0 },
    { t: 'write', q: 'Make it negative: “The oven was cold.”', model: 'The oven was not cold.', why: 'Với be: was/were + not. Không dùng did.', okLabel: 'Mine matches', badLabel: 'Mine was different' }
  ] });

EI.grammar({ id: 'past-continuous', n: 2, level: 'A2', title: 'Past continuous', vi: 'Thì quá khứ tiếp diễn', mins: 7,
  use: ['Việc đang diễn ra tại một thời điểm trong quá khứ.', 'Việc đang diễn ra (nền) thì có một việc ngắn xen vào (quá khứ đơn), thường nối bằng when hoặc while.'],
  forms: [
    ['Affirmative', 'S + was / were + V-ing', 'Stookey was testing a new glass.', 'I/he/she/it + was; you/we/they + were.'],
    ['Negative', 'S + was / were + not + V-ing', 'The oven was not working well.', 'Phủ định: thêm not sau was/were.'],
    ['Yes/No question', 'Was / Were + S + V-ing?', 'Was the wind blowing that night? — Yes, it was.', 'Đảo was/were lên đầu câu.'],
    ['Wh- question', 'Wh- + was / were + S + V-ing?', 'What was Stookey doing when the plate fell?', 'Từ hỏi + was/were + chủ ngữ + V-ing.']
  ],
  ex: [['On February 5, 1971, two men were flying around the Moon in a small spaceship called Antares.', 'Ngày 5 tháng 2 năm 1971, hai người đang bay quanh Mặt Trăng trong một con tàu nhỏ tên là Antares.', 'a2-p1-07'], ['It was a December night in 1951, and Eugene Aserinsky was working late at the University of Chicago.', 'Đó là một đêm tháng 12 năm 1951, và Eugene Aserinsky đang làm việc khuya ở Đại học Chicago.', 'a2-p1-10'], ['When their eyes were not moving, they normally had no story to tell.', 'Khi mắt không cử động, họ thường không có chuyện gì để kể.', 'a2-p1-10']],
  errors: [['He standing next to the machine.', 'He was standing next to the machine.', 'Không được bỏ was/were. Tiếng Việt chỉ cần “đang” nên hay quên.'], ['I was knowing the answer.', 'I knew the answer.', 'Động từ chỉ trạng thái (know, want, like, own, exist) không dùng thì tiếp diễn.']],
  note: '5 câu: bốn dạng câu và một câu về động từ trạng thái.',
  q: [
    { t: 'mc', q: 'A small spaceship ______ around the Moon.', o: [['was flying', 'Đúng: việc đang diễn ra tại một lúc trong quá khứ → was + V-ing; chủ ngữ số ít dùng was.'], ['were flying', 'Sai: a small spaceship là số ít → was; were dùng cho you, we, they và danh từ số nhiều.'], ['was fly', 'Sai: thì tiếp diễn cần V-ing sau was; “was fly” thiếu -ing.']], a: 0 },
    { t: 'gap', q: 'Shepard and Mitchell ______ (sit) in front of a big button.', a: 'were sitting', why: 'hai người + were + V-ing; sit → sitting (gấp đôi t).' },
    { t: 'order', a: 'What was Stookey doing when the plate fell?', why: 'Wh- + was + S + V-ing + when + quá khứ đơn.' },
    { t: 'error', q: 'Caillié was owning only one camel.', wrong: 'owning', fix: 'owned (Caillié owned…)', why: 'own là động từ trạng thái, không dùng thì tiếp diễn.', head2: 'One word makes this sentence wrong. Tap it.' },
    { t: 'mc', q: '______ the engineers looking for a solution?', o: [['Were', 'Đúng: câu hỏi quá khứ tiếp diễn: Was/Were + S + V-ing; the engineers số nhiều → Were.'], ['Was', 'Sai: chủ ngữ the engineers là số nhiều → Were.'], ['Did', 'Sai: có V-ing (looking) thì trợ động từ phải là was/were; did đi với V nguyên mẫu (Did they look…?).']], a: 0 }
  ] });

EI.grammar({ id: 'past-simple-vs-continuous', n: 3, level: 'A2', title: 'Past simple or past continuous?', vi: 'So sánh: quá khứ đơn và quá khứ tiếp diễn', mins: 6,
  use: ['Quá khứ tiếp diễn = việc dài, đang dở, làm nền. Quá khứ đơn = việc ngắn, trọn vẹn, xen vào hoặc nối tiếp.', 'when + quá khứ đơn (việc ngắn); while + quá khứ tiếp diễn (việc dài).', 'Hai việc quá khứ đơn liền nhau = việc này xong rồi mới đến việc kia.'],
  forms: [
    ['Background + event', 'was/were + V-ing … when + V2', 'Stookey was taking the plate out when it fell.', 'Đang lấy ra (nền) thì rơi (sự kiện).'],
    ['Event during', 'while + was/were + V-ing, … V2', 'While the men were flying around the Moon, the engineers looked for a solution.', 'Trong lúc hai ông đang bay quanh Mặt Trăng, các kỹ sư tìm giải pháp.'],
    ['One after another', 'V2 … and (then) V2', 'He opened the oven and saw a white plate.', 'Mở lò, rồi thấy: hai việc nối tiếp.']
  ],
  ex: [['Stookey was taking the plate out of the oven with a long metal tool when it fell to the floor.', 'Stookey đang lấy tấm kính ra khỏi lò bằng một dụng cụ kim loại dài thì nó rơi xuống sàn.', 'a2-p1-01'], ['In October, British guns sank the boat that was carrying it along the coast.', 'Tháng 10, súng của Anh bắn chìm chiếc thuyền đang chở nó dọc bờ.', 'a2-p1-02']],
  errors: [['When I was arriving, he cooked.', 'When I arrived, he was cooking.', 'Việc ngắn (arrive) ở quá khứ đơn; việc đang dở (cook) ở quá khứ tiếp diễn.'], ['While he walked, he was finding a pen.', 'While he was walking, he found a pen.', 'Sau while thường là việc dài (tiếp diễn).']],
  note: '4 câu: bài so sánh, mỗi câu buộc phải chọn giữa hai thì trong cùng một tình huống.',
  q: [
    { t: 'mc', q: 'When the message came back, the two men ______ around the Moon.', o: [['were flying', 'Đúng: việc đang diễn ra (bay vòng quanh) khi một việc ngắn xen vào (tin báo hiện lại) → quá khứ tiếp diễn.'], ['flew', 'Chưa đúng ở đây: hai động từ quá khứ đơn nối bằng when thường hiểu là việc này xảy ra SAU việc kia, như thể tin báo hiện lại rồi họ mới bắt đầu bay.'], ['are flying', 'Sai thì: câu kể quá khứ (came back), không dùng hiện tại tiếp diễn.']], a: 0 },
    { t: 'mc', q: 'Stookey opened the oven and ______ a white plate.', o: [['saw', 'Đúng: hai việc ngắn nối tiếp nhau (mở lò rồi thấy) → cả hai ở quá khứ đơn.'], ['was seeing', 'Sai: see (nhìn thấy) là động từ chỉ nhận thức, thường không dùng tiếp diễn; và “thấy” xảy ra ngay, không kéo dài.'], ['sees', 'Sai thì: opened ở quá khứ, động từ nối bằng and cũng phải ở quá khứ.']], a: 0 },
    { t: 'gap', q: 'While each singer ______ (watch) the video, a machine looked at the brain.', a: 'was watching', why: 'while + was/were + V-ing cho việc dài làm nền.' },
    { t: 'write', q: 'Join the two sentences with “when”: “Stookey was carrying the plate. It fell to the floor.”', model: 'Stookey was carrying the plate when it fell to the floor.', why: 'Nền (was carrying) + when + sự kiện (fell).', okLabel: 'Mine matches', badLabel: 'Mine was different' }
  ] });

EI.grammar({ id: 'comparatives', n: 4, level: 'A2', title: 'Comparatives and superlatives', vi: 'So sánh hơn và so sánh nhất', mins: 7,
  use: ['So sánh hơn: so hai người/vật — adj-er + than, hoặc more + adj + than.', 'So sánh nhất: một trong cả nhóm — the + adj-est, hoặc the most + adj.', 'Tính từ một âm tiết (và hai âm tiết kết thúc bằng -y): -er/-est. Tính từ dài: more/most.'],
  forms: [
    ['Short adjective', 'adj-er + than / the adj-est', 'longer than two buses · the biggest animal', 'big → bigger → the biggest (gấp đôi phụ âm); large → larger (chỉ thêm r); easy → easier.'],
    ['Long adjective', 'more + adj + than / the most + adj', 'more dangerous than before · the most famous city', 'Hai âm tiết trở lên (không kết thúc bằng -y).'],
    ['Irregular', 'good → better → the best; bad → worse → the worst', 'Thin skin shows color better than thick skin.', 'Phải học thuộc. far → farther/further.'],
    ['Adverb', 'more + adverb + than', 'Young people blush more easily.', 'Trạng từ đuôi -ly dùng more/most.']
  ],
  ex: [['It is longer than two buses, but we know very little about it.', 'Nó dài hơn hai chiếc xe buýt, nhưng ta biết rất ít về nó.', 'a2-p1-03'], ['The new material was hard, and its weight was lower than the weight of aluminum.', 'Vật liệu mới cứng, và trọng lượng của nó thấp hơn trọng lượng của nhôm.', 'a2-p1-01'], ['The blue whale is the biggest animal that has ever lived.', 'Cá voi xanh là loài động vật lớn nhất từng sống.', 'a2-p1-03']],
  errors: [['more bigger than', 'bigger than', 'Không dùng more cùng với -er.'], ['He is taller that me.', 'He is taller than me.', 'So sánh hơn đi với than, không phải that.'], ['the most big city', 'the biggest city', 'Tính từ ngắn dùng -est.']],
  note: '5 câu: ngắn/dài, bất quy tắc, và lỗi “more + -er”.',
  q: [
    { t: 'mc', q: 'A blue whale is ______ two buses.', o: [['longer than', 'Đúng: long (một âm tiết) → longer + than.'], ['more long than', 'Sai: tính từ một âm tiết thêm -er, không dùng more.'], ['longest than', 'Sai: -est là so sánh nhất (đi với the), không đi với than.']], a: 0 },
    { t: 'gap', q: 'The mirror was ______ (beautiful) than the black wood.', a: 'more beautiful', why: 'Tính từ dài: more + adj + than.' },
    { t: 'mc', q: 'The blue whale is ______ animal in the world.', o: [['the biggest', 'Đúng: so với cả thế giới → so sánh nhất: the + adj-est; big → biggest (gấp đôi g).'], ['the bigger', 'Sai: so sánh hơn chỉ dùng khi so hai thứ (bigger than); “in the world” là so với tất cả.'], ['most big', 'Sai: big là tính từ một âm tiết → biggest, và so sánh nhất cần the.']], a: 0 },
    { t: 'error', q: 'Thin skin shows color more better than thick skin.', wrong: 'more', fix: '(bỏ more) better than', why: 'better đã là so sánh hơn của well/good; không thêm more.' },
    { t: 'write', q: 'Compare them with “heavy”: “The heart of a blue whale: 180 kg. The heart of a human: 300 g.”', model: 'The heart of a blue whale is heavier than the heart of a human.', why: 'heavy → heavier (y → i + er) + than.', okLabel: 'Mine matches', badLabel: 'Mine was different' }
  ] });

EI.grammar({ id: 'modals-obligation', n: 5, level: 'A2', title: 'have to, had to, could', vi: 'Bắt buộc và khả năng: have to, must, had to, could', mins: 7,
  use: ['have to / must + V: bắt buộc ở hiện tại. Quá khứ của cả hai là had to.', 'do not have to = không cần phải (không bắt buộc). must not = cấm, không được phép. Hai nghĩa khác hẳn nhau.', 'can → could: khả năng trong quá khứ. Sau các từ này luôn là động từ nguyên mẫu, không có to (trừ have to).'],
  forms: [
    ['Obligation now', 'S + have to / has to / must + V', 'A pilot has to be careful.', 'he/she/it + has to.'],
    ['Obligation in the past', 'S + had to + V', 'Caillié had to learn Arabic.', 'had to dùng cho mọi ngôi.'],
    ['Not necessary', 'S + do/does/did not have to + V', 'The pilots did not have to use the button.', 'Không cần phải, không nhất thiết.'],
    ['Ability in the past', 'S + could / could not + V', 'The glass could not move.', 'Câu hỏi: Could they repair the button?']
  ],
  ex: [['He became very ill and had to stop in one village for five months.', 'Anh ốm rất nặng và phải dừng ở một ngôi làng năm tháng.', 'a2-p1-06'], ['They could not fix the electrical part, so they had to change the computer’s mind.', 'Họ không thể sửa phần điện, nên phải làm máy tính đổi ý.', 'a2-p1-07'], ['At last he was so close that he could hear men talking on the ship.', 'Cuối cùng anh đến gần tới mức nghe được người ta nói chuyện trên tàu.', 'a2-p1-02']],
  errors: [['He must to go.', 'He must go.', 'Sau must, can, could không có to.'], ['Yesterday I must work late.', 'Yesterday I had to work late.', 'must không có dạng quá khứ; dùng had to.'], ['You don’t have to smoke here. (ý: cấm)', 'You must not smoke here.', 'don’t have to = không cần; must not = cấm.']],
  note: '5 câu: had to, could not, và cặp dễ nhầm don’t have to / must not.',
  q: [
    { t: 'mc', q: 'Nobody could repair the button, so Eyles ______ change the program.', o: [['had to', 'Đúng: bắt buộc trong quá khứ (vì không còn cách khác) → had to + V.'], ['must', 'Sai thì: must không có dạng quá khứ; sự bắt buộc trong quá khứ dùng had to.'], ['had', 'Sai: thiếu to — had to + V; “had change” không có nghĩa.']], a: 0 },
    { t: 'mc', q: 'The sign says “No entry”. You ______ go in.', o: [['must not', 'Đúng: must not = không được phép (cấm) — đúng ý biển “No entry”.'], ['do not have to', 'Sai nghĩa: do not have to = không cần (nếu muốn vẫn được vào); biển cấm thì dùng must not.'], ['have not to', 'Sai: phủ định của have to là do not have to (và nghĩa là không cần), không nói “have not to”.']], a: 0 },
    { t: 'gap', q: 'Ezra Lee ______ (not / can) push the screw into the ship.', a: ['could not', "couldn't", 'couldn’t'], why: 'Quá khứ của cannot là could not.' },
    { t: 'error', q: 'Nobody on the ship could to see the small boat.', wrong: 'to', fix: '(bỏ to) could see', why: 'could + động từ nguyên mẫu không to.' },
    { t: 'write', q: 'Put it in the past: “He has to work every day.”', model: 'He had to work every day.', why: 'has to → had to.', okLabel: 'Mine matches', badLabel: 'Mine was different' }
  ] });

EI.grammar({ id: 'passive', n: 6, level: 'A2', title: 'Passive: is made, was built', vi: 'Câu bị động (hiện tại và quá khứ đơn)', mins: 8,
  use: ['Dùng khi điều quan trọng là việc gì xảy ra với sự vật, không phải ai làm; hoặc khi không biết/không cần nói ai làm.', 'Rất thường gặp trong báo cáo kỹ thuật: The part was measured three times.', 'Muốn nêu người làm thì thêm by: It was discovered by Donald Stookey.'],
  forms: [
    ['Present', 'S + am / is / are + V3', 'These dishes are made of a special glass.', 'Hiện tại: is/are + quá khứ phân từ.'],
    ['Past', 'S + was / were + V3', 'It was sold to a bigger company.', 'Quá khứ: was/were + V3.'],
    ['Negative', 'S + be + not + V3', 'The boat was not seen by the enemy.', 'Thêm not sau be.'],
    ['Question', 'Be + S + V3? / Wh- + be + S + V3?', 'When was the new drug discovered?', 'Đảo be lên trước chủ ngữ.']
  ],
  ex: [['This is called blushing, and it is completely normal.', 'Đây gọi là đỏ mặt, và nó hoàn toàn bình thường.', 'a2-p1-05'], ['But every patient who lived was saved by both of them.', 'Nhưng mỗi bệnh nhân sống sót đều được cả hai người cứu.', 'a2-p1-04'], ['The brain was not turned off at all.', 'Não hoàn toàn không tắt.', 'a2-p1-10']],
  errors: [['The drug was discover in 1943.', 'The drug was discovered in 1943.', 'Sau be phải là V3 (thường có -ed). Tiếng Việt không đổi động từ nên hay quên.'], ['The accident was happened yesterday.', 'The accident happened yesterday.', 'happen, die, arrive, appear không có bị động.'], ['It made in Vietnam.', 'It is made in Vietnam.', 'Không được bỏ be.']],
  note: '6 câu: bị động khác hẳn tiếng Việt (“bị/được”) và là cấu trúc người Việt sai nhiều nhất trong báo cáo, nên luyện đủ hiện tại, quá khứ, câu hỏi và động từ không có bị động.',
  q: [
    { t: 'mc', q: 'The small wooden boat ______ the Turtle.', o: [['was called', 'Đúng: chiếc thuyền ĐƯỢC người ta gọi tên (bị động) → was + V3.'], ['called', 'Sai: chủ động nghĩa là chiếc thuyền đã gọi (ai đó) là the Turtle; thuyền là vật được đặt tên.'], ['was call', 'Sai: sau was trong câu bị động phải là V3 (called).']], a: 0 },
    { t: 'gap', q: 'These white dishes ______ (make) of a special glass.', a: 'are made', why: 'Hiện tại, chủ ngữ số nhiều: are + made.' },
    { t: 'error', q: 'Boiardi was die in 1985.', wrong: 'was', fix: '(bỏ was) Boiardi died', why: 'die không có bị động.' },
    { t: 'order', a: 'When was the new drug discovered?', why: 'Wh- + was + S + V3?' },
    { t: 'mc', q: 'The new drug ______ by a young student in 1943.', o: [['was discovered', 'Đúng: bị động quá khứ (was + V3) + by + người làm.'], ['discovered', 'Sai: chủ động nghĩa là thuốc tự khám phá (cái gì); có “by a young student” → bị động.'], ['has been discovered', 'Sai thì: có năm cụ thể 1943 → quá khứ đơn; hiện tại hoàn thành không đi với mốc thời gian đã qua.']], a: 0 },
    { t: 'write', q: 'Make it passive: “The storm broke many windows.”', model: 'Many windows were broken by the storm.', why: 'Tân ngữ lên làm chủ ngữ + were + V3 + by…', okLabel: 'Mine matches', badLabel: 'Mine was different' }
  ] });

EI.grammar({ id: 'relative-clauses', n: 7, level: 'A2', title: 'who, which, that', vi: 'Mệnh đề quan hệ', mins: 7,
  use: ['Dùng để nói rõ người hay vật nào: ghép hai câu thành một.', 'who cho người; which cho vật; that dùng được cho cả hai trong mệnh đề xác định.', 'Từ quan hệ thay cho chủ ngữ/tân ngữ, nên không lặp lại he/she/it/them.'],
  forms: [
    ['People', 'noun + who / that + verb', 'patients who were very ill', 'bệnh nhân (những người) ốm rất nặng'],
    ['Things', 'noun + that / which + verb', 'a button that stops the landing', 'cái nút (mà) dừng việc hạ cánh'],
    ['As object', 'noun + (that) + S + V', 'the city that they had never seen', 'Khi that là tân ngữ, có thể bỏ: the city they had never seen.']
  ],
  ex: [['He found two gray-green bacteria that looked interesting.', 'Anh tìm thấy hai loại vi khuẩn màu xanh xám trông rất đáng chú ý.', 'a2-p1-04'], ['He found a solution that was almost funny.', 'Anh tìm ra một giải pháp gần như buồn cười.', 'a2-p1-07'], ['Its waves looked like the waves of a person who is awake.', 'Sóng của nó trông giống sóng của người đang thức.', 'a2-p1-10']],
  errors: [['The man who he invented it was an engineer.', 'The man who invented it was an engineer.', 'who đã là chủ ngữ; không thêm he.'], ['The machine who makes the parts…', 'The machine that makes the parts…', 'who chỉ dùng cho người.'], ['This is the report that I wrote it.', 'This is the report that I wrote.', 'that đã thay cho it; không lặp lại.']],
  note: '5 câu: who/that, bỏ đại từ lặp, và ghép câu.',
  q: [
    { t: 'mc', q: 'A blue whale is an animal ______ lives in the ocean.', o: [['that', 'Đúng: that (hoặc which) thay cho vật, con vật, và làm chủ ngữ cho lives.'], ['who', 'Sai: who dùng cho người; cá voi là con vật, dù rất thông minh.'], ['it', 'Sai: it là đại từ, không nối được hai mệnh đề; câu sẽ có hai mệnh đề chính đứng cạnh nhau.']], a: 0 },
    { t: 'mc', q: 'The student ______ discovered the drug worked in a basement.', o: [['who', 'Đúng: the student là người, làm chủ ngữ cho discovered → who.'], ['which', 'Sai: which dùng cho vật, con vật; sinh viên là người.'], ['whose', 'Sai: whose + danh từ chỉ sở hữu (whose lab…); ở đây cần chủ ngữ cho discovered.']], a: 0 },
    { t: 'error', q: 'Boiardi sold the sauce that he kept it in old bottles.', wrong: 'it', fix: '(bỏ it)', why: 'that đã thay cho the sauce.' },
    { t: 'order', a: 'He cooked for the people who were waiting in line.', why: 'danh từ chỉ người + who + động từ.' },
    { t: 'write', q: 'Join with “that”: “This is the button. It stops the landing.”', model: 'This is the button that stops the landing.', why: 'that thay cho It.', okLabel: 'Mine matches', badLabel: 'Mine was different' }
  ] });

EI.grammar({ id: 'purpose-and-patterns', n: 8, level: 'A2', title: 'to + verb: why you do something', vi: 'to + động từ chỉ mục đích', mins: 5,
  use: ['Trả lời câu hỏi “để làm gì?”: to + động từ nguyên mẫu.', 'for + danh từ cũng chỉ mục đích (for lunch, for a meeting), nhưng KHÔNG dùng for + động từ nguyên mẫu.', 'Phủ định trang trọng: in order not to + V.'],
  forms: [
    ['Purpose', 'S + V … + to + V', 'He took a ship to New York to find work.', 'Cậu đi tàu tới New York để tìm việc.'],
    ['After a noun', 'noun + to + V', 'a method to remove the water', 'một phương pháp để loại bỏ nước'],
    ['With for', 'for + noun', 'He went to the basement for his work.', 'for + danh từ; không nói “for work on it” với nghĩa động từ.']
  ],
  ex: [['To reduce the danger, he learned Arabic and lived for months with people of the region.', 'Để giảm nguy hiểm, anh học tiếng Ả Rập và sống nhiều tháng với người dân trong vùng.', 'a2-p1-06'], ['They asked Mitchell to knock on the wall next to the button.', 'Họ bảo Mitchell gõ vào bảng bên cạnh cái nút.', 'a2-p1-07'], ['In 2024, a team in the Netherlands wanted to test this explanation.', 'Năm 2024, một nhóm ở Hà Lan muốn kiểm chứng lời giải thích này.', 'a2-p1-05']],
  errors: [['I use a caliper for measure the part.', 'I use a caliper to measure the part.', '“để” + động từ = to + V, không phải for + V.'], ['He went there for to find work.', 'He went there to find work.', 'Không ghép for với to.']],
  note: '4 câu: chủ điểm hẹp, một quy tắc chính và một lỗi rất phổ biến (for + V).',
  q: [
    { t: 'mc', q: 'We use a height gauge ______ the part.', o: [['to measure', 'Đúng: to + V chỉ mục đích (dùng thước đo cao ĐỂ đo chi tiết).'], ['for measure', 'Sai: sau for phải là danh từ hoặc V-ing (for measuring); lỗi hay gặp vì tiếng Việt nói “để đo”.'], ['for to measure', 'Sai: không ghép for với to; chỉ mục đích dùng to + V.']], a: 0 },
    { t: 'gap', q: 'Bushnell built a small boat ______ (attack) the enemy.', a: 'to attack', why: 'to + V: để tấn công.' },
    { t: 'error', q: 'He stayed in the lab for work on his idea.', wrong: 'for', fix: 'to', why: 'work ở đây là động từ → to work on his idea.' },
    { t: 'write', q: 'Answer with “to + verb”: “Why did Schatz put soil on a glass plate?” (He wanted to see what grew.)', model: 'He put soil on a glass plate to see what grew.', why: 'to + V trả lời câu hỏi Why… (để làm gì).', okLabel: 'Mine matches', badLabel: 'Mine was different' }
  ] });

EI.grammar({ id: 'linking', n: 9, level: 'A2', title: 'because, so, but, although', vi: 'Từ nối: nguyên nhân, kết quả, đối lập', mins: 6,
  use: ['because + nguyên nhân; so + kết quả. Chỉ dùng một trong hai trong cùng một câu.', 'but nối hai ý trái ngược. although đứng trước mệnh đề “mặc dù”; không dùng although cùng với but.', 'Tiếng Việt nói “vì… nên…”, “tuy… nhưng…”; tiếng Anh chỉ dùng một vế.'],
  forms: [
    ['Reason', 'result + because + reason', 'The glass broke because it could not move.', 'Kính vỡ vì nó không dịch chuyển được.'],
    ['Result', 'reason, so + result', 'The button was inside the wall, so they could not repair it.', 'Cái nút nằm trong tường, nên họ không sửa được.'],
    ['Contrast', 'A, but B', 'The work was hard, but they found a clever way.', 'Việc rất khó, nhưng họ tìm ra một cách khéo.'],
    ['Contrast', 'Although A, B', 'Although the tower was beautiful, its windows were not safe.', 'Mặc dù tòa tháp đẹp, cửa sổ của nó không an toàn.']
  ],
  ex: [['Nobody saw him, because nobody expected an attack from under the water.', 'Không ai thấy anh, vì không ai nghĩ sẽ có cuộc tấn công từ dưới nước.', 'a2-p1-02'], ['It bought cheese and tons of olive oil from Italy, so it was already an international business.', 'Công ty mua phô mai và hàng tấn dầu ô liu từ Ý, nên đã là một doanh nghiệp quốc tế.', 'a2-p1-08'], ['It could have been a disaster, but nobody was hurt.', 'Đó đã có thể là một thảm họa, nhưng không ai bị thương.', 'a2-p1-09']],
  errors: [['Because it was late, so I went home.', 'Because it was late, I went home. / It was late, so I went home.', 'Không dùng because và so trong cùng một câu.'], ['Although it was expensive, but people bought it.', 'Although it was expensive, people bought it.', 'Không dùng although cùng với but.']],
  note: '4 câu, tập trung vào hai lỗi “vì… nên” và “tuy… nhưng”.',
  q: [
    { t: 'mc', q: 'The boat was very small, ______ there was space for only one man.', o: [['so', 'Đúng: vế sau là KẾT QUẢ của vế trước (thuyền nhỏ → chỉ đủ chỗ cho một người).'], ['because', 'Sai: because đứng trước NGUYÊN NHÂN; “there was space for only one man” là kết quả.'], ['although', 'Sai nghĩa: although nối hai ý trái ngược; ở đây hai ý cùng chiều.']], a: 0 },
    { t: 'error', q: 'Because the wind was strong, so the police closed the streets.', wrong: 'so', fix: '(bỏ so)', why: 'Đã có because thì không dùng so.' },
    { t: 'mc', q: '______ Schatz discovered the drug, the prize went to his teacher alone.', o: [['Although', 'Đúng: hai ý trái ngược (khám phá ra thuốc nhưng không được giải); although đứng đầu mệnh đề phụ.'], ['Because', 'Sai nghĩa: việc khám phá không phải nguyên nhân khiến ông không được giải.'], ['But', 'Sai: but nối hai mệnh đề ở GIỮA câu (…, but the prize went…); không đặt but ở đầu mệnh đề phụ rồi thêm dấu phẩy như vậy.']], a: 0 },
    { t: 'write', q: 'Join with “because”: “They closed the streets. The glass was dangerous.”', model: 'They closed the streets because the glass was dangerous.', why: 'kết quả + because + nguyên nhân.', okLabel: 'Mine matches', badLabel: 'Mine was different' }
  ] });

EI.grammar({ id: 'present-perfect', n: 10, level: 'A2', title: 'Present perfect', vi: 'Thì hiện tại hoàn thành', mins: 9,
  use: ['Việc đã xảy ra, không nói rõ lúc nào, và còn liên quan đến hiện tại (kinh nghiệm, kết quả).', 'Với ever / never (kinh nghiệm), just / already / yet (vừa mới, rồi, chưa).', 'Việc bắt đầu trong quá khứ và còn tiếp tục: for + khoảng thời gian, since + mốc thời gian.'],
  forms: [
    ['Affirmative', 'S + have / has + V3', 'Many travelers have crossed the Sahara.', 'he/she/it + has. Viết tắt: I’ve, she’s.'],
    ['Negative', 'S + have / has + not + V3', 'I have not finished the report yet.', 'haven’t / hasn’t + V3.'],
    ['Yes/No question', 'Have / Has + S + V3?', 'Have you ever seen a whale? — Yes, I have. / No, I haven’t.', 'Đảo have/has lên đầu.'],
    ['Wh- question', 'Wh- + have / has + S + V3?', 'How long have you worked here?', 'Từ hỏi + have/has + S + V3.']
  ],
  ex: [['Even today, many people have heard the name Timbuktu, but they are not certain that it is a real place.', 'Đến nay, nhiều người đã nghe tên Timbuktu nhưng không chắc đó là một nơi có thật.', 'a2-p1-06'], ['I have worked at this factory for three years.', 'Tôi đã làm ở nhà máy này được ba năm.'], ['She has already sent the FAI report.', 'Cô ấy đã gửi báo cáo FAI rồi.']],
  errors: [['I have seen him yesterday.', 'I saw him yesterday.', 'Có mốc thời gian quá khứ cụ thể (yesterday, in 2020) thì dùng quá khứ đơn.'], ['I work here since 2022.', 'I have worked here since 2022.', 'Việc kéo dài từ quá khứ đến nay: hiện tại hoàn thành, không dùng hiện tại đơn.'], ['He have finished.', 'He has finished.', 'he/she/it + has.']],
  note: '7 câu: bốn dạng câu, for/since, V3 bất quy tắc và ever/never/yet.',
  q: [
    { t: 'mc', q: 'People ______ millions of these white dishes.', o: [['have bought', 'Đúng: tính đến nay, không nêu thời điểm → hiện tại hoàn thành; people số nhiều → have.'], ['has bought', 'Sai: people là danh từ số nhiều → have.'], ['have buy', 'Sai: sau have cần V3 (bought).']], a: 0 },
    { t: 'gap', q: 'I ______ (never / see) a blue whale in the sea.', a: 'have never seen', why: 'have + never + V3; see – saw – seen.' },
    { t: 'mc', q: 'I have worked here ______ three years.', o: [['for', 'Đúng: for + KHOẢNG thời gian (three years).'], ['since', 'Sai: since + MỐC thời gian (since 2023, since I was 20); three years là một khoảng.'], ['in', 'Sai: “in three years” thường nghĩa là ba năm nữa; kéo dài đến nay dùng for.']], a: 0 },
    { t: 'order', a: 'Have you finished the report yet?', why: 'Have + S + V3 … yet? (yet đứng cuối câu hỏi và câu phủ định).' },
    { t: 'error', q: 'She has send the samples already.', wrong: 'send', fix: 'sent', why: 'send – sent – sent.' },
    { t: 'mc', q: '______ you ever visited Japan?', o: [['Have', 'Đúng: câu hỏi hiện tại hoàn thành: Have + you + (ever) + V3 (visited).'], ['Did', 'Sai: Did đi với V nguyên mẫu (Did you ever visit…?); ở đây động từ là V3 visited.'], ['Are', 'Sai: “Are you visited” là bị động — bạn được (ai đó) đến thăm; hỏi kinh nghiệm dùng Have.']], a: 0 },
    { t: 'write', q: 'Say it in English: “Tôi đã học tiếng Anh được hai năm.” (and you still study it)', model: 'I have studied English for two years.', why: 'Việc còn tiếp tục đến nay: have + V3 + for.', okLabel: 'Mine matches', badLabel: 'Mine was different' }
  ] });

EI.grammar({ id: 'present-perfect-vs-past-simple', n: 11, level: 'A2', title: 'Present perfect or past simple?', vi: 'So sánh: hiện tại hoàn thành và quá khứ đơn', mins: 6,
  use: ['Quá khứ đơn: biết (hoặc hỏi) LÚC NÀO — yesterday, in 1952, last week, when…?', 'Hiện tại hoàn thành: không nói lúc nào; điều quan trọng là kết quả hay kinh nghiệm đến bây giờ.', 'Người hoặc việc đã thuộc về quá khứ hẳn (người đã mất, thời kỳ đã qua) thì dùng quá khứ đơn.'],
  forms: [
    ['Finished time', 'V2 + time word', 'Stookey discovered the new glass in 1952.', 'Có mốc 1952 → quá khứ đơn.'],
    ['No time given', 'have/has + V3', 'People have used these dishes for many years.', 'Không nêu lúc nào → hiện tại hoàn thành.'],
    ['Asking when', 'When did + S + V?', 'When did Schatz publish his research?', 'Hỏi When thì dùng quá khứ đơn, không dùng hiện tại hoàn thành.']
  ],
  ex: [['In 1928, the family opened a factory.', 'Năm 1928, gia đình mở một nhà máy.', 'a2-p1-08'], ['Even today, many people have heard the name Timbuktu, but they are not certain that it is a real place.', 'Đến nay, nhiều người đã nghe tên Timbuktu nhưng không chắc đó là một nơi có thật.', 'a2-p1-06'], ['I have finished the report. I sent it at nine o’clock.', 'Tôi đã làm xong báo cáo. Tôi gửi nó lúc chín giờ.']],
  errors: [['When have you arrived?', 'When did you arrive?', 'Hỏi When → quá khứ đơn.'], ['Stookey has discovered it in 1952.', 'Stookey discovered it in 1952.', 'Có năm cụ thể → quá khứ đơn.']],
  note: '4 câu: bài so sánh, mỗi câu là một lựa chọn giữa hai thì.',
  q: [
    { t: 'mc', q: 'The heart of the whale ______ in Toronto in 2017.', o: [['arrived', 'Đúng: có mốc năm cụ thể (2017) → quá khứ đơn.'], ['has arrived', 'Sai: hiện tại hoàn thành không đi với thời điểm quá khứ cụ thể (in 2017).'], ['arrives', 'Sai thì: chuyện năm 2017 đã qua.']], a: 0 },
    { t: 'mc', q: 'I ______ this story before. I know how it ends.', o: [['have read', 'Đúng: kinh nghiệm tính đến nay, không nói lúc nào, và kết quả còn ở hiện tại (biết kết thúc).'], ['am reading', 'Sai nghĩa: đang đọc thì chưa chắc biết kết thúc; “before” cho thấy việc đọc đã xảy ra rồi.'], ['had read', 'Sai: quá khứ hoàn thành cần một mốc quá khứ; câu sau ở hiện tại (I know) → hiện tại hoàn thành.']], a: 0 },
    { t: 'error', q: 'When has Caillié visited Timbuktu?', wrong: 'has', fix: 'did (When did Caillié visit Timbuktu?)', why: 'Hỏi When → did + V.' },
    { t: 'gap', q: 'She ______ (work) here since 2022, and she still does.', a: 'has worked', why: 'Còn tiếp tục đến nay + since → hiện tại hoàn thành.' }
  ] });

EI.grammar({ id: 'will-vs-going-to', n: 12, level: 'A2', title: 'will or be going to?', vi: 'Tương lai: will và be going to', mins: 7,
  use: ['be going to: kế hoạch đã có từ trước; hoặc dự đoán dựa trên dấu hiệu nhìn thấy ngay bây giờ.', 'will: quyết định ngay lúc nói; lời hứa, đề nghị giúp; dự đoán chung (I think… will).', 'Lịch đã hẹn chắc chắn có thể dùng hiện tại tiếp diễn: I am meeting the customer at 3.'],
  forms: [
    ['will', 'S + will (’ll) / will not (won’t) + V', 'I will send the report today.', 'Câu hỏi: Will you help me? — Yes, I will.'],
    ['be going to', 'S + am / is / are (not) + going to + V', 'We are going to test the new mold next week.', 'Câu hỏi: Are you going to join? What are you going to do?'],
    ['Wh- question', 'Wh- + will + S + V? / Wh- + be + S + going to + V?', 'When will the samples arrive?', 'Từ hỏi + will/be + chủ ngữ.']
  ],
  ex: [['If the ball moves while the ship is going down, the engine will carry the men away.', 'Nếu viên bi di chuyển khi tàu đang đi xuống, động cơ sẽ đưa hai người đi mất.', 'a2-p1-07'], ['Look at those clouds. It is going to rain.', 'Nhìn mây kìa. Trời sắp mưa.'], ['The phone is ringing. — I will get it.', 'Điện thoại reo kìa. — Để tôi nghe.']],
  errors: [['I will to call you.', 'I will call you.', 'Sau will không có to.'], ['I going to buy it.', 'I am going to buy it.', 'Không được bỏ am/is/are.'], ['(đã lên kế hoạch) I will visit my parents this weekend.', 'I am going to visit my parents this weekend.', 'Kế hoạch có sẵn → be going to.']],
  note: '5 câu: phân biệt kế hoạch / quyết định tức thì / dự đoán, và hai lỗi hình thức.',
  q: [
    { t: 'mc', q: 'A: This box is heavy. B: Wait, I ______ you.', o: [['will help', 'Đúng: quyết định ngay lúc nói, lời đề nghị giúp → will.'], ['am going to help', 'Chưa đúng ở đây: be going to dùng cho kế hoạch đã có từ trước; B vừa mới nghĩ ra khi thấy hộp nặng.'], ['help', 'Sai: hiện tại đơn không dùng để đề nghị giúp ngay; “Wait, I help you” sai.']], a: 0 },
    { t: 'mc', q: 'We already have the tickets. We ______ to Đà Nẵng in July.', o: [['are going to fly', 'Đúng: kế hoạch đã có (vé đã mua) → be going to + V; We đi với are.'], ['is going to fly', 'Sai: chủ ngữ We đi với are, không dùng is.'], ['going to fly', 'Sai: thiếu be — phải là are going to fly.']], a: 0 },
    { t: 'error', q: 'She going to start a new job next month.', wrong: 'going', fix: 'is going', why: 'Thiếu be: She is going to start…' },
    { t: 'gap', q: 'I think the new mold ______ (work) well.', a: ['will work', "'ll work", '’ll work'], why: 'Dự đoán chung với I think → will.' },
    { t: 'order', a: 'What are you going to do after work?', why: 'Wh- + are + you + going to + V?' }
  ] });

EI.grammar({ id: 'first-conditional', n: 13, level: 'A2', title: 'if / when + present, will', vi: 'Câu điều kiện loại 1 và mệnh đề thời gian', mins: 6,
  use: ['Điều có thể xảy ra trong tương lai và kết quả của nó: If + hiện tại đơn, will + V.', 'Sau if, when, before, after, as soon as, the next time: dùng hiện tại đơn dù nói về tương lai — không dùng will.', 'if = nếu (không chắc). when = khi (chắc chắn sẽ xảy ra).'],
  forms: [
    ['Condition', 'If + S + V (present), S + will + V', 'If the ball moves, the engine will carry the men away.', 'Mệnh đề if ở hiện tại đơn; mệnh đề chính dùng will.'],
    ['Time', 'When / The next time + S + V (present), S + will + V', 'The next time you see a red face, you will know the reason.', 'Sau when/the next time cũng dùng hiện tại đơn.'],
    ['Reversed', 'S + will + V + if + S + V (present)', 'I will call you if the samples arrive.', 'Đảo vế thì không cần dấu phẩy.']
  ],
  ex: [['If you practice every day, you will succeed.', 'Nếu bạn luyện tập mỗi ngày, bạn sẽ thành công.'], ['When you open the oven, you will feel the heat.', 'Khi bạn mở lò, bạn sẽ thấy hơi nóng.'], ['I will send the report as soon as I finish it.', 'Tôi sẽ gửi báo cáo ngay khi làm xong.']],
  errors: [['If it will rain, I will stay home.', 'If it rains, I will stay home.', 'Không dùng will trong mệnh đề if.'], ['When I will arrive, I will call you.', 'When I arrive, I will call you.', 'Sau when (tương lai) dùng hiện tại đơn.']],
  note: '4 câu: một quy tắc chính (không dùng will sau if/when) và phân biệt if / when.',
  q: [
    { t: 'mc', q: 'If the part ______ the test, we will check the mold.', o: [['fails', 'Đúng: điều kiện loại 1 — vế If dùng hiện tại đơn (the part → fails), vế chính dùng will.'], ['will fail', 'Sai: không dùng will trong vế If, dù nói về tương lai.'], ['failed', 'Sai thì: failed là quá khứ (hoặc điều kiện loại 2); vế chính will check cho thấy đây là loại 1.']], a: 0 },
    { t: 'error', q: 'I will tell you when the customer will reply.', wrong: 'will', fix: '(bỏ will thứ hai) when the customer replies', why: 'Sau when dùng hiện tại đơn. (Chạm vào “will” thứ hai.)', head2: 'One “will” is wrong. Tap the wrong one.' },
    { t: 'mc', q: 'I am sure he is coming. ______ he arrives, we will start.', o: [['When', 'Đúng: when dùng cho việc chắc chắn sẽ xảy ra (“I am sure he is coming”).'], ['If', 'Chưa đúng ở đây: if dùng khi không chắc có xảy ra hay không; câu trước nói rõ là chắc chắn.'], ['Until', 'Sai nghĩa: until = cho đến khi; bắt đầu khi anh ấy đến, không phải “cho đến khi” anh ấy đến.']], a: 0 },
    { t: 'write', q: 'Finish it in your own way: “If I study English every day, …”', model: 'If I study English every day, I will understand my customers better.', why: 'Mệnh đề chính: will + V.', okLabel: 'I used will + verb', badLabel: 'I was not sure' }
  ] });

EI.grammar({ id: 'articles', n: 14, level: 'A2', title: 'a / an, the, or nothing', vi: 'Mạo từ', mins: 8,
  use: ['a / an: nhắc đến lần đầu, một cái bất kỳ, hoặc nói nghề nghiệp (He is an engineer). an trước ÂM nguyên âm: an hour, an FAI report; a university.', 'the: người nghe biết rõ cái nào — đã nhắc ở trước, chỉ có một (the Moon, the sun), hoặc có phần xác định theo sau (the height of the part).', 'Không mạo từ: danh từ số nhiều và không đếm được khi nói chung (Gold is expensive. Whales are intelligent).', 'Tiếng Việt không có mạo từ, nên đây là lỗi phổ biến nhất của người Việt. Danh từ đếm được số ít gần như luôn cần a/an/the/my/this…'],
  forms: [
    ['First mention → later', 'a / an … → the …', 'There was a button in front of them. The button was big.', 'Lần đầu: a button. Lần sau: the button.'],
    ['Only one', 'the + noun', 'the Moon · the sky · the ocean · the first step', 'Duy nhất, hoặc có first / only / same / so sánh nhất.'],
    ['General', '(no article) + plural / uncountable', 'Bacteria cause many diseases. Gold gave the city power.', 'Nói chung thì không dùng the.'],
    ['Job', 'a / an + job', 'Stookey was an expert. Boiardi was a cook.', 'Nghề nghiệp số ít luôn có a/an.']
  ],
  ex: [['A wolf leaves tracks in the snow, and you can follow them.', 'Con sói để lại dấu chân trên tuyết, và bạn có thể lần theo.', 'a2-p1-03'], ['He put a plate of it into an oven in the lab.', 'Ông cho một tấm vào lò trong phòng thí nghiệm.', 'a2-p1-01'], ['In front of them was a big button with the word ABORT.', 'Trước mặt họ là một cái nút to có chữ ABORT (HỦY).', 'a2-p1-07']],
  errors: [['He is engineer.', 'He is an engineer.', 'Nghề nghiệp số ít cần a/an.'], ['I measured part with caliper.', 'I measured the part with a caliper.', 'Danh từ đếm được số ít không đứng một mình.'], ['The gold is expensive.', 'Gold is expensive.', 'Nói chung về một chất → không dùng the.'], ['a hour / an university', 'an hour / a university', 'Chọn theo âm đầu: hour bắt đầu bằng âm /aʊ/, university bằng âm /j/.']],
  note: '7 câu — nhiều hơn các bài khác, vì đây là điểm người Việt sai nhiều nhất và có nhiều trường hợp dùng khác nhau.',
  q: [
    { t: 'mc', q: 'Donald Stookey was ______ expert on glass.', o: [['an', 'Đúng: nói ai đó làm gì, là gì thì cần a/an; expert bắt đầu bằng ÂM nguyên âm /e/ → an.'], ['a', 'Sai: chọn a hay an theo âm đầu; expert đọc bắt đầu bằng nguyên âm → an.'], ['(nothing)', 'Sai: nói nghề nghiệp với danh từ số ít phải có a/an; tiếng Việt nói “là chuyên gia” nên dễ bỏ.']], a: 0 },
    { t: 'mc', q: 'Two men landed on ______ Moon in 1971.', o: [['the', 'Đúng: Mặt Trăng của Trái Đất chỉ có một → the Moon.'], ['a', 'Sai: “a moon” là một mặt trăng nào đó (như của sao Mộc); ở đây là Mặt Trăng ai cũng biết.'], ['(nothing)', 'Sai: Moon (Mặt Trăng của Trái Đất) luôn đi với the.']], a: 0 },
    { t: 'mc', q: '______ whales are intelligent animals.', o: [['(nothing)', 'Đúng: nói chung về cả loài bằng danh từ số nhiều → không dùng mạo từ.'], ['The', 'Sai nghĩa: “The whales” là những con cụ thể đã nhắc (như hai con dạt vào bờ), không phải cả loài.'], ['An', 'Sai: an chỉ đi với danh từ đếm được số ít; whales là số nhiều.']], a: 0 },
    { t: 'gap', q: 'Boiardi opened ___ small restaurant in 1924. ___ restaurant was in Cleveland. (two words, with a space)', a: ['a the', 'a, the', 'a The'], why: 'Lần đầu: a. Nhắc lại: the.' },
    { t: 'error', q: 'I checked height of the part with a gauge.', wrong: 'height', fix: 'the height', why: 'Có “of the part” xác định → the height of the part. (Chạm vào từ thiếu mạo từ phía trước.)', head2: 'One noun is missing its article. Tap that noun.' },
    { t: 'mc', q: 'We will send ______ FAI report tomorrow. (the customer does not know which one yet)', o: [['an', 'Đúng: nhắc lần đầu (khách chưa biết báo cáo nào) và F đọc là /ef/ — bắt đầu bằng âm nguyên âm → an.'], ['a', 'Sai: chọn a/an theo ÂM, không theo chữ cái; F đọc là /ef/ nên dùng an.'], ['the', 'Chưa đúng ở đây: the dùng khi người nghe đã biết báo cáo nào; ghi chú nói khách chưa biết.']], a: 0 },
    { t: 'write', q: 'Say it in English: “Vàng là một kim loại.”', model: 'Gold is a metal.', why: 'Gold nói chung: không mạo từ. a metal: một loại kim loại.', okLabel: 'Mine matches', badLabel: 'Mine was different' }
  ] });

EI.grammar({ id: 'quantifiers', n: 15, level: 'A2', title: 'much, many, a few, a little', vi: 'Từ chỉ số lượng; danh từ đếm được và không đếm được', mins: 7,
  use: ['Đếm được (parts, people): many, a few, few, a number of, How many…?', 'Không đếm được (water, gold, equipment, research, evidence, information, advice): much, a little, little, an amount of, How much…?', 'a lot of / lots of / some / any dùng cho cả hai loại. much và many chủ yếu dùng trong câu phủ định và câu hỏi.', 'a few / a little = một ít (đủ dùng). few / little = rất ít (gần như không có).'],
  forms: [
    ['Countable', 'many / a few / a number of + plural', 'He failed many times. A few hours later…', 'Danh từ số nhiều.'],
    ['Uncountable', 'much / a little / an amount of + noun', 'a very small amount of the drug · not much evidence', 'Danh từ không thêm s, động từ số ít.'],
    ['Both', 'a lot of / some / any + noun', 'a lot of hope · a lot of people', 'Dùng được cho cả hai.'],
    ['One piece', 'a piece of + uncountable', 'a piece of equipment · a piece of evidence', 'Muốn đếm danh từ không đếm được thì dùng a piece of.']
  ],
  ex: [['He took a small amount of soil, put it on a glass plate, and waited to see what grew.', 'Anh lấy một lượng đất nhỏ, đặt lên một chiếc đĩa thủy tinh, rồi chờ xem thứ gì mọc lên.', 'a2-p1-04'], ['Few people gave it much attention.', 'Ít người chú ý nhiều đến nó.', 'a2-p1-10'], ['Glass always moves a little when it gets hot or cold, or when the wind pushes it.', 'Kính luôn dịch chuyển một chút khi nóng, lạnh hay khi gió đẩy.', 'a2-p1-09']],
  errors: [['many equipments', 'a lot of equipment', 'equipment không đếm được: không thêm s, không dùng many.'], ['How much parts did you measure?', 'How many parts did you measure?', 'parts đếm được → How many.'], ['I have few time.', 'I have little time.', 'time (thời gian) không đếm được → little.'], ['a large amount of people', 'a large number of people', 'amount cho không đếm được; number cho đếm được.']],
  note: '6 câu: phải nắm cả quy tắc lẫn danh sách danh từ không đếm được hay gặp trong công việc (equipment, information, evidence, research).',
  q: [
    { t: 'mc', q: 'How ______ samples do we need for the FAI report?', o: [['many', 'Đúng: samples đếm được, số nhiều → How many.'], ['much', 'Sai: How much dùng cho danh từ không đếm được (How much time / money).'], ['lot', 'Sai: không có “How lot”; a lot of không đứng sau How.']], a: 0 },
    { t: 'mc', q: 'There is not ______ evidence from people.', o: [['much', 'Đúng: evidence không đếm được; câu phủ định → not much.'], ['many', 'Sai: many đi với danh từ đếm được số nhiều (many samples); evidence không đếm được.'], ['a few', 'Sai: a few đi với danh từ đếm được số nhiều (a few parts).']], a: 0 },
    { t: 'error', q: 'The lab bought two new equipments last month.', wrong: 'equipments', fix: 'pieces of equipment', why: 'equipment không đếm được → two new pieces of equipment.' },
    { t: 'gap', q: 'A large ______ of people waited in line at the restaurant. (amount / number)', a: 'number', why: 'people đếm được → a number of.' },
    { t: 'mc', q: 'I have ______ time before the meeting, so we can talk for ten minutes.', o: [['a little', 'Đúng: a little + danh từ không đếm được = một ít (đủ dùng) — đủ để nói chuyện mười phút.'], ['little', 'Sai nghĩa: little (không có a) = rất ít, gần như không có — mâu thuẫn với vế sau “so we can talk”.'], ['a few', 'Sai: a few đi với danh từ đếm được (a few minutes); time ở đây không đếm được.']], a: 0 },
    { t: 'write', q: 'Correct it: “She gave me many informations.”', model: 'She gave me a lot of information.', why: 'information không đếm được: không thêm s, không dùng many.', okLabel: 'Mine matches', badLabel: 'Mine was different' }
  ] });

EI.grammar({ id: 'present-simple-vs-continuous', n: 0, level: 'A2', title: 'Present simple or present continuous?', vi: 'So sánh: hiện tại đơn và hiện tại tiếp diễn', mins: 7,
  use: ['Hiện tại đơn: sự thật, thói quen, việc lặp lại (every day, usually, always).', 'Hiện tại tiếp diễn: việc đang diễn ra ngay lúc nói hoặc tạm thời trong giai đoạn này (now, at the moment, this week).', 'Động từ chỉ trạng thái (know, want, need, like, own, exist, understand) không dùng thì tiếp diễn.'],
  forms: [
    ['Present simple +', 'S + V / V-s', 'The water rises and falls every day.', 'he/she/it thêm -s hoặc -es.'],
    ['Present simple −', 'S + do not / does not + V', 'A whale does not leave tracks.', 'does not + động từ nguyên mẫu (không thêm s).'],
    ['Present simple ?', 'Do / Does + S + V? · Wh- + do / does + S + V?', 'Does it live alone? Where does a blue whale live?', 'Câu hỏi Yes/No và Wh- đều cần do/does.'],
    ['Present continuous +', 'S + am / is / are + V-ing', 'Your face is getting red.', 'Việc đang diễn ra.'],
    ['Present continuous − / ?', 'S + be + not + V-ing · Be + S + V-ing? · Wh- + be + S + V-ing?', 'The machine is not working. Is it raining? What are you doing?', 'Phủ định thêm not; câu hỏi đảo be lên đầu.']
  ],
  ex: [['Most of the time it swims alone, and its behavior is hard to study.', 'Phần lớn thời gian nó bơi một mình, và hành vi của nó khó nghiên cứu.', 'a2-p1-03'], ['When you react strongly to something, the tubes open, and more blood comes in.', 'Khi bạn phản ứng mạnh với điều gì đó, các ống mở ra và nhiều máu hơn chảy vào.', 'a2-p1-05'], ['Look! The engine is starting.', 'Nhìn kìa! Động cơ đang khởi động.']],
  errors: [['He work in a factory.', 'He works in a factory.', 'Ngôi thứ ba số ít phải thêm -s. Tiếng Việt không chia động từ nên đây là lỗi rất phổ biến.'], ['I am knowing the answer.', 'I know the answer.', 'know là động từ trạng thái.'], ['She is work now.', 'She is working now.', 'Sau be phải là V-ing.'], ['Does he works here?', 'Does he work here?', 'Sau does, động từ về nguyên mẫu.']],
  note: '6 câu: hai thì, ngôi thứ ba số ít, câu hỏi với does và động từ trạng thái.',
  q: [
    { t: 'mc', q: 'A blue whale ______ a very big heart.', o: [['has', 'Đúng: sự thật luôn đúng → hiện tại đơn; chủ ngữ ngôi ba số ít → has.'], ['is having', 'Sai: have với nghĩa sở hữu là động từ trạng thái, không dùng tiếp diễn.'], ['have', 'Sai: a blue whale là ngôi thứ ba số ít → has.']], a: 0 },
    { t: 'mc', q: 'Be quiet, please. I ______ the part right now.', o: [['am measuring', 'Đúng: việc đang diễn ra ngay lúc nói (right now) → hiện tại tiếp diễn.'], ['measure', 'Chưa đúng ở đây: hiện tại đơn nói thói quen (I measure parts every day); “right now” cần tiếp diễn.'], ['am measure', 'Sai: sau am phải là V-ing (measuring).']], a: 0 },
    { t: 'gap', q: 'The line ______ (produce) two thousand parts every day.', a: 'produces', why: 'Việc lặp lại + chủ ngữ số ít → thêm -s.' },
    { t: 'error', q: 'Does the water rises every day?', wrong: 'rises', fix: 'rise', why: 'Sau does, động từ về nguyên mẫu.' },
    { t: 'order', a: 'What are you doing at the moment?', why: 'Wh- + are + you + V-ing?' },
    { t: 'write', q: 'Make it negative: “The machine works on Sundays.”', model: 'The machine does not work on Sundays.', why: 'does not + work (bỏ s).', okLabel: 'Mine matches', badLabel: 'Mine was different' }
  ] });
