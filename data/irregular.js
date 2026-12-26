/* Irregular verbs: base, past, past participle. Used by js/check.js (Check my text), data/lens.js (the verbs of a sentence) and the page “Three forms”. */
EI.IRR = `be was been|become became become|begin began begun|bend bent bent|bite bit bitten|blow blew blown|break broke broken|bring brought brought|build built built|burn burned burned
buy bought bought|catch caught caught|choose chose chosen|come came come|cost cost cost|cut cut cut|dig dug dug|do did done|draw drew drawn|drink drank drunk
drive drove driven|eat ate eaten|fall fell fallen|feed fed fed|feel felt felt|fight fought fought|find found found|fly flew flown|forget forgot forgotten|freeze froze frozen
get got gotten|give gave given|go went gone|grow grew grown|hang hung hung|have had had|hear heard heard|hide hid hidden|hit hit hit|hold held held
hurt hurt hurt|keep kept kept|know knew known|lead led led|leave left left|lend lent lent|let let let|lose lost lost|make made made|mean meant meant
meet met met|pay paid paid|put put put|quit quit quit|bet bet bet|beat beat beaten|bind bound bound|light lit lit|lay laid laid|lie lay lain
seek sought sought|swear swore sworn|sweep swept swept|spin spun spun|wind wound wound|read read read|ride rode ridden|ring rang rung|rise rose risen|run ran run
say said said|see saw seen|sell sold sold|send sent sent|set set set|shake shook shaken|shoot shot shot|show showed shown|shut shut shut|sing sang sung
sink sank sunk|sit sat sat|sleep slept slept|speak spoke spoken|spend spent spent|split split split|spread spread spread|stand stood stood|steal stole stolen|stick stuck stuck
strike struck struck|swim swam swum|take took taken|teach taught taught|tear tore torn|tell told told|think thought thought|throw threw thrown|understand understood understood|wake woke woken
wear wore worn|win won won|write wrote written|arise arose arisen|bleed bled bled|breed bred bred|burst burst burst|cling clung clung|creep crept crept
deal dealt dealt|flee fled fled|fling flung flung|forbid forbade forbidden|foresee foresaw foreseen|forgive forgave forgiven|grind ground ground|kneel knelt knelt|leap leapt leapt|overcome overcame overcome
overtake overtook overtaken|rebuild rebuilt rebuilt|shed shed shed|shine shone shone|shrink shrank shrunk|sling slung slung|slide slid slid|spit spat spat|spoil spoiled spoiled|spring sprang sprung
sting stung stung|stink stank stunk|swing swung swung|tread trod trodden|upset upset upset|weave wove woven|weep wept wept|withdraw withdrew withdrawn|bid bid bid|cast cast cast
dream dreamed dreamed|learn learned learned`.replace(/\n/g, '|').split('|').map(x => x.split(' '));
/* what each one means as a verb */
EI.IRRV = {}; `be thì, là, ở|become trở nên|begin bắt đầu|bend uốn cong|bite cắn|blow thổi|break làm vỡ, gãy|bring mang tới|build xây|burn cháy, đốt
buy mua|catch bắt, đón|choose chọn|come tới|cost có giá|cut cắt|dig đào|do làm|draw vẽ, kéo|drink uống
drive lái xe|eat ăn|fall ngã, rơi|feed cho ăn|feel cảm thấy|fight đánh nhau|find tìm thấy|fly bay|forget quên|freeze đóng băng
get có được, trở nên|give cho|go đi|grow lớn lên, trồng|hang treo|have có|hear nghe thấy|hide giấu, trốn|hit đánh, đâm vào|hold cầm, giữ
hurt làm đau|keep giữ|know biết|lead dẫn dắt|leave rời đi, để lại|lend cho mượn|let để cho|lose mất, thua|make làm ra|mean có nghĩa là
meet gặp|pay trả tiền|put đặt|quit bỏ, nghỉ|bet cá cược|beat đánh bại|bind buộc|light thắp sáng|lay đặt xuống|lie nằm
seek tìm kiếm|swear thề, chửi thề|sweep quét|spin quay tròn|wind quấn, lên dây|read đọc|ride cưỡi, đi xe|ring reo|rise mọc, tăng lên|run chạy
say nói|see nhìn thấy|sell bán|send gửi|set đặt, thiết lập|shake lắc, run|shoot bắn|show cho thấy|shut đóng|sing hát
sink chìm|sit ngồi|sleep ngủ|speak nói chuyện|spend tiêu, dành|split chia tách|spread lan ra, trải|stand đứng|steal ăn trộm|stick dán, dính
strike đánh, đình công|swim bơi|take lấy, mất (thời gian)|teach dạy|tear xé|tell kể, bảo|think nghĩ|throw ném|understand hiểu|wake thức dậy
wear mặc, đeo|win thắng|write viết|arise nảy sinh|bleed chảy máu|breed nuôi, sinh sản|burst vỡ tung|cling bám chặt|creep rón rén, bò
deal giải quyết, chia bài|flee chạy trốn|fling quăng|forbid cấm|foresee thấy trước|forgive tha thứ|grind nghiền, mài|kneel quỳ|leap nhảy vọt|overcome vượt qua
overtake vượt lên|rebuild xây lại|shed rụng, trút bỏ|shine chiếu sáng|shrink co lại|sling quàng, ném|slide trượt|spit nhổ|spoil làm hỏng|spring bật lên
sting đốt, chích|stink bốc mùi hôi|swing đung đưa|tread giẫm|upset làm buồn|weave dệt|weep khóc|withdraw rút lui, rút tiền|bid trả giá|cast ném, đúc
dream mơ|learn học`.replace(/\n/g, '|').split('|').forEach(x => { const i = x.indexOf(' '); EI.IRRV[x.slice(0, i)] = x.slice(i + 1); });
