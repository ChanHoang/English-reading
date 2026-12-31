/* Word roots (Vocabulary → Word roots; DECISIONS.md §198–202; word parts in English: data/parts.js; roots with only one or two words: data/smallroots.js).
   EI.roots(parts of the path, prefixes, roots). A prefix: id | spellings | meaning | a word the learner knows: why | L + picture.
   In the roots text (one root = one block, blocks are divided by an empty line):
     # id | part of the path | root | meaning (Vietnamese) | its spellings | the Latin word | what the picture shows | the picture, with the signs of a % line (a root without this cell has its own drawing in data/rootpics.js)
     ! why the root means this      ? a question a learner asks | the answer      x a word that only looks related | why
     word | piece + piece | literal meaning → today's meaning      "re-:về" = a prefix or an ending with its meaning; a piece without ":" and without "-" at its edge is the root
     @ ipa | meaning | sentence | translation | level (0 easy, 2 later)      only for a word that is not in the site's word lists
     = a way to remember: one situation that leads from the literal meaning to today's meaning
     ~ what the dictionary says about its origin (Webster's 1913, GCIDE edition), shortened; “parts: …” when the word is newer than that dictionary, “ety: …” when the line comes from Etymonline
     % the picture (js in data/rootpics.js: EI.rootScene explains the signs); the orange arrow always shows the prefix or the direction of the root
     + a word of the word lists built on the word above | reason (may be empty)
     * a word that is not in the word lists | ipa | meaning | reason | sentence | translation | picture
   *…* inside a Vietnamese text marks English or Latin. The literal meaning must agree with the ~ line; the = line is our own way to remember it, not history. A word whose origin is not certain is left out. */
EI.roots(`
1 | Động tác nhìn thấy được | Sáu gốc dễ hình dung nhất. Bắt đầu ở đây.
2 | Làm và chuyển động | Xây, kéo, chuyển động, đến, đánh dấu, căng.
3 | Gửi, cầm, đặt, mang | Những việc của bàn tay.
4 | Đi, quay, đứng, đóng | Vị trí và hướng đi.
5 | Những gốc trông giống nhau | Hai gốc “cid” và hai gốc “cur” viết giống nhau nhưng nghĩa khác.
9 | Đứng, bước, làm, dùng | Mười hai gốc có rất nhiều từ thường gặp.
10 | Lời nói, con người, số phần | Vài gốc ở đây là tiếng Hy Lạp.
11 | Thân thể và việc làm | Ngồi, bước, đi, lấy, thử, gỡ, chịu đựng.
12 | Chấm, đáy, ranh giới | Những gốc về mức, chuẩn, sức mạnh và sự có mặt.
13 | Nghĩ, nói, cảm thấy | Việc của đầu óc và lời nói; cái chung và cái riêng.
14 | Đo, chia, đặt chỗ | Nhiều từ ở đây bạn gặp mỗi ngày trong phòng đo.
15 | Gốc nhỏ: việc làm | Mỗi gốc chỉ có vài từ. Học khi gặp từ trong bài cũng được.
16 | Gốc nhỏ: đồ vật, nơi chốn | Con đường, hòn đảo, quả cầu, thân thể.
17 | Gốc nhỏ: tính chất, ý nghĩ | Sống, bằng, tin, giống, sạch.
18 | Gốc chỉ có một, hai từ | Nhiều gốc chung một trang, xếp theo chủ đề.
6 | Hai từ ghép lại | Hai từ ngắn thành một từ dài.
7 | Phần nhỏ đứng trước | un-, re-, a- và vài phần khác.
8 | Đuôi đứng sau | Đuôi cho biết từ đó là người, việc, tính chất hay cách làm.
`, `
re | re- r- | quay về, lùi lại, làm lại | return: quay trở về | L1f3e0
ex | ex- e- ef- es- | ra ngoài | exit: lối đi ra | Lo-exit
in | in- im- en- em- il- | vào trong, lên trên | in the box: ở trong hộp | L1f4e5
no | in- un- non- im- il- | không | incorrect: không đúng | L274c
sub | sub- sug- sup- suf- suc- sus- su- sou- | ở dưới, từ dưới lên | subway: đường tàu nằm dưới mặt đất | L1f687
trans | trans- | sang bên kia | translate: chuyển sang tiếng khác | L1f309
pro | pro- pur- por- | ra phía trước | progress: tiến lên phía trước | L23e9
per | per- | xuyên qua, trọn vẹn | permanent: ở lại suốt, vĩnh viễn | L1f309
ad | ad- ac- an- af- ag- ap- as- at- a- | tới, về phía | add: đặt thêm vào | L2795
de | de- | xuống, rời ra | decrease: giảm xuống | L2b07
con | con- com- co- col- cor- | cùng nhau; gom hết lại nên cũng là “hẳn” | connect: nối lại với nhau | L1f517
intro | intro- | vào bên trong | intro: đoạn dẫn vào một bài hát | L1f6aa
ob | ob- op- of- oc- o- | ngay trước mặt, chặn lại | obstacle: vật đứng chắn trước mặt | L1f6a7
inter | inter- enter- intel- | ở giữa, lẫn nhau | international: giữa các nước với nhau | L1f91d
super | super- sur- | ở trên | superman: người ở trên mức người thường | L1f9b8
dis | dis- dif- di- | ra xa, ra nhiều phía | distance: khoảng cách giữa hai thứ đứng xa nhau | L2194
ab | abs- ab- | rời khỏi | absent: vắng mặt, đang ở chỗ khác | L1f6b6
pre | pre- | trước | preview: xem trước | L1f51c
post | post- | sau | p.m. = post meridiem: sau buổi trưa | L1f307
ante | ante- an- anti- | trước | a.m. = ante meridiem: trước buổi trưa | L1f305
auto | auto- | tự mình | automatic: tự động | L1f916
manu | manu- main- mani- | bàn tay | manual: làm bằng tay | L270b
uni | uni- | một | unit: một đơn vị | Ln-1
contro | contro- contra- | ngược lại | contrast: trái ngược nhau | L1f500
se | se- | tách khỏi, không có | select: chọn riêng ra | L2702
tele | tele- | ở xa | telephone: nói chuyện từ xa | L1f4de
ver | ver- veri- | thật | very: ban đầu nghĩa là “thật” | L2705
satis | satis- | đủ | satisfied: thấy đủ, hài lòng | L1f60c
bene | bene- | tốt | beneficial: có lợi | L1f44d
anni | anni- | năm | annual: hằng năm | L1f4c5
semi | semi- | một nửa | semifinal: trận bán kết | L1f313
infra | infra- | bên dưới | infrared: hồng ngoại, dải nằm dưới màu đỏ | L2b07
certi | certi- | chắc chắn | certain: chắc chắn | L2714
parti | parti- | phần | part: một phần | L1f9e9
pesti | pesti- | sâu bọ gây hại | pest: con vật gây hại | L1f41b
plat | plat- | phẳng | plate: cái đĩa phẳng | L1f37d
ju | ju- justi- | luật | just: đúng luật, công bằng | L2696
circum | circum- | xung quanh | circle: vòng tròn | L2b55
multi | multi- | nhiều | multimedia: nhiều loại phương tiện | Ln-4
du | du- | hai | duo: nhóm hai người | Ln-2
sy | syn- sy- sym- | cùng nhau | synchronize: làm cho chạy cùng lúc | L1f91d
dia | dia- | xuyên qua, ngang qua | diameter: đường đo xuyên qua tâm | Lt-dia
apo | apo- | rời khỏi | apostrophe: dấu cho biết một chữ đã bị bỏ đi | L1f6b6
ana | ana- | theo, dựa theo | analogy: so theo điểm giống nhau | L1f4c8
bio | bio- | sự sống | bio: tiểu sử, viết về cuộc đời một người | L1f33f
techno | techno- | tay nghề, kỹ thuật | tech: công nghệ | L1f916
psycho | psycho- | tâm trí | psychiatrist: bác sĩ tâm thần | L1f9e0
metro | metro- | đo | meter: cái đồng hồ đo | L1f4cf
photo | photo- | ánh sáng | photo: ảnh, hình do ánh sáng vẽ ra | L1f4f7
histo | histo- | vật dựng đứng | histogram: biểu đồ cột đứng | Lt-hist
quali | quali- | như thế nào | quality: chất lượng, thứ đó như thế nào | L2705
noti | noti- | được biết | notice: thấy, để ý tới | L1f514
classi | classi- | nhóm, hạng | class: một lớp | L1f4c1
clari | clari- | trong, rõ | clear: trong, rõ | L1f48e
modi | modi- | mức, khuôn khổ | mode: kiểu, chế độ | L1f39b
terri | terri- | sợ | terror: nỗi kinh hoàng | L1f631
magni | magni- | lớn | magnify: phóng to | L1f50d
arti | arti- | tay nghề | art: nghệ thuật, tay nghề | L1f3a8
thermo | thermo- | nhiệt, nóng | thermal: thuộc về nhiệt | L1f321
micro | micro- | rất nhỏ | microscope: kính để nhìn vật rất nhỏ | L1f52c
geo | geo- | đất | geography: môn địa lý, vẽ và tả mặt đất | L1f30d
amb | amb- ambi- | vòng quanh, cả hai phía | ambient: ở xung quanh | L1f504
equi | equi- | bằng nhau | equal: bằng nhau | Lt-equil
extra | extra- | ở ngoài | extra: thêm, ngoài số đã định | L2795
hypo | hypo- | bên dưới | hypodermic: ở dưới da | L2b07
proto | proto- | đầu tiên | prototype: bản mẫu đầu tiên | L1f947
pos | pos- | ở vị trí làm chủ | position: vị trí | L1f4cd
`, `
# port | 1 | port | mang | port | portare | Một người mang chiếc hộp đi từ chỗ này sang chỗ khác.
! Trong tiếng Latin, *portare* nghĩa là mang, vác. Người khuân vác ở ga trong tiếng Anh vẫn gọi là *porter*.
? Port nghĩa là “cảng” mà? | Đúng, *port* đứng một mình là cảng: *airport*, *seaport*. Từ đó đến từ một từ Latin khác, *portus* (bến cảng). Hai từ khác nhau nhưng viết giống nhau. Cách phân biệt: khi *port* đứng sau một tiền tố như re-, trans-, sup-, im-, ex- thì nó là “mang”.
report | re-:về + port | mang tin về → báo cáo, kể lại
= Phóng viên đi tới nơi xảy ra chuyện, rồi mang tin về cho mọi người ở nhà. Mang tin về để kể lại chính là báo cáo.
~ L. reportare: to bear or bring back
% _ 1f3da@34,76,48 1f3e0@168,76,46 1f6b6@104,80,42<56,80 1f4f0@126,54,22<78,54 >62,30,146,30
+ reporter | người đi lấy tin rồi mang về
+ reporting
support | sup-:từ dưới lên + port | mang từ bên dưới → ủng hộ, đỡ
= Bốn cái cột đứng ở dưới và mang cả tòa nhà trên mình. Có cột thì nhà không đổ. Người ủng hộ bạn cũng vậy: đứng phía sau và đỡ bạn lên.
~ L. supportare: to carry, convey; sub under + portare
% _ 1f3db@100,44,58 |60,74,10,30,#8d89b8 |84,74,10,30,#8d89b8 |108,74,10,30,#8d89b8 |132,74,10,30,#8d89b8 >28,100,28,50 >172,100,172,50
+ supporter
* supportive | /səˈpɔːrtɪv/ | hay giúp đỡ, động viên |  | My boss was very supportive when I was learning English. | Sếp tôi rất động viên khi tôi học tiếng Anh. | 1f917
transport | trans-:sang bên kia + port | mang sang bên kia → chở, vận chuyển
= Hàng ở bên này sông, người mua ở bên kia. Mang hàng sang bên kia là vận chuyển.
~ L. transportare: trans across + portare to carry
% ~78,92,44 |0,92,78,28,#cfe3bf |122,92,78,28,#cfe3bf |70,86,60,8,#a8623c 1f69a@146,66,46<44,66 >58,34,144,34
+ transportation
import | im-:vào + port | mang vào → nhập khẩu
= Tàu mang hàng từ nước ngoài vào nước mình. Việt Nam mang máy móc vào thì gọi là nhập máy móc.
~ L. importare: to bring in
% ~0,84,96 |96,78,104,42,#cfe3bf "nước_mình@150,112,12 1f6a2@52,72,48 1f4e6@142,60,34<70,60 >72,30,138,30
+ importance | *important* cũng là “mang vào”: chuyện mang theo hệ quả lớn thì quan trọng
* importer | /ɪmˈpɔːrtər/ | nhà nhập khẩu |  | The importer checks every box at the port. | Nhà nhập khẩu kiểm tra từng thùng hàng ở cảng. | 1f9d1-200d-1f4bc
export | ex-:ra + port | mang ra → xuất khẩu
= Ngược với *import*: mang hàng từ nước mình ra nước ngoài để bán.
~ L. exportare: ex out + portare to carry
% ~104,84,96 |0,78,104,42,#cfe3bf "nước_mình@50,112,12 1f3ed@36,58,42 1f4e6@148,56,34<70,60 1f6a2@150,82,40 >70,28,140,28
* exporter | /ɪkˈspɔːrtər/ | nhà xuất khẩu |  | Vietnam is a big exporter of coffee. | Việt Nam là nước xuất khẩu cà phê lớn. | 2615
portable | port + -able:có thể | có thể mang theo → xách tay, di động
@ /ˈpɔːrtəbl/ | xách tay, dễ mang theo | He told Engel that he was calling from a real, portable phone. | Ông nói với Engel rằng mình đang gọi từ một chiếc điện thoại cầm tay thật sự. | 2
= Máy tính để bàn thì phải để yên một chỗ. Máy tính xách tay thì mang theo được, nên gọi là *portable*.
~ L. portabilis, from portare: to carry
% _ 1f6b6@74,74,52 1f4bb@112,82,32 >126,50,176,50
rapport | r-:lại, về + ap-:tới + port | mang tới mang lui cho nhau → sự hòa hợp, thân thiện
= Bạn mang chuyện của mình tới, người kia mang chuyện của họ lại. Trao qua trao lại như vậy thì hai người thành thân.
~ F. rapporter: to bring again or back; re- + L. apportare to bring
% _ 1f9d1@40,70,44 1f468@160,70,44 1f4ac@40,30,28 1f4ac@160,30,28 >66,58,134,58 >134,80,66,80
x portion, proportion | thuộc một gốc khác, nghĩa là “phần”.

# spect | 1 | spect | nhìn | spect, spec, pect, spic, spis | specere | Một người đứng nhìn con thuyền ở xa.
! Latin *specere* nghĩa là nhìn. Khi ghép vào giữa từ, nó hay viết là *spect*, đôi khi là *spic*. Sau *ex-*, chữ s bị nuốt vì x đã có sẵn âm s, nên còn *pect*: *expect*.
inspect | in-:vào trong + spect | nhìn vào bên trong → kiểm tra
@ /ɪnˈspekt/ | kiểm tra kỹ | Instead, the next time you inspect a part, try to think critically about your own attention. | Thay vào đó, lần tới khi kiểm tra một chi tiết, hãy thử suy nghĩ một cách phê phán về sự chú ý của chính mình. | 0
= Bạn không chỉ liếc bên ngoài mà cầm sản phẩm lên, nhìn kỹ vào từng góc. Nhìn vào bên trong như thế là kiểm tra.
~ L. inspicere: in in + specere to look at
% 1f4e6@120,68,62 1f50d@84,54,48<40,34 >34,96,82,78
+ inspection
+ inspector
expect | ex-:ra + pect | nhìn ra ngoài, ngóng → mong đợi, nghĩ là sẽ có
= Bạn đặt hàng và nghĩ hôm nay hàng tới, nên cứ nhìn ra cửa sổ ngóng xe. Nhìn ra ngóng nghĩa là bạn tin điều đó sẽ xảy ra.
~ L. exspectare: to look out for, await
% 1fa9f@52,60,70 1f440@52,60,30 1f69a@164,82,38<196,82 >92,60,136,72
+ expected
+ unexpected | un- là “không”: không ai ngóng chờ, nên bất ngờ
+ expectation
respect | re-:ngoái lại + spect | ngoái lại nhìn → tôn trọng
= Một người đáng quý đi qua, bạn dừng lại và ngoái nhìn. Người bạn không để ý thì bạn đi luôn. Đáng để ngoái nhìn nghĩa là đáng tôn trọng.
~ L. respicere: to look back
% _ 1f6b6@44,78,44 1f475@148,72,50 1f451@148,38,26 >70,50,114,50
* respectful | /rɪˈspektfl/ | lễ phép, tôn trọng | -ful là “đầy”: đầy sự tôn trọng | Be respectful when you write to a customer. | Hãy viết lễ phép khi bạn viết cho khách hàng. | 1f647
suspect | su-:từ dưới lên + spect | liếc nhìn từ dưới lên → nghi ngờ
= Khi nghi ai, bạn không nhìn thẳng mà cúi mặt rồi liếc mắt lên nhìn trộm. Cái liếc đó là nghi ngờ.
~ L. suspicere: to look at secretly, to mistrust
% 1f928@54,82,56 1f464@148,44,56 -78,72,124,50,2,#8d89b8 >78,96,122,66
* suspicious | /səˈspɪʃəs/ | nghi ngờ; đáng ngờ | *spect* viết thành *spic* | Governments that wanted to control their people were suspicious of a language that connected ordinary people in different countries. | Những chính quyền muốn kiểm soát người dân đều nghi ngờ một ngôn ngữ kết nối những người bình thường ở các nước khác nhau. | 1f9d0
spectator | spect + -ator:người | người đến để nhìn → khán giả
= Người đến sân không đá bóng, chỉ ngồi nhìn. Đó là khán giả.
~ L. spectare: to look at, behold
% |0,84,200,36,#a9d39a 26bd@154,90,26 1f465@46,66,60 >82,60,136,84
+ spectacular | cảnh đáng để nhìn, nên ngoạn mục
perspective | per-:xuyên qua + spect + -ive | nhìn xuyên qua → góc nhìn, quan điểm
= Nhìn qua một khung cửa, bạn chỉ thấy cảnh từ chỗ mình đứng. Người đứng chỗ khác thấy khác. Vì vậy *perspective* là góc nhìn của mỗi người.
~ L. perspicere: to look through
% 1f9cd@34,74,50 [84,16,38,88 1f3d4@160,64,50 >50,54,134,54
aspect | a-:về phía + spect | nhìn về một phía → khía cạnh
= Một ngôi nhà có mặt trước, mặt bên. Bạn nhìn về phía nào thì thấy mặt đó. Mỗi mặt của một vấn đề là một khía cạnh.
~ L. aspicere: ad to + specere to look
% _ 1f3e0@100,66,64 1f441@24,48,28 1f441@176,48,28 >42,54,64,62 >158,54,136,62
prospect | pro-:phía trước + spect | nhìn ra phía trước → triển vọng
= Đứng trên đồi nhìn về phía trước, bạn thấy con đường mình sắp đi. Điều thấy ở phía trước là triển vọng.
~ L. prospicere: to look forward
% |0,88,70,32,#a9d39a |70,102,130,18,#cfe3bf 1f9cd@40,62,48 1f305@164,66,52 >62,48,132,60
specific | spec + -ific:làm thành | làm thành một loại riêng → cụ thể, riêng biệt
= Latin *species* là “dáng vẻ nhìn thấy”, rồi thành “loài, loại”. Nói *specific* là chỉ đúng một loại, không nói chung chung.
~ L. species a particular sort + facere to make
% 1f7e0@40,62,34 1f7e0@84,62,34 1f7e2@128,62,34 1f7e0@172,62,34 >128,14,128,38
+ species | những con vật có cùng dáng vẻ thì là một loài
+ specifically
+ specify | -ify là làm cho: ghi cho rõ từng điều
+ specification | việc ghi rõ từng điều; ở xưởng gọi tắt là *spec*
specimen | spec + -imen:vật | vật đưa ra để nhìn → mẫu vật
@ /ˈspesɪmən/ | mẫu vật, mẫu thử | We cut the specimen and looked at it under a microscope. | Chúng tôi cắt mẫu thử và xem nó dưới kính hiển vi. | 2
= Người ta lấy ra một miếng nhỏ để nhìn kỹ dưới kính hiển vi. Miếng đó là mẫu vật.
~ L. specimen, from specere: to look, behold
% 1f52c@70,62,72 1f9eb@142,80,40 >142,26,142,56
despite | de-:xuống + spit(e) | nhìn xuống, coi thường → bất chấp, mặc dù
= Trời mưa nhưng bạn nhìn xuống cơn mưa, coi nó không đáng gì, và vẫn đi. Bất chấp mưa: *despite the rain*.
~ L. despicere: to look down upon
% 1f327@100,32,54 _ 1f6b6@100,82,42<60,82 >126,82,170,82
speculate | spec + -ulate | nhìn từ trạm canh → suy đoán
= Lính trên chòi canh thấy bụi bay ở xa, chưa thấy rõ ai, nên đoán: có thể là quân địch. Nhìn chưa rõ rồi đoán là *speculate*.
~ L. speculari: to spy out, from specula a lookout, specere to look
% _ |40,50,34,54,#a8623c 1f9d1@57,36,30 1f32b@156,84,44 2753@156,46,30 >78,40,128,66
+ speculation
special | spec + -ial:thuộc về | thuộc một loại riêng, nhìn là thấy khác → đặc biệt
@ /ˈspeʃl/ | đặc biệt | But some families have a box of old silver for special days. | Nhưng vài gia đình có một hộp đồ bạc cũ cho những ngày đặc biệt. | 0
= Trong một rổ trứng trắng có một quả vàng. Nhìn vào là thấy nó thuộc loại khác.
~ L. specialis, from species: a particular sort; specere to look
% 1f95a@44,70,38 1f95a@80,70,38 1f95a@152,70,38 1f31f@116,68,44 >116,14,116,40
+ especially
+ specialist | -ist là người: người giỏi riêng một việc
+ specialize | -ize là làm thành: chỉ làm riêng một việc

# press | 1 | press | ép, ấn | press | premere | Tấm ép đi xuống, ấn hình ngôi sao vào khối đất.
! Từ này dễ nhớ vì *press* đứng một mình đã nghĩa là ấn: *press the button* (bấm nút). Latin là *premere*.
press | press | ép, ấn → máy ép, máy in → báo chí
= Máy in cũ ép tờ giấy xuống mặt chữ. Vì báo được in bằng máy ép, người ta gọi báo chí là *the press*.
~ L. premere, pressum: to press
% 1f4f0@100,86,48 |62,30,76,16,#7d78a8 |94,6,12,26,#9d99c2 >40,26,40,60 >160,26,160,60
* pressing | /ˈpresɪŋ/ | đang ấn, đang ép; (việc) gấp, cấp bách | *press* + -ing. Việc gấp như đang ép vào bạn, bắt bạn làm ngay | In another position, it closed an electrical circuit, and the computer believed that a person was pressing the button. | Ở vị trí khác, nó đóng một mạch điện, và máy tính tin rằng có người đang bấm nút. | 23f0
pressure | press + -ure:kết quả | sự ép → áp suất, áp lực
= Bơm nhiều hơi vào lốp, hơi ép vào thành lốp: đó là áp suất. Công việc ép vào bạn: đó là áp lực.
~ L. pressura, from premere: to press
% 1f6de@100,60,70 >20,60,56,60 >180,60,144,60 >100,4,100,20
express | ex-:ra + press | ép ra ngoài → diễn đạt, bày tỏ
= Ý nghĩ nằm trong đầu, không ai thấy. Bạn phải “ép” nó ra thành lời thì người khác mới hiểu.
~ L. exprimere: ex out + premere to press
% 1f9e0@50,64,56 1f4ac@148,48,54<70,60 >84,78,126,66
+ expression
* espresso | /eˈspresoʊ/ | cà phê espresso | tiếng Ý, nghĩa là “được ép ra”: nước nóng bị ép qua bột cà phê | There is also a tiny demi cup of 3 ounces for espresso. | Ngoài ra còn có cốc demi bé xíu 3 ao-xơ dành cho espresso. | 2615
impress | im-:vào + press | ấn vào → gây ấn tượng
= Ấn con dấu vào sáp thì dấu còn lại. Một người “ấn” vào trí nhớ của bạn thì bạn nhớ mãi: đó là gây ấn tượng.
~ L. imprimere: in in, on + premere to press
% |50,82,100,20,#d8412f 2b50@100,92,18 |90,14,20,34,#8a4a2b |74,48,52,12,#5b2f1a >44,20,44,72 >156,20,156,72
+ impression | dấu còn lại trong đầu
+ impressive
+ impressed
depressed | de-:xuống + press + -ed:bị | bị ép xuống → chán nản, trầm uất
= Có gì nặng ép bạn xuống, bạn không ngẩng đầu lên được. Lòng nặng như vậy là chán nản.
~ L. deprimere: to press down
% 1f61e@100,84,48 1faa8@100,34,50<100,20 >36,18,36,72 >164,18,164,72
+ depressing
+ depression | chỗ bị ép lún xuống; lúc kinh tế đi xuống cũng gọi như vậy
compress | com-:lại với nhau + press | ép lại với nhau → nén
@ /kəmˈpres/ | nén, ép chặt lại | The machine compresses the plastic before it goes into the mold. | Máy nén nhựa trước khi nhựa đi vào khuôn. | 2
= Ép từ mọi phía cho các phần sát vào nhau thì vật nhỏ lại. Nén khí, nén tệp đều là *compress*.
~ L. comprimere: to press together
% 1f9fd@100,60,46 >16,60,66,60 >184,60,134,60
* compression | /kəmˈpreʃn/ | sự nén, lực nén |  | Compression makes the spring shorter. | Lực nén làm lò xo ngắn lại. | t-clamp
suppress | sup-:xuống dưới + press | ép xuống dưới → đè nén, dập tắt
@ /səˈpres/ | đàn áp, dập tắt; nén lại | He tried to suppress a laugh during the meeting. | Anh ấy cố nén cười trong cuộc họp. | 2
= Có thứ muốn nổi lên, bạn ấn nó xuống và giữ ở dưới. Nén tiếng cười, dập đám cháy đều là *suppress*.
~ L. supprimere: sub under + premere to press
% 1f602@100,88,42 270b@100,42,50<100,24 >46,20,46,72

# duc | 1 | duc | dẫn, đưa | duc, duct | ducere | Một người dẫn con bò đi theo mình.
! Latin *ducere* nghĩa là đi trước để dẫn người khác theo. *Conductor* là người dẫn dàn nhạc. Từ nghĩa “dẫn”, nó mở rộng thành “đưa”: đưa ra, đưa vào, đưa lùi lại.
produce | pro-:ra phía trước + duc(e) | đưa ra phía trước → sản xuất, làm ra
= Trước đó chưa có gì. Xưởng làm việc, rồi đưa một chiếc xe mới ra trước mắt mọi người. Đưa ra được một thứ mới tức là làm ra nó, sản xuất ra nó.
~ L. producere: to bring forward, produce
% _ 1f3ed@48,68,66 1f697@154,88,40<74,88 >88,54,150,54
+ producer | người đưa sản phẩm ra
* product | /ˈprɑːdʌkt/ | sản phẩm | thứ đã được đưa ra | It was not a stupid idea, but it never became a product. | Đó không phải ý tưởng ngớ ngẩn, nhưng nó không bao giờ thành sản phẩm. | 1f4e6
+ production
* productive | /prəˈdʌktɪv/ | năng suất, làm được nhiều |  | The question was reasonable and practical: does better lighting make workers more productive? | Câu hỏi hợp lý và thiết thực: ánh sáng tốt hơn có làm công nhân năng suất hơn không? | 1f4c8
+ reproducibility | re- lại + produce tạo ra + -ibility khả năng: người khác đo lại có ra cùng kết quả không
introduce | intro-:vào trong + duc(e) | dẫn vào trong → giới thiệu
@ /ˌɪntrəˈduːs/ | giới thiệu; đưa vào dùng | The University of Warwick notes that you may need to introduce yourself differently to a recruiter, a classmate or a teacher. | Đại học Warwick lưu ý rằng bạn có thể cần giới thiệu bản thân khác nhau với một chuyên viên tuyển dụng, một bạn học hay một giáo viên. | 0
= Bạn dẫn một người mới vào phòng và nói tên người đó cho mọi người. Dẫn một người vào nhóm là giới thiệu.
~ L. introducere: intro within + ducere to lead
% [96,14,92,92 1f465@156,66,50 1f46b@60,70,54<34,70 >84,34,128,34
+ introduction
+ introductory
reduce | re-:lùi lại + duc(e) | đưa lùi lại → giảm
= Mức đang cao, bạn đưa nó lùi về mức thấp hơn. Lùi về mức thấp là giảm.
~ L. reducere: re back + ducere to lead
% |30,24,26,80,#d8412f |72,46,26,58,#f08a24 |114,68,26,36,#f1c84b |156,86,26,18,#6aa84f >42,12,166,72
+ reduction
education | e-:ra + duc + -ation:việc | nuôi dạy, dẫn dắt một đứa trẻ → giáo dục
= Thầy cô dẫn một đứa trẻ đi từng bước, từ chỗ chưa biết tới lúc tự làm được. Việc nuôi dạy đó là giáo dục.
~ L. educare: to bring up a child; related to educere, to lead out
% 1f469-200d-1f3eb@48,64,56 1f9d2@104,80,40<84,80 1f393@168,46,46 >118,56,146,46
+ educate | Latin *educare* là nuôi dạy một đứa trẻ, cùng họ với *educere*, “dẫn ra”
+ educated
+ educational
conduct | con-:cùng + duct | dẫn đi cùng nhau → tiến hành, điều hành
= Người chỉ huy dẫn cả nhóm làm cùng một việc, từ đầu tới cuối. Tiến hành một cuộc khảo sát cũng vậy: dẫn nó đi cho tới khi xong.
~ L. conducere: to bring together, lead
% 1f935@40,66,56 1f3bb@112,50,34 1f3ba@148,50,34 1f941@130,86,34 >62,34,94,40
* conductor | /kənˈdʌktər/ | người chỉ huy dàn nhạc; người soát vé trên tàu; chất dẫn điện | người dẫn; chất dẫn dòng điện đi qua | Later she wrote about following the conductor “along the corridor” to her compartment. | Sau này bà viết về việc theo người soát vé “dọc hành lang” đến khoang của mình. | 1f3bc
* semiconductor | /ˈsemikəndʌktər/ | chất bán dẫn | semi- là “một nửa”: dẫn điện nửa chừng | This factory makes semiconductor chips. | Nhà máy này làm chip bán dẫn. | o-circuit
deduct | de-:xuống, bớt đi + duct | đưa bớt đi → trừ đi
@ /dɪˈdʌkt/ | trừ đi, khấu trừ | The company deducts tax from my salary every month. | Công ty trừ thuế từ lương của tôi mỗi tháng. | 2
= Từ một khoản tiền, người ta đưa bớt một phần ra. Còn lại ít hơn: đó là khấu trừ.
~ L. deducere: de down, away + ducere to lead
% 1f4b0@66,60,64 1fa99@152,88,30<92,72 >104,42,146,64
duct | duct | cái dẫn → ống dẫn
@ /dʌkt/ | ống dẫn (gió, dây điện) | Cold air comes into the room through a duct. | Khí lạnh vào phòng qua một ống dẫn. | 2
= Ống dẫn gió, dẫn dây từ chỗ này sang chỗ khác. Chính là chữ *duct* đứng một mình.
~ L. ductus: a leading, conducting
% |24,48,152,24,#b7c4d6 1f4a8@100,60,26<40,60 >30,92,170,92

# ject | 1 | ject | ném, phóng | ject, jet | iacere | Một người ném quả bóng đi.
! Latin *iacere* nghĩa là ném. Trong tiếng Anh ngày nay, *ject* thường là phóng hoặc đẩy mạnh một thứ đi. *Jet* (máy bay phản lực, tia phun) cũng cùng gốc.
inject | in-:vào trong + ject | phóng vào trong → tiêm; phun nhựa vào khuôn
@ /ɪnˈdʒekt/ | tiêm; phun, ép vào | The machine injects hot plastic into the mold. | Máy phun nhựa nóng vào khuôn. | 0
= Ấn mạnh ống tiêm, thuốc phóng vào trong người. Máy ép nhựa cũng phóng nhựa nóng vào trong lòng khuôn.
~ L. injicere: to throw in
% t-inject@120,62,74 1f489@40,62,46<20,62 >44,100,92,100
+ injection | *injection molding* là ép phun
reject | re-:ngược lại + ject | ném trả lại → từ chối, loại bỏ
= Người ta đưa hàng tới, bạn không nhận và ném trả lại. Hàng bị ném trả là hàng bị loại.
~ L. rejicere: re back + jacere to throw
% 1f645@44,66,60 1f4e6@152,70,38<84,60 >82,36,142,36
+ rejection
eject | e-:ra + ject | ném ra → đẩy ra
@ /iˈdʒekt/ | đẩy ra, bật ra | The pins eject the part when the mold opens. | Các chốt đẩy sản phẩm ra khi khuôn mở. | 2
= Bấm nút, đĩa bật ra khỏi máy. Khuôn mở, chốt đẩy sản phẩm ra.
~ L. ejicere: e out + jacere to throw
% t-eject@66,60,78 1f4bf@156,60,38<96,60 >110,24,154,24
+ ejector | chốt đẩy: vật làm việc đẩy ra
project | pro-:về phía trước + ject | ném về phía trước → chiếu lên; dự kiến
= Máy chiếu ném ánh sáng về phía trước, hình hiện lên tường. Một *project* (dự án) là việc bạn “ném” về phía trước, về tương lai.
~ L. projicere: pro forward + jacere to throw
% 1f4fd@44,74,56 |144,20,8,84,#8d89b8 1f31f@166,58,30 >76,64,136,56
* projector | /prəˈdʒektər/ | máy chiếu |  | For many years, factories used the optical comparator, also called a profile projector. | Trong nhiều năm, các nhà máy dùng máy chiếu biên dạng quang học, còn gọi là máy chiếu profile. | 1f4fd
object | ob-:chặn trước mặt + ject | ném ra chặn trước mặt → phản đối
= Ai đó đang nói, bạn ném lời của mình ra chặn trước mặt họ: “Tôi không đồng ý!” Đó là phản đối.
~ L. objicere: to throw or put before, to oppose
% 1f5e3@34,62,48 26d4@102,60,38<150,60 1f645@166,66,54
+ objective | thứ được đặt ngay trước mắt để nhắm tới: mục tiêu
subject | sub-:ở dưới + ject | bị đặt ở dưới → phải chịu, có thể bị
= Ai ở dưới thì phải chịu quyết định của người ở trên. *Subject to change* là “có thể bị thay đổi”.
~ L. subjicere: to throw, lay or place under
% 1f454@100,26,38 |40,48,120,8,#8d89b8 1f464@100,88,46 >46,60,46,96 >154,60,154,96
adjective | ad-:vào cạnh + ject + -ive | từ ném vào cạnh danh từ → tính từ
@ /ˈædʒɪktɪv/ | tính từ | The system is consistent: every noun ends in -o, and every adjective ends in -a, so bona means “good,” and the opposite, malbona, means “bad.” | Hệ thống rất nhất quán: mọi danh từ tận cùng bằng -o, và mọi tính từ tận cùng bằng -a, nên bona nghĩa là “tốt”, và từ trái nghĩa, malbona, nghĩa là “xấu”. | 2
= Có danh từ *car*, bạn ném thêm một từ vào cạnh: *red car*. Từ được thêm vào đó là tính từ.
~ L. adjicere: to throw to, to add to
% "red@50,68,30,#d8412f "car@136,68,30 1f697@136,96,30 >50,16,50,38
jet | jet | tia phóng ra → tia phun; máy bay phản lực
= Động cơ phóng một luồng khí ra phía sau nên máy bay lao về phía trước.
~ L. jactus: a throwing, from jacere
% 2708@138,54,64<90,72 1f4a8@58,80,40 >60,104,18,112

# vis | 1 | vis, view | thấy | vis, vid, view, vey, vic | videre | Con mắt thấy quả táo.
! Latin *videre* nghĩa là thấy. *Video* trong tiếng Latin nghĩa đen là “tôi thấy”. Chữ *view* cũng từ gốc này nhưng đi qua tiếng Pháp nên viết khác.
view | view | cái thấy được → cảnh; cách thấy → quan điểm
= Mở cửa sổ, bạn thấy núi: đó là *view*. Cách bạn “thấy” một vấn đề cũng là *view*: quan điểm.
~ F. vue, from L. videre: to see
% 1fa9f@100,60,96 1f3d4@100,62,40
+ viewer
+ viewpoint | point là điểm: chỗ đứng để nhìn
+ overview | over là trên: nhìn từ trên xuống, thấy toàn bộ
review | re-:lại + view | xem lại → rà soát, đánh giá
= Báo cáo đã viết xong, bạn cầm lên xem lại một lần nữa để tìm lỗi. Xem lại là *review*.
~ F. revoir, L. revidere: to see again
% 1f4cb@104,62,70 1f440@162,44,36 1f504@42,62,40
interview | inter-:lẫn nhau + view | nhìn nhau → phỏng vấn
@ /ˈɪntərvjuː/ | phỏng vấn; buổi phỏng vấn | A job interview often starts before you meet the manager. | Một buổi phỏng vấn xin việc thường bắt đầu trước khi bạn gặp người quản lý. | 0
= Hai người ngồi đối diện, người này nhìn người kia và hỏi chuyện. Người tuyển dụng gặp bạn như vậy là phỏng vấn.
~ F. s’entrevoir: to visit each other; inter between + videre to see
% 1f9d1-200d-1f4bc@44,66,56 1f469-200d-1f4bc@156,66,56 >70,46,130,46 >130,66,70,66
+ interviewer
evidence | e-:ra, rõ ra + vid + -ence | thứ làm cho thấy rõ → bằng chứng
= Bạn nói miệng thì chưa ai tin. Bạn đưa dấu vân tay ra, ai cũng thấy rõ. Thứ cho người ta thấy rõ là bằng chứng.
~ L. evidens: e out + videre to see
% 1f50d@92,56,72 1f463@84,50,28 1f4a1@164,50,40
+ evident | thấy rõ, hiển nhiên
provide | pro-:trước + vid(e) | thấy trước → cung cấp, lo sẵn
= Mẹ thấy trước trời sẽ mưa nên chuẩn bị ô và đưa cho bạn. Thấy trước rồi đưa thứ cần dùng: đó là cung cấp.
~ L. providere: pro before + videre to see
% 1f469@50,68,56 1f327@158,28,40 2602@118,78,40<80,78 >96,36,136,30
supervise | super-:từ trên + vis(e) | nhìn từ trên xuống → giám sát
@ /ˈsuːpərvaɪz/ | giám sát | She supervises six people on the night shift. | Cô ấy giám sát sáu người ở ca đêm. | 2
= Người quản lý đứng trên cao nhìn xuống cả xưởng xem mọi người làm có đúng không.
~ L. super over + visere: to look at attentively
% |20,46,60,8,#8d89b8 1f9d1-200d-1f4bc@50,24,42 1f477@96,86,36 1f477@134,86,36 1f477@172,86,36 >74,30,122,62
+ supervisor
visible | vis + -ible:có thể | có thể thấy → nhìn thấy được
= Trời quang, hòn đảo ở xa hiện ra: bạn thấy được nó. Trời mù thì không thấy, là *invisible*.
~ L. visibilis, from videre: to see
% 1f441@36,58,48 1f3dd@158,64,54 >66,58,124,62
* invisible | /ɪnˈvɪzəbl/ | vô hình, không thấy được | in- ở đây là “không” | So the island is invisible, but its shape is already in the water. | Vậy là hòn đảo không nhìn thấy được, nhưng hình dạng của nó đã có trong nước. | 1f47b
+ visual | thuộc về việc nhìn, bằng mắt
+ vision | khả năng nhìn; điều nhìn thấy trong đầu về tương lai
visit | vis + -it | đi để thấy → đến thăm
@ /ˈvɪzɪt/ | thăm, đến thăm | So if you visit Modena, look at the bucket and be friendly to it. | Vậy nếu bạn tới thăm Modena, hãy nhìn cái xô và đối xử tử tế với nó. | 0
= Lâu không gặp bà, bạn đi tới nhà để thấy mặt bà. Đi để thấy là đi thăm.
~ L. visere: to go to see
% _ 1f6b6@66,80,42<24,80 1f3e1@150,68,60 1f475@120,86,34 >30,34,110,34
video | vid + -eo:tôi | “tôi thấy” → video
@ /ˈvɪdioʊ/ | video | Search the web for “spider ballooning”, and choose a short video. | Hãy tìm trên web “spider ballooning”, và chọn một đoạn phim ngắn. | 0
= *Audio* là “tôi nghe”, *video* là “tôi thấy”: một thứ để nghe, một thứ để xem.
~ parts: L. video: I see
% 1f4f9@62,60,64 1f440@152,60,44 >98,60,126,60
television | tele-:từ xa + vis + -ion:việc | thấy từ xa → ti vi
@ /ˈtelɪvɪʒn/ | ti vi, truyền hình | Years later, he told this story on television. | Nhiều năm sau, ông kể câu chuyện này trên truyền hình. | 0
= Trận bóng ở nước khác, bạn ngồi nhà vẫn thấy. Thấy được từ xa là *television*.
~ parts: Gr. tele far off + L. visio, from videre: to see
% 1f3df@40,40,50 1f4fa@148,72,64 >68,44,116,60
revise | re-:lại + vis(e) | nhìn lại → sửa lại
= Bạn nhìn lại bản vẽ cũ, thấy chỗ chưa đúng và sửa. Vì thế bản vẽ có *Rev. A*, *Rev. B*: Rev là *revision*.
~ L. revidere, revisum: to see again
% t-sheet@66,60,62 270f@112,72,40 "Rev._B@152,40,22
+ revision
advise | ad-:theo + vis(e) | nói theo điều mình thấy → khuyên
= Bạn kể chuyện của mình, bạn tôi nói: “Theo tôi thấy thì nên làm thế này.” Nói điều mình thấy là khuyên.
~ LL. advisare: ad + videre, visum to see
% 1f474@50,66,56 1f4ac@106,36,46 1f9d1@160,72,48 >78,62,132,66
* advice | /ədˈvaɪs/ | lời khuyên | danh từ, viết với c và đọc /s/; động từ *advise* đọc /z/ | But its first line of advice is still the best one for every guest. | Nhưng lời khuyên đầu tiên của nó vẫn là lời hay nhất cho mọi vị khách. | 1f4a1
survey | sur-:từ trên + vey | nhìn bao quát từ trên → khảo sát
= Đứng trên cao nhìn bao quát cả vùng, rồi ghi lại. Khảo sát ý kiến cũng là nhìn bao quát nhiều người.
~ OF. surveoir: sur over + L. videre to see
% 1f681@52,26,46 |0,86,200,34,#cfe3bf 1f3d8@120,78,56 1f333@176,80,36 >64,48,104,70
visa | vis + -a | tờ giấy đã được xem → thị thực
= Nhân viên đại sứ quán xem hộ chiếu của bạn, thấy ổn thì đóng dấu “đã xem”. Dấu đó là *visa*.
~ F. visa, from L. visus: seen; videre to see
% 1f4d8@116,64,66 2705@134,82,30<170,30 1f440@38,54,42 >64,58,84,60
x divide | thuộc một gốc khác, nghĩa là “chia”.

# struct | 2 | struct | xây, chồng lên | struct, stroy, stru | struere | Cần cẩu đặt viên gạch cuối lên bức tường.
! Latin *struere* nghĩa là chồng các thứ lên nhau, từ đó thành xây. *Structural engineer* là kỹ sư kết cấu.
structure | struct + -ure:kết quả | thứ được xây nên → cấu trúc, kết cấu
= Cột, dầm, tường ghép với nhau thành khung nhà. Cách các phần ghép lại với nhau là cấu trúc.
~ L. structura, from struere: to arrange, build
% 1f3d7@100,62,88
+ infrastructure | infra- là bên dưới: đường, điện, nước nằm dưới mọi thứ khác
instruct | in-:vào + struct | xây vào đầu → chỉ dẫn, hướng dẫn
@ /ɪnˈstrʌkt/ | hướng dẫn, chỉ dẫn | The manual instructs you to turn the machine off first. | Sách hướng dẫn chỉ bạn tắt máy trước. | 2
= Người dạy đặt từng viên kiến thức vào đầu bạn, viên này lên viên kia, tới khi bạn làm được.
~ L. instruere: to furnish, provide, instruct
% 1f9e0@136,62,64 1f9f1@60,34,24 1f9f1@60,62,24 1f9f1@60,90,24 >78,62,102,62
+ instruction
+ instructor
construct | con-:lại với nhau + struct | chồng lại với nhau → xây dựng
= Từng viên gạch được đặt sát nhau và chồng lên nhau cho tới khi thành bức tường.
~ L. construere: con together + struere to pile up
% 1f477@46,74,52 |96,80,28,14,#c4643f |126,80,28,14,#c4643f |156,80,28,14,#c4643f |111,64,28,14,#c4643f |141,64,28,14,#c4643f |126,48,28,14,#e07a4f >140,8,140,40
+ construction
* reconstruct | /ˌriːkənˈstrʌkt/ | xây lại; dựng lại (sự việc) | re- là “lại” | They reconstructed the old bridge after the war. | Họ xây lại cây cầu cũ sau chiến tranh. | 1f309
destroy | de-:gỡ xuống + stroy | gỡ cái đã xây xuống → phá hủy
= Người ta xây lên, còn bạn làm nó đổ xuống. Ngược với xây là phá.
~ L. destruere: de down + struere to pile up, build
% _ 1f3da@80,66,70 1f4a5@142,66,50 >178,30,178,92
+ destruction
* destructive | /dɪˈstrʌktɪv/ | có sức phá hoại, phá hủy | *destructive test* là thử phá hủy mẫu | A destructive test breaks the part to find its limit. | Thử phá hủy là làm vỡ sản phẩm để tìm giới hạn của nó. | 1f4a5
obstruct | ob-:chắn trước mặt + struct | chồng lên chắn trước mặt → cản trở
@ /əbˈstrʌkt/ | cản trở, chặn lối | Do not obstruct the exit with boxes. | Đừng để thùng hàng chặn lối ra. | 2
= Có người chất thùng hàng ngay trước cửa, bạn không đi được. Chất đồ chắn đường là cản trở.
~ L. obstruere: to build up before or against
% _ o-exit@160,56,50 1f4e6@112,88,30 1f4e6@112,60,30 1f4e6@112,34,26 1f6b6@44,80,44
instrument | in-:vào + stru + -ment:vật | thứ để dựng, để làm việc → dụng cụ, nhạc cụ
= Muốn làm việc thì phải có đồ nghề. Thước cặp là dụng cụ đo, đàn là nhạc cụ, đều gọi là *instrument*.
~ L. instrumentum, from instruere: to furnish, equip
% t-caliper@56,60,60 1f3bb@144,60,54

# tract | 2 | tract | kéo | tract, train, trait | trahere | Một người kéo thùng gỗ bằng dây.
! Latin *trahere* nghĩa là kéo. *Tractor* là máy kéo: đó là cách dễ nhớ nhất.
tractor | tract + -or:vật làm việc đó | vật để kéo → máy kéo
@ /ˈtræktər/ | máy kéo | The farmer pulls the cart with a tractor. | Người nông dân kéo xe bằng máy kéo. | 2
= Máy kéo đi trước, kéo theo cái cày hoặc thùng xe ở phía sau.
~ L. trahere, tractum: to draw
% _ 1f69c@140,72,60 -112,86,78,86,4,#7a5236 |28,68,50,24,#c98f4e >50,30,110,30
attract | at-:về phía mình + tract | kéo về phía mình → thu hút, hấp dẫn
= Nam châm kéo đinh về phía nó. Người hấp dẫn cũng như nam châm: kéo người khác lại gần.
~ L. attrahere: ad to + trahere to draw
% 1f9f2@46,62,60 1f529@128,46,26<174,46 1f529@128,82,26<174,82 >176,64,92,64
+ attractive
+ attraction | thứ kéo người ta đến; điểm du lịch
retract | re-:lùi lại + tract | kéo lùi lại → rút về
= Đầu đo chạm vào sản phẩm xong thì kéo lùi về, để khỏi va. Khoảng lùi đó là *retract*.
~ L. retrahere: to draw back
% t-retract@100,60,84 >168,86,168,26
contract | con-:lại với nhau + tract | kéo lại gần nhau → hợp đồng; co lại
= Nhựa nguội, các phần bị kéo sát vào nhau nên vật nhỏ lại: co ngót. Hai công ty bị “kéo” lại, buộc với nhau bằng tờ giấy: hợp đồng.
~ L. contrahere: con together + trahere to draw
% 1f91d@100,84,46 1f4c4@100,36,46 >16,60,62,60 >184,60,138,60
extract | ex-:ra + tract | kéo ra → lấy ra, chiết ra
= Nha sĩ kéo cái răng ra khỏi miệng. Lấy tinh chất ra khỏi lá cây cũng là kéo ra.
~ L. extrahere: ex out + trahere to draw
% 1f444@52,78,64 1f9b7@126,46,44<64,74 >82,62,104,52
* extraction | /ɪkˈstrækʃn/ | sự lấy ra, chiết ra, nhổ |  | The extraction of the tooth took five minutes. | Việc nhổ chiếc răng mất năm phút. | 1f9b7
distract | dis-:ra chỗ khác + tract | kéo đi chỗ khác → làm mất tập trung
= Bạn đang làm việc, điện thoại rung và kéo mắt bạn đi chỗ khác. Bị kéo đi như thế là mất tập trung.
~ L. distrahere: to draw asunder
% 1f4d6@44,76,48 1f441@96,50,30 1f4f3@164,44,46 >110,48,138,44
* distraction | /dɪˈstrækʃn/ | thứ làm mất tập trung |  | My phone is my biggest distraction. | Điện thoại là thứ làm tôi mất tập trung nhiều nhất. | 1f4f1
abstract | abs-:rời khỏi + tract | kéo rời khỏi vật thật → trừu tượng
= Có ba quả táo, ba cái ghế, ba con mèo. Kéo riêng con số “3” ra, bỏ hết đồ vật đi: số 3 là ý trừu tượng, không sờ được.
~ L. abstrahere: to draw from, separate
% 1f34e@28,40,26 1f34e@60,40,26 1f34e@44,72,26 "3@158,78,60,#5b4fa3 >78,58,132,58
subtract | sub-:ở dưới + tract | kéo bớt xuống dưới → trừ
@ /səbˈtrækt/ | trừ (trong phép tính) | Subtract the smaller number from the bigger one. | Lấy số lớn trừ đi số nhỏ. | 2
= Có năm quả, bạn kéo hai quả xuống. Còn ba. Đó là phép trừ.
~ L. subtrahere: to draw from beneath, remove
% 1f34a@40,36,28 1f34a@74,36,28 1f34a@108,36,28 1f34a@142,94,28<142,36 1f34a@174,94,28<174,36 >158,54,158,76
train | train | thứ được kéo → đoàn tàu; kéo dần tới chỗ giỏi → huấn luyện
= Đầu máy kéo theo một dãy toa ở sau, nên gọi là *train*. Huấn luyện là “kéo” một người đi dần theo mình.
~ OF. trahiner, from L. trahere: to draw
% _ 1f682@160,72,54 |70,60,56,32,#5b8fd0 |76,66,18,12,#ffffff |102,66,18,12,#ffffff |8,60,56,32,#5b8fd0 |14,66,18,12,#ffffff |40,66,18,12,#ffffff -64,90,134,90,4,#2b2850 >34,30,140,30
portrait | por-:ra + trait | kéo nét bút ra → bức chân dung
= Họa sĩ kéo từng nét bút ra trên giấy cho tới khi hiện khuôn mặt. Ở đây *por-* là *pro-* (ra trước), không phải *port* (mang).
~ F. portraire, L. protrahere: pro forth + trahere to draw
% 1f5bc@120,60,92 1f642@120,60,34 1f58c@46,72,48

# mot | 2 | mot, mov | chuyển động | mot, mov, mob | movere | Bánh xe lăn đi.
! Latin *movere* nghĩa là làm cho di chuyển. *Move* là dạng còn gần gốc nhất. *Motor* là thứ làm cho máy chuyển động.
move | mov(e) | làm cho đổi chỗ → di chuyển
= Cái ghế đang ở bên này, bạn đẩy sang bên kia. Nó đổi chỗ, tức là di chuyển.
~ L. movere: to move
% _ 1fa91@144,74,48<50,74 >66,30,136,30
+ movement
* movie | /ˈmuːvi/ | phim | hình biết chuyển động | At home, you just push a button to watch a movie. | Ở nhà, bạn chỉ cần bấm nút là xem được phim. | 1f3ac
+ motion
+ moving | câu chuyện làm lòng mình “động”, nên là cảm động
remove | re-:ra xa + mov(e) | dời ra xa → lấy đi, loại bỏ
= Có vật cản ở giữa đường, bạn dời nó ra chỗ khác. Lấy nó đi khỏi chỗ cũ là loại bỏ.
~ L. removere: re back, away + movere to move
% _ 1faa8@160,82,42<70,82 |20,104,100,6,#8d89b8 >84,42,152,42
remote | re-:ra xa + mot(e) | đã bị dời ra xa → xa xôi
= Một ngôi làng nằm tách ra tận trên núi, xa mọi nơi. *Remote control* là điều khiển từ xa.
~ L. remotus, from removere: to remove
% 1f3d9@36,74,50 26f0@158,62,68 1f6d6@158,84,22 >66,40,124,40
motor | mot + -or:vật làm việc đó | vật làm cho chuyển động → động cơ
= Có điện vào, động cơ quay và kéo cả máy chạy theo.
~ L. motor, from movere: to move
% o-engine@64,62,66 1f6de@148,62,58
+ motorcycle | cycle là bánh xe: xe hai bánh có động cơ
+ automotive | auto- là “tự”: xe tự chuyển động, thuộc ngành ô tô
emotion | e-:ra + mot + -ion:việc | lòng bị khuấy lên, trào ra → cảm xúc
= Đang bình thường, bạn nghe một tin và trong lòng dâng lên, nước mắt trào ra. Thứ dâng lên đó là cảm xúc.
~ L. emovere: to remove, shake, stir up
% 1f493@58,64,60<58,72 1f979@144,62,58 >84,50,114,50
+ emotional
promote | pro-:lên phía trước + mot(e) | đưa lên phía trước → thăng chức; quảng bá
= Nhân viên giỏi được đưa lên bậc trước mặt: thăng chức. Hàng mới được đẩy lên phía trước cho mọi người thấy: quảng bá.
~ L. promovere: to move forward
% |20,88,46,16,#b9b5da |70,68,46,36,#a39ed0 |120,46,46,58,#7d78a8 1f468-200d-1f4bc@142,24,38<92,46 >42,64,112,22
+ promotion
motivation | mot + -iv(e) + -ation:việc | thứ làm mình chuyển động → động lực
= Sáng sớm lạnh, bạn vẫn dậy đi học vì muốn có việc tốt hơn. Lý do làm bạn bật dậy và bước đi là động lực.
~ parts: from motive, L. movere: to move
% 1f3c3@56,72,50<30,72 1f3af@160,56,52 >84,56,128,56
* motive | /ˈmoʊtɪv/ | động cơ, lý do làm việc gì |  | The police do not know his motive. | Cảnh sát không biết động cơ của anh ta. | 1f575
+ motivate
+ motivated
mobile | mob + -ile:dễ | dễ di chuyển → di động
= Điện thoại bàn bị buộc vào dây. Điện thoại di động thì đi đâu cũng mang theo được.
~ L. mobilis, from movere: to move
% _ 1f6b6@70,76,48 1f4f1@110,58,30 1f4f6@150,44,34 >118,90,172,90
momentum | mo + -mentum:cái làm cho | sức đang chuyển động → đà
= Quả bóng đang lăn xuống dốc khó dừng lại, vì nó có đà. Một dự án đang chạy tốt cũng có đà.
~ L. momentum: movement, from movere to move
% -20,40,150,104,5,#8a6a3a -150,104,190,104,5,#8a6a3a 26bd@120,74,34<40,34 >60,28,118,52

# vent | 2 | vent | đến | ven, vent | venire | Một người đi đến trước cửa nhà.
! Latin *venire* nghĩa là đến. *Venue* là nơi mọi người đến dự sự kiện.
? Vent là lỗ thông hơi mà? | Đúng, *vent* đứng một mình (rãnh thoát khí trên khuôn) là từ khác, từ gốc nghĩa là “gió”. Sau tiền tố như in-, pre-, ad-, con- thì *vent* là “đến”.
event | e-:ra + vent | điều đến, xảy ra → sự kiện
@ /ɪˈvent/ | sự kiện | At a networking event, nobody asks for your full story; they ask, “What do you do?” | Ở một sự kiện giao lưu, không ai hỏi cả câu chuyện của bạn; họ hỏi: “Bạn làm nghề gì?” | 0
= Ngày thường trôi qua, rồi có một điều “đến”: đám cưới, buổi họp, trận đấu. Điều đến và xảy ra là sự kiện.
~ L. evenire: to happen, come out
% 1f4c5@56,62,60 1f389@146,60,56<184,30 >184,96,96,80
+ eventually | điều đến sau cùng: rốt cuộc
invent | in-:gặp, vào + vent | đi đến và gặp được → phát minh
= Bạn tìm mãi, thử mãi, rồi một hôm “đi tới” đúng ý tưởng chưa ai có. Tìm ra thứ mới là phát minh.
~ L. invenire: to come upon, to find
% _ 1f6b6@54,78,46<20,78 1f4a1@146,58,60 >80,40,112,40
+ invention
* inventor | /ɪnˈventər/ | nhà phát minh |  | An American inventor was showing a machine for carpets. | Một nhà phát minh người Mỹ đang giới thiệu một cái máy cho thảm. | 1f9d1-200d-1f52c
+ inventory | danh sách những thứ tìm thấy trong kho
prevent | pre-:trước + vent | đến trước → ngăn chặn
= Quả bóng sắp vào lưới, bạn chạy tới trước và chặn lại. Đến trước khi chuyện xấu xảy ra là ngăn chặn.
~ L. praevenire: prae before + venire to come
% _ 1f945@170,68,50 270b@126,62,38<126,24 26bd@52,70,26<16,70 >66,46,102,56
* prevention | /prɪˈvenʃn/ | sự phòng ngừa |  | For a quality engineer, Y2K is the clearest example of prevention. | Với một kỹ sư chất lượng, Y2K là ví dụ rõ nhất về phòng ngừa. | 1f6e1
+ preventive
adventure | ad-:tới + vent + -ure | điều sắp đến với mình → cuộc phiêu lưu
= Bạn bước vào rừng mà không biết điều gì sắp đến với mình. Vì không biết nên hồi hộp: đó là phiêu lưu.
~ L. advenire: to arrive
% 1f332@128,58,56 1f332@164,64,56 1f392@48,72,36 1f6b6@74,74,48 2753@146,26,28 >116,96,92,96
convention | con-:cùng nhau + vent + -ion:việc | cùng đến một chỗ → hội nghị; quy ước
= Người khắp nơi cùng đến một chỗ để bàn: hội nghị. Bàn xong, họ thống nhất một cách làm chung: quy ước.
~ L. convenire: con together + venire to come
% 1f3db@100,50,60 1f465@26,92,34 1f465@174,92,34 1f465@100,102,28 >44,78,72,60 >156,78,128,60
+ conventional | theo quy ước, nên thông thường
convenient | con-:cùng + ven + -ient | đến khớp với nhau → tiện lợi
= Bạn vừa ra tới bến thì xe buýt cũng vừa đến. Hai thứ đến đúng lúc với nhau: thật là tiện.
~ L. convenire: to come together, be suitable
% _ 1f68f@100,66,44 1f6b6@52,78,42<20,78 1f68c@152,74,48<186,74 >20,30,80,30 >186,30,122,30
+ convenience
intervention | inter-:vào giữa + vent + -ion:việc | việc đến đứng vào giữa → sự can thiệp
@ /ˌɪntərˈvenʃn/ | sự can thiệp | The fight stopped only after the intervention of the police. | Cuộc ẩu đả chỉ dừng sau khi cảnh sát can thiệp. | 2
= Hai người đang cãi nhau, người thứ ba bước vào đứng giữa. Bước vào giữa để thay đổi tình hình là can thiệp.
~ L. intervenire: inter between + venire to come
% 1f621@36,70,46 1f621@164,70,46 1f46e@100,70,50<100,30 >100,4,100,34
souvenir | sou-:từ dưới lên + ven + -ir | điều hiện lên trong đầu → đồ lưu niệm
@ /ˌsuːvəˈnɪr/ | đồ lưu niệm | The toe was put in a jar of alcohol, as a souvenir, and the jar stayed in their cabin for about fifty years. | Ngón chân được bỏ vào một lọ rượu làm kỷ niệm, và chiếc lọ nằm lại trong căn nhà gỗ của họ khoảng năm mươi năm. | 2
= Nhìn chiếc móc khóa mua ở Đà Lạt, chuyến đi cũ lại hiện lên trong đầu bạn. Món đồ gọi kỷ niệm đến là quà lưu niệm.
~ L. subvenire: to come up, come to mind
% 1f5fc@44,78,44 1f4ad@128,44,72 1f3d4@128,40,34 >66,64,92,52
revenue | re-:về + ven + -ue | tiền quay về → doanh thu
= Bạn bỏ tiền làm hàng rồi bán. Tiền từ khách quay về với bạn: đó là doanh thu.
~ F. revenir, L. revenire: to return
% 1f3ea@52,66,58 1f4b5@120,54,36<176,54 1f4b5@120,86,36<176,86 >180,24,96,24
venue | ven + -ue | nơi mọi người đến → địa điểm tổ chức
= Vé ghi giờ và chỗ. Chỗ mà ai cũng phải đến là *venue*.
~ F. venue: a coming, arrival; from venir, L. venire to come
% _ 1f3df@140,68,64 1f6b6@36,80,40<14,80 1f6b6@66,80,40<40,80 >34,40,96,40

# sign | 2 | sign | dấu | sign | signum | Con dấu để lại một dấu trên tờ giấy.
! Latin *signum* nghĩa là dấu, ký hiệu. *Sign* đứng một mình vẫn giữ đúng nghĩa đó. Trong *sign*, *design*, *resign* chữ g không đọc.
sign | sign | dấu → biển báo, dấu hiệu; ký tên
= Biển báo là một dấu cho bạn biết điều gì. Ký tên là để lại dấu của mình trên giấy.
~ L. signum: a mark, sign
% 1f6d1@56,58,54 270d@142,70,56 -112,98,176,98,3,#2b2850
+ signal
+ signature | dấu riêng của một người
design | de-:ra + sign | vạch dấu ra → thiết kế
@ /dɪˈzaɪn/ | thiết kế | In his design, the joints in the steel braces were welded. | Trong thiết kế của ông, các mối nối của thanh giằng thép được hàn. | 0
= Trước khi làm, người ta vạch từng nét ra giấy: chỗ này dài bao nhiêu, lỗ nằm ở đâu. Vạch ra trước như thế là thiết kế.
~ L. designare: to mark out
% t-sheet@120,60,76 270f@52,56,50 1f4d0@164,92,34
+ designer
* redesign | /ˌriːdɪˈzaɪn/ | thiết kế lại | re- là “lại” | We had to redesign the part because it was too weak. | Chúng tôi phải thiết kế lại chi tiết vì nó quá yếu. | 1f504
assign | as-:cho + sign | đánh dấu tên ai vào việc → giao việc
= Trên bảng việc, trưởng nhóm ghi tên bạn cạnh một dòng. Việc đã có dấu tên bạn: việc đó được giao cho bạn.
~ L. assignare: ad to + signare to mark out
% 1f4cb@66,60,72 1f9d1-200d-1f527@158,64,54 >96,50,130,56
+ assignment
+ assignable | gán được cho một nguyên nhân cụ thể
resign | re-:ngược lại + sign | đánh dấu ngược lại để hủy → từ chức
= Người La Mã ghi một dấu vào sổ, rồi ghi dấu ngược lại để hủy khoản đó. Bạn hủy việc giữ chức của mình: từ chức.
~ L. resignare: to unseal, annul, give up
% o-exit@164,56,46 1f4e6@74,86,24 1f468-200d-1f4bc@56,66,52 >90,56,132,56
significant | sign + -ific:làm ra + -ant | làm ra một dấu rõ → đáng kể, quan trọng
= Một thay đổi nhỏ thì không ai thấy. Thay đổi lớn để lại dấu rõ trên biểu đồ: thay đổi đáng kể.
~ L. significare: signum a sign + facere to make
% 1f4c8@86,62,86 1f534@126,34,18 1f446@126,66,26
+ significance
+ significantly

# tend | 2 | tend, tens | căng, hướng tới | tend, tent, tens | tendere | Hai bàn tay kéo căng một sợi dây.
! Latin *tendere* nghĩa là kéo căng, rồi thành “vươn tới, hướng tới”: bạn duỗi tay về phía nào tức là hướng về phía đó.
tent | tent | tấm vải được kéo căng → cái lều
= Tấm vải nằm dưới đất chưa phải là lều. Kéo căng bốn góc ra thì nó dựng lên thành lều.
~ L. tendere, tentum: to stretch
% _ 26fa@100,66,76 >62,92,24,100 >138,92,176,100
tense | tens(e) | bị kéo căng → căng thẳng
@ /tens/ | căng; căng thẳng | The atmosphere in the country was tense, because the Soviet Union was close to collapse. | Bầu không khí trong nước rất căng thẳng, vì Liên Xô đang gần sụp đổ. | 2
= Sợi dây bị kéo căng thì sắp đứt. Người lo lắng thì cơ cứng lại, đầu như dây căng: căng thẳng.
~ L. tensus, from tendere: to stretch
% 1f62c@100,44,48 -40,92,160,92,5,#d24a3a >46,106,16,106 >154,106,184,106
+ tension
+ intense | căng tới mức cao: mãnh liệt, dữ dội
attend | at-:tới + tend | hướng tới → có mặt, tham dự
= Có buổi họp, bạn hướng về đó và tới dự. *Pay attention* cũng vậy: hướng đầu óc về phía người đang nói.
~ L. attendere: to stretch to, to apply the mind to
% 1f9d1-200d-1f3eb@156,60,52 1fa91@64,82,36 1f9d1@62,58,42<20,58 >88,48,126,50
+ attention
+ attendee | người tham dự; -ee là người
* attendance | /əˈtendəns/ | sự có mặt; số người dự |  | Attendance at the safety training is required. | Bắt buộc phải có mặt ở buổi huấn luyện an toàn. | 1f4cb
intend | in-:vào + tend | hướng đầu óc vào → định làm
= Trong đầu bạn đã nhắm vào một việc, như cung đã giương về phía bia. Nhắm vào rồi thì là định làm.
~ L. intendere: to stretch out, intend
% 1f3f9@50,62,54 1f3af@156,62,56 >82,62,122,62
+ intention
+ intent
+ intended
* intentional | /ɪnˈtenʃənl/ | cố ý | có định trước | The mistake was not intentional. | Lỗi đó không phải cố ý. | 1f3af
pretend | pre-:ra phía trước + tend | giơ ra trước mặt → giả vờ
= Bạn giơ cái mặt nạ ra trước mặt mình. Người khác thấy mặt nạ, không thấy mặt thật: bạn đang giả vờ.
~ L. praetendere: to stretch forward, pretend
% 1f642@66,66,54 1f3ad@144,58,54<100,62 >88,28,130,28
tend | tend | nghiêng về một phía → có xu hướng
= Cây mọc cạnh cửa sổ luôn nghiêng về phía có nắng. Hay nghiêng về một phía là có xu hướng.
~ L. tendere: to stretch, direct one’s course
% 1fab4@70,70,58,r18 2600@164,34,46 >96,44,136,36
+ tendency
extend | ex-:ra + tend | kéo căng ra → kéo dài, mở rộng
= Kéo thước cuộn ra, nó dài thêm. Hạn nộp thứ Hai kéo sang thứ Sáu cũng là *extend*.
~ L. extendere: ex out + tendere to stretch
% t-tape@56,60,58 -84,76,170,76,8,#f1c84b >92,44,170,44
+ extension
+ extensive | đã kéo rộng ra: rộng, trên quy mô lớn
+ extent | kéo ra tới đâu: mức độ

# mit | 3 | mit, miss | gửi, thả đi | mit, miss, mis, mess | mittere | Một người gửi lá thư đi.
! Latin *mittere* nghĩa là gửi đi, thả cho đi. *Message* (tin nhắn) là thứ được gửi đi.
message | mess + -age:thứ | thứ được gửi đi → tin nhắn, lời nhắn
@ /ˈmesɪdʒ/ | tin nhắn, lời nhắn | One wrote down a message, and the other read it aloud, word by word. | Một người viết lời nhắn, và người kia đọc to lên, từng từ một. | 0
= Bạn viết vài chữ rồi bấm gửi. Thứ bay đi đó là *message*.
~ LL. missaticum, from L. mittere: to send
% 1f4f1@44,66,54 1f4ac@110,44,42<60,56 1f4f1@168,66,54 >72,84,142,84
mission | miss + -ion:việc | được gửi đi làm một việc → nhiệm vụ
= Phi hành đoàn được gửi lên không gian để làm một việc. Việc mà vì nó bạn được gửi đi là nhiệm vụ.
~ L. missio, from mittere: to send
% 1f30d@38,88,50 1f680@116,54,54<62,80 1f315@170,30,36 >70,106,130,92
missile | miss + -ile:vật | vật được phóng đi → tên lửa
@ /ˈmɪsl/ | tên lửa | For 38 minutes, nobody told them that there was no missile. | Suốt 38 phút, không ai nói với họ rằng chẳng có tên lửa nào. | 0
= Đá ném đi, giáo phóng đi, ngày xưa đều gọi là *missile*. Ngày nay là tên lửa.
~ L. missilis, from mittere: to send, to throw
% _ 1f680@128,46,56<56,84 1f4a8@60,88,36,r-30
permit | per-:qua + mit | thả cho đi qua → cho phép
= Người gác cổng nâng thanh chắn lên cho xe đi qua. Cho qua tức là cho phép.
~ L. permittere: to let through, to allow
% _ o-gate@92,60,60 1f697@158,86,38<36,86 >70,20,150,20
+ permission
admit | ad-:vào + mit | cho đi vào → nhận vào; thừa nhận
= Mở cửa cho người ta vào: bệnh viện nhận bệnh nhân. Để cho sự thật “vào” và nói ra: thừa nhận.
~ L. admittere: ad to + mittere to send, let go
% 1f3e5@136,60,74 1f6b6@66,80,44<24,80 >34,34,94,46
* admission | /ədˈmɪʃn/ | sự nhận vào; phí vào cửa; sự thừa nhận |  | Admission to the museum is free on Sunday. | Chủ nhật vào bảo tàng miễn phí. | 1f39f
submit | sub-:xuống dưới + mit | gửi tới đặt dưới tay người có quyền → nộp
= Bạn đặt bản báo cáo lên bàn sếp và chờ sếp quyết định. Đưa mình hoặc giấy tờ vào dưới quyền người khác là nộp.
~ L. submittere: sub under + mittere to send
% 1f9d1-200d-1f4bc@146,42,54 |110,72,76,8,#a8623c 1f4c4@128,92,32<44,92 >58,60,104,82
+ submission
+ resubmit | re- là “lại”: nộp lại
promise | pro-:ra trước + mis(e) | gửi lời ra trước → hứa
= Việc chưa làm, nhưng bạn đưa lời ra trước: “Mai tôi sẽ gửi.” Lời đi trước việc là lời hứa.
~ L. promittere: to put forth, promise
% 1f5e3@40,60,48 1f91e@98,46,40 1f4c5@160,60,48 >66,88,132,88
+ promising | như đang hứa một điều tốt sắp tới
commit | com-:cùng, hẳn + mit | giao hẳn vào tay ai → cam kết; phạm (lỗi)
= Bạn giao hẳn một việc cho ai, hoặc giao hẳn thời gian của mình cho một việc, không rút lại nữa: cam kết. Nghĩa “phạm tội, phạm lỗi” đã có từ tiếng Latin.
~ L. committere: to connect, to entrust
% 1f91d@100,62,72 >34,30,72,50 >166,30,128,50
+ commitment
+ commission | việc được gửi gắm, giao phó
+ committee | nhóm người được giao một việc
transmit | trans-:sang bên kia + mit | gửi sang bên kia → truyền
= Đài phát ở bên này gửi sóng sang máy thu ở bên kia. Bệnh truyền từ người này sang người kia cũng vậy.
~ L. transmittere: trans across + mittere to send
% 1f4e1@42,66,56 1f4fb@158,70,50 >76,40,130,40 >76,60,130,60
* transmission | /trænzˈmɪʃn/ | sự truyền, sự phát |  | Clean hands stop the transmission of disease. | Tay sạch ngăn bệnh lây truyền. | 1f4f6
emit | e-:ra + mit | thả ra → phát ra, thải ra
@ /iˈmɪt/ | phát ra, thải ra | Old trucks emit a lot of smoke. | Xe tải cũ thải ra nhiều khói. | 2
= Ống khói thả khói ra trời, bóng đèn thả ánh sáng ra xung quanh. Thả ra từ bên trong là *emit*.
~ L. emittere: to send out
% _ 1f3ed@66,68,64 2601@146,34,44<92,40 >96,58,150,58
+ emission
omit | o-:bỏ qua + mit | thả cho đi qua, không giữ → bỏ sót
@ /əˈmɪt/ | bỏ sót, lược bỏ | You omitted one dimension from the report. | Bạn đã bỏ sót một kích thước trong báo cáo. | 2
= Danh sách có năm dòng, bạn để một dòng trôi mất, không ghi vào. Bỏ sót là *omit*.
~ L. omittere: ob + mittere to let go
% |40,22,80,12,#8fb1c9 |40,42,80,12,#8fb1c9 [40,62,80,12 |40,82,80,12,#8fb1c9 |40,102,80,12,#8fb1c9 >126,68,176,68
dismiss | dis-:đi chỗ khác + miss | cho đi chỗ khác → cho nghỉ; gạt đi
= Hết giờ, thầy cho cả lớp ra về. Một ý kiến bị phẩy tay cho “đi chỗ khác” là bị gạt đi.
~ L. dis- apart + mittere: to send
% 1f44b@60,58,54 1f4ad@154,52,48<106,58 >94,94,166,94
x limit | thuộc một gốc khác, nghĩa là “ranh giới”.

# cept | 3 | cept, ceive | cầm lấy | cept, ceive, ceipt, cip, cap, cup | capere | Một người bắt lấy quả bóng.
! Latin *capere* nghĩa là cầm lấy, bắt lấy. *Capture* (bắt được) còn gần gốc nhất. Khi ghép sau tiền tố, *cap* đổi thành *cept*, *cip*, *ceive*.
capture | cap(t) + -ure:việc | việc cầm được → bắt giữ; chụp lại
= Lưới chụp xuống, con bướm nằm gọn trong tay bạn. Máy ảnh “bắt” khoảnh khắc cũng gọi là *capture*.
~ L. captura, from capere: to take
% 1f98b@68,58,48 1f4f8@150,60,56 >122,36,92,46
receive | re-:về + ceive | cầm về → nhận
= Người giao hàng đưa hộp, bạn đưa tay ra cầm về phía mình. Cầm về là nhận.
~ L. recipere: re back + capere to take
% 1f4e6@96,48,36<164,48 1f932@52,78,54 >170,86,96,86
+ receiver
+ reception | chỗ đón nhận khách: quầy lễ tân
+ receipt | giấy ghi là đã nhận; chữ p không đọc
+ recipient | người nhận
accept | ac-:về phía mình + cept | cầm về phía mình → chấp nhận
= Người ta đưa quà, bạn có thể đẩy đi hoặc kéo về phía mình. Kéo về phía mình là chấp nhận.
~ L. accipere: ad to + capere to take
% 1f642@44,60,54 1f381@114,64,42<166,64 2705@164,34,28 >176,96,90,96
+ acceptable
+ unacceptable | un- là “không”
except | ex-:ra + cept | cầm bỏ ra ngoài → trừ ra, ngoại trừ
= Trong rổ có năm quả táo và một quả lê. Bạn cầm quả lê bỏ ra ngoài: tất cả đều là táo, trừ quả đó.
~ L. excipere: to take or draw out
% 1f34e@36,52,30 1f34e@66,52,30 1f34e@36,84,30 1f34e@66,84,30 1f350@162,66,36<96,66 >100,34,152,34
+ exception
* exceptional | /ɪkˈsepʃənl/ | xuất sắc, khác thường | đứng ngoài số đông | Her work this year was exceptional. | Công việc của cô ấy năm nay thật xuất sắc. | 1f31f
concept | con-:gom lại + cept | cầm gom lại trong đầu → khái niệm
= Bạn thấy ghế gỗ, ghế nhựa, ghế xoay. Đầu bạn gom hết lại thành một ý chung: “ghế”. Ý chung đó là khái niệm.
~ L. concipere: con together + capere to take
% 1fa91@36,34,34 1f4ba@36,88,34 1f9e0@146,60,68 >64,42,106,54 >64,80,106,68
perceive | per-:trọn vẹn + ceive | nắm được trọn vẹn → nhận thấy
= Mắt thấy, tai nghe, rồi đầu bạn “nắm” được chuyện gì đang xảy ra. Nắm được bằng giác quan là nhận thấy.
~ L. percipere: per thoroughly + capere to take
% 1f441@34,32,34 1f442@34,86,34 1f9e0@144,60,64 >58,40,106,54 >58,80,106,66
+ perception
deceive | de-:rời ra + ceive | bắt được bằng bẫy → lừa dối
@ /dɪˈsiːv/ | lừa dối | If that notion was incorrect, then doctors might not need to deceive anyone at all. | Nếu quan niệm đó sai, thì bác sĩ có thể không cần lừa dối ai cả. | 2
= Miếng phô mai trên bẫy trông ngon, con chuột tới lấy và bị bắt. Bắt người ta bằng mẹo là lừa.
~ L. decipere: to catch, ensnare
% 1faa4@128,76,66 1f401@44,86,44 >66,60,94,66
intercept | inter-:ở giữa + cept | bắt lấy ở giữa đường → chặn bắt
@ /ˌɪntərˈsept/ | chặn bắt giữa đường | The Ghost Army worked like a traveling show with three parts: things to see, things to hear and messages to intercept. | Đội quân ma hoạt động như một gánh hát lưu động với ba phần: thứ để nhìn, thứ để nghe và tin nhắn để bị nghe lén. | 2
= Hai người chuyền bóng cho nhau. Bạn nhảy vào giữa và bắt mất quả bóng.
~ L. intercipere: inter between + capere to seize
% _ 1f9cd@28,76,42 1f9cd@172,76,42 26bd@100,36,24<44,56 1f64c@100,76,48
capacity | cap + -acity:mức | mức cầm được → sức chứa, năng lực
= Cái cốc này cầm được 300 ml, cái xô cầm được 10 lít. Cầm được bao nhiêu là sức chứa.
~ L. capax, from capere: to take, hold
% 1f964@54,64,56 o-gauge@146,64,62
+ capable | cầm được việc, nên có khả năng làm
+ capability | cầm nổi việc gì thì có năng lực làm việc đó
occupy | oc-:trùm lên + cup(y) | cầm lấy chỗ → chiếm
= Bạn đặt túi lên ghế, người khác không ngồi được nữa. Giữ lấy chỗ là chiếm chỗ.
~ L. occupare: ob over + a word akin to capere, to take
% 1fa91@76,64,64 1f392@80,48,34<80,14 1f6ab@158,60,44
+ occupation | quân chiếm một nước; việc chiếm hết thời gian của bạn là nghề nghiệp
participate | parti-:phần + cip + -ate | cầm lấy một phần → tham gia
= Cái bánh chia thành nhiều phần, bạn cầm lấy một phần. Nhận một phần việc với mọi người là tham gia.
~ L. participare: pars a part + capere to take
% 1f355@60,62,56 1f64b@150,64,60 >116,48,88,54
+ participant | người cầm một phần
+ participation
anticipate | anti-:trước + cip + -ate | cầm lấy trước → lường trước
= Trời còn nắng mà bạn đã cầm sẵn cái ô. Bạn nghĩ trước việc sẽ xảy ra và chuẩn bị trước.
~ L. anticipare: ante before + capere to take
% 1f9cd@50,72,54 2602@84,56,40 1f327@158,40,50 >104,62,132,50
recipe | re-:nhận lấy + cip(e) | “hãy lấy…” → công thức nấu ăn
= Đơn thuốc ngày xưa bắt đầu bằng chữ *Recipe*: “Hãy lấy…”, rồi liệt kê các vị thuốc. Công thức nấu ăn cũng bắt đầu như thế: lấy hai quả trứng, một cốc bột.
~ L. recipe: take! (imperative of recipere, to take)
% 1f4dc@50,62,60 1f95a@112,40,28 1f95b@142,40,28 1f9c8@128,78,28 >80,62,102,62

# tain | 3 | tain, ten | giữ | tain, ten, tin | tenere | Một người giữ chặt sợi dây dắt chó.
! Latin *tenere* nghĩa là giữ, nắm chặt. *Tenant* là người giữ nhà (người thuê).
? Captain, certain cũng có tain? | Không cùng gốc, chỉ có đuôi viết giống. *Captain* từ gốc nghĩa là “đầu”: người đứng đầu. *Curtain* (rèm) cũng không liên quan.
contain | con-:cùng nhau + tain | giữ chung bên trong → chứa
= Cái lọ giữ tất cả viên kẹo ở cùng một chỗ, không rơi ra ngoài. Giữ bên trong là chứa.
~ L. continere: con together + tenere to hold
% 1fad9@100,60,88 1f36c@90,74,20 1f36c@110,80,20 1f36c@100,60,20
+ container
+ content | thứ được giữ bên trong: nội dung
+ containment | giữ lỗi lại một chỗ, không cho lan ra
continue | con-:liền nhau + tin + -ue | giữ cho liền nhau → tiếp tục
= Đường kẻ không bị đứt, đoạn này nối liền đoạn kia. Không để đứt giữa chừng là tiếp tục.
~ L. continuare: to connect, from continere to hold together
% -14,60,130,60,8,#5b4fa3 >130,60,186,60 1f6b6@52,34,34<20,34
+ continuous
continent | con-:liền nhau + tin + -ent | dải đất giữ liền nhau → lục địa
= Đảo thì bị nước tách ra. Lục địa là một dải đất rất lớn giữ liền với nhau.
~ L. (terra) continens: land holding together
% 1f30f@100,60,90
entertain | enter-:ở giữa + tain | giữ khách ở lại với nhau → làm cho vui; tiếp đãi
= Muốn khách không về sớm, bạn hát, kể chuyện, mời nước. Giữ chân người ta bằng niềm vui là giải trí.
~ F. entretenir: entre between + tenir to hold
% 1f3a4@44,60,44 1f602@104,76,40 1f923@146,76,40 1f389@126,28,30
+ entertainment
maintain | main-:bàn tay + tain | giữ trong tay → duy trì, bảo trì
= Cái máy cần có bàn tay chăm: lau, tra dầu, siết ốc, để nó cứ chạy tốt. Giữ cho nó như cũ là bảo trì.
~ F. maintenir: to hold by the hand
% 1f527@44,58,48 2699@120,60,72 270b@168,84,38
* maintenance | /ˈmeɪntənəns/ | sự bảo trì, bảo dưỡng | đổi *tain* thành *ten* | The inquiry also found problems with the quality of the cast iron, with maintenance and with supervision. | Hội đồng cũng phát hiện vấn đề về chất lượng gang đúc, về bảo trì và về giám sát. | 1f6e0
obtain | ob-:tới + tain | với tới và nắm được → có được
= Tờ giấy phép ở trên cao, bạn với mãi rồi cầm được trong tay. Có được sau khi cố gắng là *obtain*.
~ L. obtinere: ob + tenere to hold
% 1f64c@70,82,56 1f4dc@72,30,38 2714@150,56,44
retain | re-:lại + tain | giữ lại → giữ lại, lưu giữ
= Người khác bỏ hồ sơ đi, bạn giữ lại trong tủ thêm mười năm. Không để mất là giữ lại.
~ L. retinere: re back + tenere to hold, keep
% 1f5c4@120,62,72 1f4c4@48,50,34 >66,54,84,58
+ retention | sự giữ lại; *tain* đổi thành *ten*
sustain | sus-:từ dưới lên + tain | giữ từ dưới lên → chống đỡ, duy trì lâu
@ /səˈsteɪn/ | duy trì; chống đỡ | It is hard to sustain this speed for a whole shift. | Rất khó duy trì tốc độ này cả ca. | 2
= Hai tay đỡ tạ từ dưới lên và giữ yên, không để rơi. Giữ được lâu là duy trì.
~ L. sustinere: sub from below + tenere to hold
% 1f3cb@100,64,78 >30,96,30,40 >170,96,170,40
detain | de-:rời ra + tain | giữ lại một chỗ, tách ra → tạm giữ
@ /dɪˈteɪn/ | tạm giữ, giữ lại | The police detained him for two hours. | Cảnh sát tạm giữ anh ta hai tiếng. | 2
= Mọi người đi tiếp, riêng một người bị giữ lại ở đồn. Bị giữ riêng ra là tạm giữ.
~ L. detinere: de away + tenere to hold
% o-prison@120,60,66 1f46e@48,68,52
tenant | ten + -ant:người | người giữ nhà → người thuê
@ /ˈtenənt/ | người thuê nhà | The tenant pays the rent on the first of the month. | Người thuê trả tiền nhà vào ngày mùng một. | 2
= Nhà không phải của họ, nhưng họ đang giữ chìa khóa và ở trong đó.
~ F. tenant: holding, from tenir, L. tenere
% 1f3e0@120,62,72 1f511@44,66,42

# pos | 3 | pos, pon | đặt | pos, posit, pon | ponere | Một bàn tay đặt chiếc bình lên bàn.
! Latin *ponere* nghĩa là đặt, để. Các từ đuôi *-pose* đi qua tiếng Pháp và đã nhập làm một với gốc này. Từ có *pon* như *component* là dạng Latin cũ.
position | posit + -ion:kết quả | chỗ được đặt → vị trí
= Bạn cắm một cái ghim lên bản đồ. Chỗ đặt cái ghim là vị trí.
~ L. positio, from ponere: to put, place
% 1f5fa@100,68,84 1f4cd@112,46,36<112,14
* post | /poʊst/ | vị trí công việc; đăng bài | việc mà bạn được “đặt” vào | She got a new post in the quality team. | Cô ấy có vị trí mới trong nhóm chất lượng. | 1f4cc
+ positive | đã được đặt ra rõ ràng, chắc chắn; rồi thành “tích cực”
suppose | sup-:ở dưới + pos(e) | đặt xuống dưới làm nền → cho rằng
= Chưa biết chắc, bạn cứ đặt một ý làm nền rồi nghĩ tiếp lên trên: “Cho là trời mưa, thì ta đi xe hơi.”
~ F. supposer: sub under + poser to place
% |50,90,100,16,#a39ed0 1f4ad@100,48,64 1f327@100,44,28 >24,60,24,100
purpose | pur-:ra trước + pos(e) | thứ đặt ra trước mặt → mục đích
= Trước khi chạy, bạn đặt lá cờ ở phía trước. Bạn chạy là để tới lá cờ đó: nó là mục đích.
~ OF. purpos, L. proponere: to set forth
% _ 1f3c3@46,78,44<20,78 1f3c1@160,66,52 >76,52,130,52
propose | pro-:ra trước + pos(e) | đặt ra trước mọi người → đề xuất
= Trong cuộc họp, bạn đặt ý của mình ra giữa bàn cho mọi người xem. Đặt ra để hỏi ý kiến là đề xuất.
~ F. proposer: pro forward + poser to place
% 1f64b@40,56,54 |86,82,104,10,#a8623c 1f4a1@138,56,42<70,48 >72,24,128,24
+ proposal
oppose | op-:đối diện + pos(e) | đặt mình ở phía đối diện → phản đối
= Hai đội kéo co đứng hai bên. Bạn không đứng cùng phía mà đặt mình ở phía bên kia: chống lại.
~ F. opposer: ob against + poser to place
% 1f535@44,60,40 1f534@156,60,40 >72,60,96,60 >128,60,104,60
+ opposed
* opposite | /ˈɑːpəzət/ | đối diện; ngược lại | ở phía bên kia | You can test the opposite effect yourself. | Bạn có thể tự thử hiệu ứng ngược lại. | 2194
+ opposition
opponent | op-:đối diện + pon + -ent:người | người đứng phía đối diện → đối thủ
= Trong trận cờ, người ngồi ở phía bên kia bàn là đối thủ của bạn.
~ L. opponere: to set or place against
% 1f9d1@34,62,48 1f468@166,62,48 265f@84,78,28 265f@116,78,28 |66,94,68,6,#a8623c
expose | ex-:ra ngoài + pos(e) | đặt ra ngoài → phơi ra, để lộ
= Cái ghế để trong nhà thì bền. Đặt nó ra ngoài trời thì nắng mưa chạm vào: nó bị phơi ra.
~ F. exposer: ex out + poser to place
% 1f3e0@42,68,54 2600@166,28,40 1fa91@136,84,38<62,84 >80,44,126,44
+ exposure
impose | im-:lên trên + pos(e) | đặt lên trên người khác → áp đặt
= Người ta đặt một gánh nặng lên vai bạn mà không hỏi. Đặt lên như thế là áp đặt.
~ F. imposer: in on + poser to place
% 1f6b6@100,88,46 1faa8@100,40,46<100,10 >46,10,46,62
compose | com-:cùng nhau + pos(e) | đặt các phần cạnh nhau → ghép thành; sáng tác
= Nhạc sĩ đặt nốt này cạnh nốt kia thành một bài. Đặt các phần cạnh nhau thành một thứ mới là *compose*.
~ F. composer: com together + poser to place
% 1f3bc@100,60,76 1f3b5@30,40,26 1f3b5@170,40,26 >42,56,62,60 >158,56,138,60
+ composer
* composition | /ˌkɑːmpəˈzɪʃn/ | thành phần; bài nhạc, bài viết |  | The composition of the plastic affects its color. | Thành phần của nhựa ảnh hưởng tới màu của nó. | 1f9ea
* composite | /kəmˈpɑːzət/ | vật liệu tổng hợp, ghép lại | nhiều chất đặt vào nhau | The bike frame is made of a light composite. | Khung xe đạp làm bằng vật liệu tổng hợp nhẹ. | 1f6b2
component | com-:cùng nhau + pon + -ent | thứ được đặt vào cùng những thứ khác → linh kiện, bộ phận
= Một cái máy gồm nhiều món đặt cạnh nhau: ốc, bánh răng, dây. Mỗi món là một *component*.
~ L. componere: com together + ponere to put
% 2699@52,40,42 1f529@52,88,36 o-circuit@148,42,42 1f50b@148,90,34 |84,44,32,32,#a39ed0
deposit | de-:xuống + posit | đặt xuống → tiền cọc, tiền gửi; lớp lắng
= Thuê nhà, bạn đặt xuống bàn một khoản tiền trước: tiền cọc. Bùn lắng xuống đáy sông cũng là *deposit*.
~ L. deponere: de down + ponere to put
% 1f4b5@100,42,44<100,14 |40,82,120,10,#a8623c >158,20,158,72
postpone | post-:sau + pon(e) | đặt ra sau → hoãn lại
@ /pəˈspoʊn/ | hoãn lại | We postponed the meeting until Friday. | Chúng tôi hoãn cuộc họp tới thứ Sáu. | 2
= Cuộc họp hôm nay, bạn nhấc lên và đặt vào ngày thứ Sáu. Đặt ra sau là hoãn.
~ L. postponere: post after + ponere to put
% 1f4c5@44,62,54 1f4c5@160,62,54 >76,62,128,62
disposable | dis-:ra chỗ khác + pos + -able:có thể | có thể đem bỏ đi → dùng một lần
@ /dɪˈspoʊzəbl/ | dùng một lần rồi bỏ | Wear disposable gloves in the lab. | Hãy đeo găng tay dùng một lần trong phòng thí nghiệm. | 2
= Cốc giấy uống xong thì đặt vào thùng rác, không rửa để dùng lại.
~ F. disposer: dis apart + poser to place
% 1f964@52,46,40<30,30 1f5d1@140,70,64 >80,46,112,50
+ disposition | đặt lô hàng lỗi đi đâu: sửa, trả lại hay bỏ
pose | pos(e) | đặt mình vào một tư thế → tạo dáng; gây ra
= Chụp ảnh thì bạn đặt tay, đặt chân cho đẹp. *Pose a risk* là “đặt” một rủi ro ra trước mặt người khác.
~ F. poser: to place, put
% _ 1f483@66,68,56 1f4f7@148,66,44 >126,60,96,60

# fer | 3 | fer | mang, đưa | fer, lat | ferre | Hai người cùng khiêng một chiếc giỏ.
! Latin *ferre* cũng nghĩa là mang, gần giống *port*. Khác nhau: *port* thường là mang đồ vật, còn *fer* hay là đưa ý, đưa tin, đưa việc.
offer | of-:tới trước mặt + fer | đưa tới trước mặt ai → mời, đề nghị
= Bạn bưng đĩa bánh tới trước mặt khách: “Mời anh.” Đưa tới cho người ta chọn nhận hay không là mời.
~ L. offerre: ob before + ferre to bring
% 1f9d1-200d-1f373@40,64,56 1f370@104,64,38<66,66 1f9d1@168,64,54 >84,96,140,96
refer | re-:về + fer | đưa về chỗ khác → nhắc tới, chỉ tới
= Bạn hỏi một câu, người ta đưa bạn về đúng trang sách có câu trả lời. Chỉ về một nguồn là *refer*.
~ L. referre: re back + ferre to bear
% 1f9d1@42,64,50 1f4d6@154,66,60 >72,56,120,60
+ reference
+ referral
conference | con-:cùng nhau + fer + -ence:việc | cùng mang ý kiến lại một chỗ → hội nghị
= Mỗi người mang ý của mình tới chung một cái bàn. Buổi mang ý kiến lại với nhau là hội nghị.
~ L. conferre: to bring together, consult
% |54,64,92,16,#a8623c 1f4ac@36,30,30 1f4ac@100,26,30 1f4ac@164,30,30 1f465@100,98,36 >48,44,72,60 >152,44,128,60
suffer | suf-:từ dưới + fer | mang vác từ bên dưới → chịu đựng
= Vật nặng đè trên lưng, bạn ở dưới và phải mang nó đi. Phải mang nỗi đau cũng vậy: chịu đựng.
~ L. sufferre: sub under + ferre to bear
% 1f623@100,86,46 1f9f3@100,38,46 >44,104,44,56 >156,104,156,56
prefer | pre-:lên trước + fer | đưa lên trước → thích hơn
@ /prɪˈfɜːr/ | thích hơn | The story reflects something that all of us do: we prefer a wrong name to no name at all. | Câu chuyện phản ánh một điều tất cả chúng ta đều làm: ta thích một cái tên sai hơn là không có tên nào. | 0
= Có trà và cà phê, bạn đưa cà phê lên trước. Thứ bạn đưa lên trước là thứ bạn thích hơn.
~ L. praeferre: prae before + ferre to bear
% 1f375@44,74,42 2615@134,64,54<60,64 1f947@176,34,30 >66,34,120,34
+ preference
differ | dif-:ra hai phía + fer | mang ra hai phía → khác nhau
= Hai thứ ở cùng một chỗ, bạn mang thứ này sang trái, thứ kia sang phải. Chúng tách xa nhau: khác nhau.
~ L. differre: dis apart + ferre to carry
% 1f6b6@100,86,38 1f34e@26,40,34 1f34c@174,40,34 >88,62,46,44 >112,62,154,44
* different | /ˈdɪfrənt/ | khác |  | A good sailor notices that the boat moves in a different way. | Một người đi biển giỏi nhận ra con thuyền chuyển động khác đi. | 1f500
* difference | /ˈdɪfrəns/ | sự khác nhau |  | There is also a difference in how people consider the problem. | Cũng có một khác biệt trong cách người ta nhìn nhận vấn đề. | 2696
transfer | trans-:sang bên kia + fer | đưa sang bên kia → chuyển
= Tiền ở tài khoản này được đưa sang tài khoản kia. Nhân viên chuyển sang bộ phận khác cũng là *transfer*.
~ L. transferre: trans across + ferre to bear
% 1f3e6@38,64,48 1f3e6@162,64,48 1f4b5@112,62,30<72,62 >66,30,134,30
infer | in-:vào + fer | đưa điều thấy vào kết luận → suy ra
= Áo ai cũng ướt, đường ướt. Bạn gom các dấu hiệu lại và đi tới kết luận: vừa mưa. Đó là suy ra.
~ L. inferre: to bring into
% 1f4a7@34,34,28 1f4a7@34,80,28 1f914@92,62,48 1f327@166,58,46 >116,62,140,60
* inference | /ˈɪnfərəns/ | sự suy luận |  | That inference is weak, because the sample is small. | Suy luận đó yếu, vì mẫu nhỏ. | 1f4ad
fertile | fer + -tile:có thể | mang được hoa trái → màu mỡ
@ /ˈfɜːrtl/ | màu mỡ, phì nhiêu | The land near the river is very fertile. | Đất gần sông rất màu mỡ. | 2
= Đất tốt thì cây mang đầy quả. Đất “mang” được nhiều là đất màu mỡ.
~ L. fertilis, from ferre: to bear, produce
% |0,90,200,30,#8a5a3a 1f33d@50,68,46 1f345@100,72,42 1f96c@150,72,44
relate | re-:lại + lat(e) | mang trở lại với nhau → liên hệ, liên kết
= *Lat* là dạng quá khứ của *fer*: hai chữ khác nhau nhưng cùng một động từ Latin. *Refer* là mang ý trở lại, *relate* là mang hai thứ lại gần nhau để thấy mối liên hệ.
~ L. relatus, past form of referre: re back + ferre to bear, bring
% 1f9e9@50,60,44<24,60 1f9e9@112,60,44 1f517@81,28,28 >140,60,176,60
+ related
+ relation
+ relationship
+ relative | người có liên hệ máu mủ với mình
+ relatively | đặt cạnh thứ khác mà so, chứ không tính riêng một mình
translate | trans-:sang bên kia + lat(e) | mang sang bên kia → dịch
= Bạn cầm một ý ở bên tiếng Anh, mang sang bên tiếng Việt. Ý vẫn vậy, chỉ đổi chỗ ở.
~ L. translatus, past form of transferre: trans across + ferre to carry
% [8,34,70,56 [122,34,70,56 "Hello@43,68,18 "Xin_chào@157,68,15 >84,62,116,62
+ translation

# form | 3 | form | hình dạng | form | forma | Khuôn cắt để lại những ngôi sao cùng một hình.
! Latin *forma* là hình dạng, khuôn. *Form* đứng một mình cũng nghĩa là hình dạng, dạng.
? Perform có phải từ gốc này không? | Không. *Perform* từ tiếng Pháp cổ *parfornir*, “làm cho xong”. Về sau người ta viết theo chữ *form* cho giống.
form | form | hình dạng → dạng; mẫu giấy tờ (tờ giấy có khuôn sẵn)
@ /fɔːrm/ | hình dạng, dạng; mẫu đơn | A broken alarm or a confusing form may look like no big trouble today. | Một chuông báo hỏng hay một biểu mẫu khó hiểu hôm nay có thể trông không phải rắc rối lớn. | 0
= Tờ đơn có sẵn các ô, ai điền cũng ra cùng một dạng. Vì thế mẫu đơn gọi là *form*.
~ L. forma: form, shape
% 1f4cb@100,60,84
formal | form + -al:theo | theo đúng khuôn → trang trọng
= Đi dự lễ, bạn mặc vest, nói đúng kiểu, đúng thứ tự. Theo đúng khuôn phép là trang trọng.
~ L. formalis, from forma: form
% 1f935@66,64,64 1f4dc@142,62,52
+ informal | in- ở đây là “không”: thân mật
uniform | uni-:một + form | cùng một hình dạng → đồng phục; đồng đều
= Cả nhóm mặc áo cùng một kiểu, nhìn ai cũng giống ai. Một hình dạng cho mọi người là đồng phục.
~ L. uniformis: unus one + forma form
% 1f477@40,64,48 1f477@100,64,48 1f477@160,64,48
platform | plat-:phẳng + form | hình phẳng → bục, sân ga
= Sân ga là một mặt phẳng cao hơn đường ray để bạn bước lên tàu.
~ F. plateforme: a flat form
% |0,86,96,34,#b7b2d6 1f9cd@50,60,46 1f686@150,72,56
formula | form + -ula:nhỏ | khuôn nhỏ viết sẵn → công thức
= Có công thức rồi, bạn chỉ việc thay số vào ô trống. Nó như một cái khuôn nhỏ cho phép tính.
~ L. formula: small form, model
% t-formula@100,60,86
+ formation | việc tạo thành hình; đội hình
+ format | hình dạng của một tài liệu
conform | con-:cùng + form | cùng một hình với mẫu → đúng yêu cầu
= Đặt sản phẩm vào khuôn mẫu, khớp hoàn toàn. Cùng hình với yêu cầu là đạt.
~ L. conformare: con together + formare to form
% 2b50@52,60,46 2b50@148,60,46 1f7f0@100,60,30 2705@100,98,24
* nonconformity | /ˌnɑːnkənˈfɔːrməti/ | sự không phù hợp, lỗi không đạt | non- là “không” | Write every nonconformity in the report. | Hãy ghi mọi điểm không phù hợp vào báo cáo. | 274c
+ conformance
+ nonconforming | non- là “không”: không cùng hình với mẫu, tức là NG
inform | in-:vào + form | tạo hình trong đầu người khác → thông báo, cho biết
= Bạn kể chuyện, trong đầu người nghe hiện dần hình ảnh. Đưa điều mình biết vào đầu người khác là thông báo.
~ L. informare: in + formare to form, shape
% 1f5e3@40,62,48 1f9e0@154,60,58 >70,56,120,56
* information | /ˌɪnfərˈmeɪʃn/ | thông tin |  | They made drawings and collected information about everything. | Họ vẽ lại và thu thập thông tin về mọi thứ. | 2139
transform | trans-:sang + form | chuyển sang hình dạng khác → biến đổi hẳn
= Con sâu biến thành con bướm: vẫn là nó nhưng hình dạng khác hẳn.
~ L. transformare: trans across + formare to form
% 1f41b@44,66,50 1f98b@156,60,60 >78,60,118,60
deform | de-:rời, hỏng đi + form | mất hình dạng → biến dạng
@ /dɪˈfɔːrm/ | làm biến dạng, bị méo | Plastic parts can deform if they are still hot. | Sản phẩm nhựa có thể biến dạng nếu còn nóng. | 2
= Lấy sản phẩm ra khi còn nóng, nó cong vênh và không còn đúng hình nữa.
~ L. deformare: de away + forma form
% t-warp@100,60,88
reform | re-:lại + form | tạo hình lại → cải cách
@ /rɪˈfɔːrm/ | cải cách | The new law reformed the school system. | Luật mới đã cải cách hệ thống trường học. | 2
= Cách làm cũ không còn tốt, người ta nặn lại nó thành hình mới.
~ L. reformare: re again + formare to form
% 1f3da@42,66,56 1f3e1@156,66,56 >76,60,120,60

# cess | 4 | cess, ceed | đi, nhường | cess, ceed, cede, cest | cedere | Một người bước đi, để lại dấu chân.
! Latin *cedere* nghĩa là đi, bước; cũng có nghĩa bước lùi để nhường. Có ba cách viết: *cess*, *ceed*, *cede*, cùng một gốc.
? Princess, necessary có phải không? | *Princess* chỉ trùng chữ: đó là *prince* + *-ess*. *Necessary* cũng không xếp vào đây vì nguồn gốc không rõ ràng bằng.
succeed | suc-:theo sau + ceed | đi tiếp ngay sau, đi được tới nơi → thành công
= Nhiều người bỏ cuộc giữa đường. Bạn cứ bước tiếp theo sau người đi trước và tới được đích: thành công.
~ L. succedere: to go after, follow, succeed
% _ 1f6b6@70,78,46<26,78 1f3c6@154,64,54 >94,52,128,52
* success | /səkˈses/ | sự thành công | việc đi được tới nơi | It was an enormous success, and people bought millions of pieces. | Đó là một thành công rất lớn, và người ta đã mua hàng triệu chiếc. | 1f3c6
+ successful
+ successfully
process | pro-:về phía trước + cess | đi tới từng bước → quy trình, quá trình
= Từ nguyên liệu tới thành phẩm phải qua bước 1, bước 2, bước 3. Các bước đi tới như thế là quy trình.
~ L. procedere: pro forward + cedere to go
% n-1@32,62,36 n-2@100,62,36 n-3@168,62,36 >54,62,78,62 >122,62,146,62
+ proceed | đi tiếp sang bước sau
+ procedure | các bước phải đi theo
* processor | /ˈprɑːsesər/ | bộ xử lý |  | A faster processor opens big files quickly. | Bộ xử lý nhanh hơn mở tệp lớn nhanh. | o-circuit
access | ac-:tới + cess | đường đi tới → lối vào, quyền truy cập
= Có thẻ thì cửa mở và bạn đi tới được. Không có thẻ thì không có *access*.
~ L. accedere: ad to + cedere to go, approach
% 1f6aa@144,60,70 1faaa@50,64,46<30,64 >80,60,112,60
* accessible | /əkˈsesəbl/ | dễ tới, dễ tiếp cận |  | The drawing is accessible to everyone in the team. | Ai trong nhóm cũng xem được bản vẽ. | 1f513
exceed | ex-:ra ngoài + ceed | đi ra ngoài giới hạn → vượt quá
= Đường giới hạn ở đây, kim đồng hồ đi quá nó. Kích thước vượt dung sai cũng nói là *exceed the tolerance*.
~ L. excedere: to go away or beyond
% -120,20,120,104,4,#d8412f |20,56,130,18,#5b8fd0 >150,65,188,65 "MAX@120,14,14
+ excessive
precede | pre-:trước + cede | đi trước → xảy ra trước, đứng trước
= Trong hàng, người này đi trước người kia. Đêm đi trước ngày: *night precedes day*.
~ L. praecedere: prae before + cedere to go
% _ 1f6b6@150,78,46<110,78 1f6b6@60,78,46<20,78 "1@150,38,22 "2@60,38,22
recession | re-:lùi lại + cess + -ion:việc | đi lùi → suy thoái kinh tế
= Kinh tế thường tiến lên. Khi nó đi lùi, cửa hàng vắng, người mất việc: đó là suy thoái.
~ L. recedere: re back + cedere to go
% 1f4c9@92,62,88 >176,92,140,92
concession | con-:hẳn + cess + -ion:việc | việc nhường → sự nhượng bộ; chấp thuận đặc cách
= Hàng lệch một chút, khách đồng ý nhường và nhận lô này. Sự nhường đó là *concession*.
~ L. concedere: to give way, yield
% 1f91d@72,64,60 1f4dc@150,62,50
ancestor | an-:trước + cest + -or:người | người đi trước → tổ tiên
= Ông bà, cụ kỵ đã đi trước chúng ta trên cùng một con đường: đó là tổ tiên.
~ L. antecessor: one who goes before
% _ 1f474@160,72,46 1f475@118,72,46 1f468@74,76,42 1f9d2@32,80,36

# vers | 4 | vers, vert | quay | vers, vert, vorc | vertere | Mũi tên quay một vòng.
! Latin *vertere* nghĩa là quay, xoay. *Vice versa* (ngược lại cũng vậy) cũng từ gốc này.
? Nevertheless, overseas có vers? | Chỉ trùng mấy chữ cái: *never* + *the* + *less*, *over* + *seas*.
reverse | re-:ngược lại + vers(e) | quay ngược lại → đảo ngược; số lùi
@ /rɪˈvɜːrs/ | đảo ngược; ngược lại | The press called it the “reverse Flynn effect”, and some headlines said that people were getting less intelligent. | Báo chí gọi đó là “hiệu ứng Flynn đảo ngược”, và một số tít báo nói rằng con người đang kém thông minh đi. | 0
= Xe đang tiến, bạn gài số R và nó đi ngược lại. R là *reverse*.
~ L. revertere: re back + vertere to turn
% _ 1f697@80,82,50<130,82 >166,44,60,44 "R@168,82,34,#d8412f
convert | con-:hẳn + vert | quay hẳn sang → chuyển đổi
= Bạn đổi inch sang mm: cùng một chiều dài nhưng quay hẳn sang đơn vị khác.
~ L. convertere: con + vertere to turn
% "1_in@40,70,24 "25.4_mm@148,70,20 >78,60,98,60 1f504@88,96,30
* conversion | /kənˈvɜːrʒn/ | sự chuyển đổi |  | The conversion failed, and the software stopped with an error. | Việc chuyển đổi thất bại, và phần mềm dừng lại với một lỗi. | 1f504
version | vers + -ion:kết quả | một lần quay sang dạng khác → phiên bản
= Cùng một phần mềm, mỗi lần đổi khác đi một chút là một phiên bản: v1, v2, v3.
~ L. vertere, versum: to turn, change, translate
% 1f4bf@36,60,40 1f4bf@100,60,40 1f4bf@164,60,40 "v1@36,102,18 "v2@100,102,18 "v3@164,102,18
advertise | ad-:về phía + vert + -ise | làm người ta quay về phía mình → quảng cáo
= Người đi đường đang nhìn chỗ khác. Bảng hiệu sáng lên, họ quay đầu lại nhìn. Đó là quảng cáo.
~ L. advertere: to turn to
% 1f4e2@48,56,56 1f440@156,40,30 1f440@156,80,30 >84,48,132,42 >84,66,132,78
+ advertisement
versatile | vers + -atile:dễ | dễ xoay sang việc khác → đa năng
= Con dao đa năng xoay ra kéo, xoay ra tua vít. Người xoay được nhiều việc cũng là *versatile*.
~ L. versare: to turn around
% 1fa9b@44,40,36 2702@156,40,36 1f527@44,90,36 1f52a@156,90,36 1f504@100,64,44
controversy | contro-:ngược + vers + -y | quay lưng, ngược hướng nhau → cuộc tranh cãi
= Một nửa nói đúng, một nửa nói sai. Hai bên quay ngược hướng nhau và tranh cãi mãi.
~ L. controversus: turned against, disputed
% 1f620@58,64,50 1f621@142,64,50 >34,30,8,30 >166,30,192,30
+ controversial
conversation | con-:cùng + vers + -ation:việc | sống, qua lại thường xuyên với ai → cuộc trò chuyện
@ /ˌkɑːnvərˈseɪʃn/ | cuộc trò chuyện | Finally, close every conversation in writing. | Cuối cùng, hãy kết thúc mọi cuộc trao đổi bằng văn bản. | 0
= Ở gần nhau, đi qua đi lại gặp nhau hằng ngày thì sẽ nói chuyện với nhau. Từ nghĩa “qua lại với nhau”, nó thành “trò chuyện”.
~ L. conversari: to live with, keep company with
% 1f9d1@40,78,48 1f469@160,78,48 1f4ac@76,34,36 1f4ac@124,34,36
universe | uni-:một + vers(e) | tất cả quay về làm một → vũ trụ
= Mặt trời, trái đất, các vì sao, tất cả gộp lại thành một. Toàn thể mọi thứ là vũ trụ.
~ L. universus: turned into one, whole
% 1f30c@100,60,96
+ universal | chung cho tất cả mọi người
* university | /ˌjuːnɪˈvɜːrsəti/ | trường đại học | nhiều thầy và trò gộp lại thành một tập thể | Muhammad Yunus was teaching economics at a university there. | Muhammad Yunus đang dạy kinh tế ở một trường đại học tại đó. | 1f393
diverse | di-:ra nhiều phía + vers(e) | quay ra nhiều phía → đa dạng
= Mỗi thứ quay về một hướng khác nhau, không cái nào giống cái nào: đa dạng.
~ L. diversus: turned in different directions
% 1f34e@40,34,34 1f34c@100,34,34 1f347@160,34,34 1f34d@40,88,34 1f353@100,88,34 1f34b@160,88,34
+ diversity
anniversary | anni-:năm + vers + -ary | ngày quay lại mỗi năm → ngày kỷ niệm
= Ngày cưới 5 tháng 6. Mỗi năm, ngày 5 tháng 6 lại quay về một lần: đó là ngày kỷ niệm.
~ L. anniversarius: annus year + vertere to turn
% 1f4c5@58,62,56 1f382@150,64,52 1f504@104,30,30
divorce | di-:ra hai phía + vorc(e) | mỗi người quay đi một hướng → ly hôn
= Hai người từng đi chung đường, nay quay lưng và mỗi người đi một hướng.
~ L. divertere: to turn different ways, to separate
% _ 1f468@66,74,46 1f469@134,74,46 1f494@100,28,32 >44,40,14,40 >156,40,186,40
vertical | vert + -ical | điểm mọi thứ xoay quanh, đỉnh đầu → thẳng đứng
= Latin *vertex* là chỗ xoáy trên đỉnh đầu, từ đó thành “đỉnh”. Đường từ đỉnh đi thẳng xuống là đường thẳng đứng.
~ L. vertex: a whirl, top of the head, from vertere to turn
% -100,12,100,108,5,#5b4fa3 -40,108,160,108,3,#8d89b8 >130,20,130,90

# sist | 4 | sist | đứng | sist, ist | sistere | Một người đứng vững trong gió.
! Latin *sistere* nghĩa là đứng lại, đứng vững; cùng họ với *stand* của tiếng Anh. Sau *ex-*, chữ s nhập vào x nên chỉ còn *ist*: *exist*.
assist | as-:cạnh + sist | đứng bên cạnh → giúp đỡ
= Thợ chính đang làm, bạn đứng bên cạnh đưa cờ lê. Đứng cạnh để giúp là *assist*.
~ L. assistere: ad by + sistere to stand
% _ 1f9d1-200d-1f527@70,68,54 1f9d1@140,72,48<184,72 1f527@106,60,26 >186,28,150,28
+ assistant | người đứng bên cạnh để giúp
+ assistance
consist | con-:cùng nhau + sist | các phần đứng cùng nhau → gồm có
= Một đội gồm năm người đứng cạnh nhau. *The team consists of five people.*
~ L. consistere: con together + sistere to stand
% _ 1f9d1@28,78,40 1f469@64,78,40 1f468@100,78,40 1f474@136,78,40 1f9d2@172,82,34
+ consistent | lúc nào cũng đứng yên một kiểu: nhất quán
* inconsistent | /ˌɪnkənˈsɪstənt/ | không nhất quán, thất thường | in- là “không” | The results are inconsistent, so measure again. | Kết quả không nhất quán, nên hãy đo lại. | t-vary
exist | ex-:ra + ist | đứng ra, hiện ra → tồn tại
= Từ chỗ không có gì, một vật hiện ra và đứng đó. Nó có thật, nó tồn tại.
~ L. exsistere: to step out or forth, appear
% _ 1f3a9@54,76,56 1f430@146,70,50<60,56 >84,44,124,44
+ existence
insist | in-:trên + sist | đứng nguyên trên ý của mình → khăng khăng
= Mọi người bảo đổi ý, bạn vẫn đứng yên trên ý kiến đó, không nhúc nhích.
~ L. insistere: in on + sistere to stand
% 1f9cd@100,50,50 |70,78,60,14,#7d78a8 |56,92,88,14,#5b5688 1f5ef@34,36,34 1f5ef@166,36,34
resist | re-:chống lại + sist | đứng chống lại → cưỡng lại, kháng lại
= Gió thổi mạnh nhưng bạn đứng chống lại, không lùi. *Heat-resistant* là chịu được nhiệt.
~ L. resistere: re against + sistere to stand
% _ 1f32c@36,56,50 1f9cd@136,74,50 >66,60,112,60
* resistance | /rɪˈzɪstəns/ | sự chống lại; điện trở; độ bền |  | German commanders looked in the wrong direction, and the real soldiers crossed the river against little resistance. | Các chỉ huy Đức nhìn sai hướng, và những người lính thật vượt sông mà gặp rất ít kháng cự. | 1f6e1
persist | per-:suốt + sist | đứng suốt tới cùng → kiên trì; kéo dài mãi
@ /pərˈsɪst/ | kiên trì; vẫn còn, dai dẳng | If the problem persists, call the supplier. | Nếu lỗi vẫn còn, hãy gọi nhà cung cấp. | 2
= Trời nắng rồi mưa, người khác đã về, bạn vẫn đứng đó tới cùng.
~ L. persistere: per through + sistere to stand
% _ 1f9cd@100,74,50 2600@34,30,34 1f327@100,24,34 1f319@166,30,30

# pend | 4 | pend | treo | pend, pens | pendere | Chiếc đèn treo trên trần đung đưa.
! Latin *pendere* nghĩa là treo. Ngày xưa cân bạc bằng cách treo lên cân, nên gốc này còn có nghĩa “cân tiền, trả tiền”: *expense*.
depend | de-:từ trên xuống + pend | treo vào thứ ở trên → phụ thuộc
= Con nhện treo mình dưới sợi tơ. Tơ đứt thì nó rơi. Bạn treo vào cái gì thì phụ thuộc vào cái đó.
~ L. dependere: de down + pendere to hang
% |0,0,200,10,#8d89b8 -100,10,100,60,2.5,#2b2850 1f577@100,74,42<100,40 >140,14,140,74
+ dependent
+ independent | in- ở đây là “không”: không treo vào ai
+ independently | thêm -ly: một cách độc lập
+ independence | sự không phải treo vào ai: độc lập
suspend | sus-:từ dưới lên + pend | treo lên → tạm ngừng, đình chỉ
= Một việc đang làm thì bị treo lên, để đó chưa làm tiếp. Việc bị treo là tạm ngừng.
~ L. suspendere: sub from below + pendere to hang
% |0,0,200,10,#8d89b8 -100,10,100,40,2.5,#2b2850 1f4cb@100,64,50 >150,100,150,50 23f8@44,66,34
* suspension | /səˈspenʃn/ | sự treo, cầu treo; sự đình chỉ |  | It was a suspension bridge, the third longest of its kind in the world, and its main part was long, thin and beautiful. | Đó là một cây cầu treo, dài thứ ba thế giới trong loại của nó, và phần chính dài, mảnh và đẹp. | 1f309
appendix | ap-:vào + pend + -ix | phần treo thêm vào → phụ lục; ruột thừa
= Báo cáo đã xong, bạn treo thêm vài bảng số liệu ở cuối. Phần thêm vào đó là phụ lục.
~ L. appendere: ad to + pendere to hang
% 1f4d8@66,60,66 1f4ca@148,72,40<176,72 >190,34,122,34
pendulum | pend + -ulum:vật | vật treo và đung đưa → con lắc
@ /ˈpendʒələm/ | con lắc | Pendulum clocks did not work when the ship rolled, and even the best clocks on land lost several seconds a day. | Đồng hồ quả lắc không chạy khi tàu chòng chành, và ngay cả những đồng hồ tốt nhất trên đất liền cũng sai vài giây mỗi ngày. | 2
= Quả nặng treo dưới một sợi dây, đẩy nhẹ là nó đung đưa đều.
~ L. pendulus: hanging, swinging
% |50,6,100,8,#8a5a2b -100,14,136,84,2.5,#2b2850 1f7e1@138,90,28<62,90
* pendant | /ˈpendənt/ | mặt dây chuyền | thứ treo ở cổ | She wears a small silver pendant. | Cô ấy đeo một mặt dây chuyền bạc nhỏ. | 1f48e
pending | pend + -ing:đang | còn đang treo → chờ xử lý
@ /ˈpendɪŋ/ | đang chờ, chưa quyết định | The approval is still pending. | Việc phê duyệt vẫn đang chờ. | 2
= Đơn đã nộp nhưng chưa ai ký. Nó còn treo ở đó, chưa rơi xuống bên nào.
~ L. pendere: to hang, be suspended
% 23f3@136,60,62 1f4c4@56,60,54
expense | ex-:ra + pens(e) | cân tiền ra trả → chi phí
= Ngày xưa trả tiền bằng cách cân bạc rồi đưa ra. Tiền phải đưa ra là chi phí.
~ L. expendere: to weigh out, pay out
% 2696@68,62,68 1fa99@152,62,34<104,62 >116,28,170,28
+ pension | khoản tiền được cân ra trả đều: lương hưu
+ spending | *spend* là *expend* rụng mất đầu, cũng là “cân tiền ra trả”

# clud | 4 | clud, clos | đóng | clud, clus, clos | claudere | Cánh cửa đóng lại.
! Latin *claudere* nghĩa là đóng. *Close* là chính từ này đi qua tiếng Pháp.
close | clos(e) | đóng → đóng lại; đóng sát thì gần
= Bạn kéo cửa cho nó khép sát vào khung. Đóng sát lại thì không còn khoảng hở, nên *close* còn nghĩa là gần.
~ L. claudere: to shut
% 1f6aa@100,60,88
+ closure
* disclose | /dɪsˈkloʊz/ | tiết lộ | dis- là làm ngược lại: mở cái đang đóng | Do not disclose the drawing to other companies. | Đừng tiết lộ bản vẽ cho công ty khác. | 1f513
* enclose | /ɪnˈkloʊz/ | bao quanh; gửi kèm | đóng vào bên trong | I enclose the report with this email. | Tôi gửi kèm báo cáo trong email này. | 1f4ce
include | in-:vào trong + clud(e) | đóng vào bên trong → bao gồm
@ /ɪnˈkluːd/ | bao gồm | For a part with many cavities, this inspection can include hundreds of numbers. | Với một chi tiết nhiều lòng khuôn, lần kiểm tra này có thể gồm hàng trăm con số. | 0
= Bạn bỏ sạc vào hộp cùng điện thoại rồi đóng nắp. Thứ nằm trong hộp là đã bao gồm.
~ L. includere: in in + claudere to shut
% 1f4f1@74,30,30 1f50c@126,30,30<126,14 1f4e6@100,82,62 >160,14,160,60
+ included
+ including
exclude | ex-:ra ngoài + clud(e) | đóng cửa để ở ngoài → loại trừ
= Cửa đóng lại, một người đứng ở ngoài không vào được. Bị để ngoài là bị loại trừ.
~ L. excludere: ex out + claudere to shut
% |20,14,110,94,#d6cfe8 1f465@54,68,48 1f6aa@118,66,48 1f9cd@172,72,42<150,72 >136,26,184,26
* exclusive | /ɪkˈskluːsɪv/ | độc quyền, chỉ dành riêng | người ngoài không được vào | This lounge is exclusive to business travelers. | Phòng chờ này chỉ dành riêng cho khách hạng thương gia. | 1f512
conclude | con-:hẳn + clud(e) | đóng hẳn lại → kết thúc, kết luận
= Bàn xong, bạn gấp hồ sơ lại và nói câu cuối cùng. Câu đóng lại mọi chuyện là kết luận.
~ L. concludere: con + claudere to shut
% 1f4d5@100,64,76 2705@154,92,34
+ conclusion

# quir | 4 | quir, quest | tìm, hỏi | quir, quest, quer | quaerere | Kính lúp đi tìm dấu chân.
! Latin *quaerere* nghĩa là tìm; muốn tìm thì phải hỏi. Vì vậy các từ này vừa có “tìm” vừa có “hỏi”.
question | quest + -ion:việc | việc hỏi để tìm câu trả lời → câu hỏi
= Bạn chưa biết và muốn tìm ra, nên bạn hỏi.
~ L. quaerere: to seek for, ask
% 1f64b@64,66,60 2753@146,52,50
+ questionnaire | tờ giấy có nhiều câu hỏi
* quest | /kwest/ | cuộc tìm kiếm dài | giữ nguyên nghĩa “tìm” | His quest for the perfect cup took ten years. | Cuộc tìm kiếm chiếc cốc hoàn hảo của ông kéo dài mười năm. | 1f9ed
request | re-:lại + quest | hỏi xin → yêu cầu, đề nghị
= Bạn cần thêm hai ngày nên viết thư hỏi xin sếp. Hỏi xin lịch sự là *request*.
~ L. requirere: to seek again, ask for
% 1f64f@52,62,54 1f4e9@140,60,52<84,60 >92,26,164,26
require | re-:lại + quir(e) | đòi cho có → cần phải có
= Muốn vào xưởng phải có mũ bảo hộ. Không có thì bị đòi cho bằng được: đó là yêu cầu bắt buộc.
~ L. requirere: re again + quaerere to ask, seek
% 26d1@58,60,60 26d4@144,60,56
+ requirement
acquire | ac-:thêm vào + quir(e) | tìm thêm cho mình → có được
= Bạn tìm mua từng đồng xu cổ, bộ sưu tập dày lên. Có thêm nhờ đi tìm là *acquire*.
~ L. acquirere: ad to + quaerere to seek for
% 1fa99@36,40,30<16,40 1fa99@36,84,30<16,84 1f9f0@140,64,62 >60,44,102,58 >60,82,102,72
* acquisition | /ˌækwɪˈzɪʃn/ | sự có được; việc mua lại (công ty) |  | The acquisition of the small company cost two million dollars. | Việc mua lại công ty nhỏ tốn hai triệu đô la. | 1f91d
inquiry | in-:vào sâu + quir + -y:việc | hỏi sâu vào → cuộc điều tra
= Tai nạn xảy ra, người ta hỏi từng người, xem từng dấu vết. Hỏi sâu như thế là điều tra.
~ L. inquirere: in into + quaerere to seek
% 1f575@56,62,64 1f463@134,76,34 1f50d@150,46,46
* query | /ˈkwɪri/ | câu hỏi, thắc mắc | *quaere* trong tiếng Latin là “hãy hỏi” | I have a query about the second dimension. | Tôi có một thắc mắc về kích thước thứ hai. | 2753
conquer | con-:hẳn + quer | tìm cho bằng được → chinh phục
@ /ˈkɑːŋkər/ | chinh phục, đánh bại | They conquered the mountain in 1953. | Họ chinh phục ngọn núi năm 1953. | 2
= Bạn đi tìm đỉnh núi và không dừng cho tới khi đứng trên đó. Có được bằng mọi cách là chinh phục.
~ L. conquirere: to seek or search for
% 1f3d4@100,72,88 1f6a9@104,24,36

# fact | 5 | fact, fect | làm | fact, fect, fac, fic, fit, feat | facere | Chiếc búa rèn một thanh sắt.
! Latin *facere* nghĩa là làm. *Fact* (sự thật) nghĩa đen là “việc đã làm”, đã xảy ra rồi nên có thật.
fact | fact | việc đã làm, đã xảy ra → sự thật
@ /fækt/ | sự thật, sự kiện có thật | It is a fact that hot plastic shrinks when it cools. | Nhựa nóng co lại khi nguội là một sự thật. | 0
= Ly nước đã đổ rồi, không ai nói khác được. Việc đã xảy ra là *fact*, còn điều ta nghĩ về nó là ý kiến.
~ L. factum: a thing done, from facere
% 1fad7@72,56,64 2714@148,62,50
factory | fact + -ory:nơi | nơi làm ra đồ vật → nhà máy
= Nguyên liệu đi vào, đồ vật được làm ra. Nơi để làm là nhà máy.
~ L. facere: to make; -ory a place
% _ 1f3ed@92,64,76 1f4e6@166,88,30<110,88
factor | fact + -or:thứ làm | thứ góp phần làm nên kết quả → yếu tố
= Cây lớn nhờ nắng, nước, đất. Mỗi thứ góp phần làm ra kết quả là một yếu tố.
~ L. factor: a doer, maker
% 2600@34,34,36 1f4a7@34,86,30 1f333@144,64,68 >58,42,106,56 >58,82,106,70
effect | ef-:ra + fect | thứ được làm ra → kết quả, tác động
= Bạn uống viên thuốc, một lúc sau hết đau. Hết đau là thứ mà viên thuốc làm ra: đó là *effect*, tác dụng.
~ L. efficere: ex out + facere to make
% 1f48a@44,62,46 1f60a@156,62,54 >74,62,120,62
+ effective | làm ra được kết quả
+ effectively
affect | af-:tới + fect | làm gì đó tới một vật → ảnh hưởng tới
= Khói thuốc bay tới người ngồi cạnh và làm họ ho. *Affect* là động từ; kết quả của nó là *effect*.
~ L. afficere: ad to + facere to do
% 1f6ac@46,70,48 1f4a8@92,54,34 1f637@160,64,54 >112,70,132,70
defect | de-:thiếu, hỏng + fect | làm hụt, làm thiếu → khuyết tật, lỗi
= Khi làm bị thiếu một chỗ, sản phẩm có vết khuyết. Chỗ hỏng đó là *defect*.
~ L. deficere: to fail, be wanting
% t-cavity@72,60,66 t-dent@148,60,56
* defective | /dɪˈfektɪv/ | bị lỗi, có khuyết tật |  | In May 2015, under pressure from the agency, Takata agreed to call 33.8 million air bags defective, which almost doubled the number of cars involved. | Tháng 5/2015, dưới áp lực của cơ quan này, Takata đồng ý công bố 33,8 triệu túi khí bị lỗi, làm số xe liên quan tăng gần gấp đôi. | 274c
perfect | per-:trọn vẹn + fect | được làm trọn vẹn → hoàn hảo
@ /ˈpɜːrfɪkt/ | hoàn hảo | Jarrett played on perfect pianos for many years after that. | Sau đó Jarrett chơi trên những cây đàn hoàn hảo suốt nhiều năm. | 0
= Làm từ đầu tới cuối, không sót một chỗ nào. Làm trọn vẹn thì hoàn hảo.
~ L. perficere: to carry to the end, finish
% 1f48e@100,60,72 2728@162,30,34
+ perfectly
infect | in-:vào + fect | đưa chất bẩn vào → lây nhiễm
@ /ɪnˈfekt/ | lây nhiễm | He tried to infect guinea pigs, rabbits and mice, but the bacteria did not grow in them. | Ông cố gây nhiễm cho chuột lang, thỏ và chuột nhắt, nhưng vi khuẩn không phát triển trong chúng. | 0
= Vi khuẩn đi vào vết đứt tay và làm nó sưng lên. Latin *inficere* là nhúng vào, làm nhiễm bẩn.
~ L. inficere: to put or dip into, to stain
% 1f9a0@48,46,48<24,30 1f590@136,68,64 >76,54,106,64
+ infection
manufacture | manu-:bàn tay + fact + -ure:việc | làm bằng tay → sản xuất
= Ngày xưa đồ vật đều làm bằng tay. Nay máy làm là chính, nhưng tên gọi vẫn giữ chữ “tay”.
~ L. manus the hand + factura a making
% 270b@50,62,54 1f528@92,40,34 2699@156,66,60
+ manufacturing
satisfaction | satis-:đủ + fact + -ion:trạng thái | làm cho đủ → sự hài lòng
= Bạn đói, người ta mang cơm tới cho ăn đủ no. Được làm cho đủ thì hài lòng.
~ L. satisfacere: satis enough + facere to do
% 1f35a@52,70,50 1f60c@146,60,60
+ satisfy
+ satisfied
efficient | ef-:ra + fic + -ient | làm ra được kết quả → hiệu quả, đỡ tốn
= Cùng một cục pin, đèn này sáng mười giờ, đèn kia chỉ năm giờ. Làm ra nhiều mà tốn ít là *efficient*.
~ L. efficere: to effect, bring about
% 1f50b@44,62,44 1f4a1@148,56,60 >74,60,112,60
sufficient | suf-:từ dưới lên + fic + -ient | làm cho đầy lên → đủ
= Rót nước từ đáy cốc lên tới vạch: vậy là đủ.
~ L. sufficere: to put under, to suffice
% |66,20,68,88,#ffffff |66,52,68,56,#8cc4dd -56,52,144,52,3,#d8412f >164,104,164,56
profit | pro-:về phía trước + fit | làm cho tiến lên → lợi nhuận
= Bỏ ra 10 đồng, thu về 13 đồng. Ba đồng tiến thêm được là lợi nhuận.
~ L. proficere: to go forward, make progress
% 1f4b0@52,70,56 1f4c8@142,60,66
benefit | bene-:tốt + fit | việc làm điều tốt → lợi ích
= Ngủ đủ làm điều tốt cho bạn: khỏe hơn, nhớ lâu hơn. Mỗi điều tốt như vậy là một lợi ích.
~ L. benefactum: bene well + facere to do
% 1f634@50,62,54 1f4aa@146,62,56 >82,60,112,60
+ beneficial
certificate | certi-:chắc chắn + fic + -ate | thứ làm cho chắc chắn → giấy chứng nhận
= Nói miệng thì chưa chắc. Có tờ giấy đóng dấu thì ai cũng tin: nó làm cho điều đó thành chắc chắn.
~ LL. certificare: to make certain
% 1f4dc@92,58,76 1f3c5@144,84,42
+ certify | -fy là “làm cho”: làm cho chắc chắn bằng giấy tờ
facility | fac + -ility:sự | làm cho dễ → cơ sở, tiện ích
= Latin *facilis* là “dễ làm”. Có phòng tập, có máy thì việc tập dễ hơn. Những thứ được dựng lên để việc dễ làm gọi là *facilities*.
~ L. facilitas, from facilis easy (easy to do); facere to do
% _ 1f3e2@100,62,70 1f6b0@38,78,32 1f3cb@164,78,34
+ facilitator | người làm cho cuộc họp chạy dễ hơn
difficulty | dif-:ngược với + fic + -ulty | không dễ làm → khó khăn
= Ngược với *facilis* (dễ làm). Việc gì làm mãi không xong thì là khó khăn.
~ L. difficultas: dis- not + facilis easy to do
% _ 1f9d7@58,60,62 26f0@144,64,76 1f4a6@92,28,20
proficient | pro-:tiến lên + fic + -ient | làm và tiến lên → thành thạo
= Làm lần đầu thì chậm. Làm mãi, mỗi lần khá hơn một chút, tới lúc thành thạo.
~ L. proficere: pro forward + facere to do; to go forward, make progress
% |20,84,34,20,#8fb1c9 |62,66,34,38,#7a9fc0 |104,48,34,56,#5a7fb8 1f9d1-200d-1f527@121,26,38<38,62 2b50@168,30,28
official | of:công việc + fic + -ial | thuộc về công việc được giao → chính thức
= Latin *officium* là công việc, bổn phận phải làm. Giấy có dấu của người đang làm bổn phận thì là giấy chính thức.
~ L. officium: a duty, for opificium, ops help + facere to do
% 1f3db@52,60,56 1f4c4@140,60,58 2705@158,82,26 >84,60,108,60
+ officer | người giữ một công việc nhà nước
artificial | arti-:tay nghề + fic + -ial | do tay nghề làm ra → nhân tạo
= Hoa thật mọc từ đất. Hoa giả do người thợ khéo tay làm ra.
~ L. artificialis, from artificium: ars art, skill + facere to make
% 1f337@50,62,48 "thật@50,106,13 1f337@150,58,48 2699@176,34,22 "người_làm@150,106,13 -100,20,100,100,2,#8d89b8
magnificent | magni-:lớn + fic + -ent | làm nên điều lớn → tráng lệ
= Đứng trước một lâu đài khổng lồ, bạn ngước lên: người ta đã làm nên một thứ thật lớn.
~ L. magnificus: magnus great + facere to do, make
% _ 1f3f0@112,54,84 1f9cd@30,86,34 >42,64,64,40
defeat | de-:gỡ bỏ + feat | làm cho hỏng việc người khác → đánh bại
= *Feat* là dạng tiếng Pháp của *fact*, “làm”. Đối thủ dựng lên kế hoạch gì, bạn gỡ bỏ hết cái đó. Vậy là họ thua.
~ OF. desfaire: to undo; L. dis- + facere to do
% 265f@128,76,42,r80 265f@66,62,52 >84,44,120,56
qualify | quali-:như thế nào + f(y) | làm cho thành người như thế → đủ điều kiện
= Đuôi *-fy* cũng là *fact*: “làm cho thành”. Bạn học, thi, có chứng chỉ: những việc đó làm bạn thành người đúng yêu cầu.
~ LL. qualificare: L. qualis of what kind + facere to make
% 1f9d1@40,68,50 1f393@154,62,54 1f4dd@98,40,32 >66,72,124,72
+ qualified
+ qualification
verify | veri-:thật + f(y) | làm cho chắc là thật → xác minh
= Có người nói lô hàng đạt. Bạn đo lại một lần để chắc điều đó là thật.
~ LL. verificare: L. verus true + facere to make
% t-caliper@70,64,72 1f4e6@136,72,42 2705@166,34,30
+ verification
+ verifiable
notify | noti-:biết + f(y) | làm cho người ta biết → thông báo
= Máy hỏng, bạn nhắn cho trưởng ca. Từ lúc đó ông ấy biết chuyện.
~ L. notificare: notus known + facere to make
% 1f9d1@36,72,48 1f4f1@94,58,36 1f514@156,46,44<120,46 >112,74,146,74
classify | classi-:nhóm + f(y) | làm thành từng nhóm → phân loại
= Một thùng táo và cam lẫn lộn. Bạn xếp táo một bên, cam một bên.
~ L. classis class + facere to make
% [16,48,72,52 [112,48,72,52 1f34e@36,74,26 1f34e@66,74,26 1f34a@132,74,26 1f34a@162,74,26 >92,20,58,42 >108,20,142,42
clarify | clari-:trong, rõ + f(y) | làm cho trong → làm rõ
= Nước đục thì không thấy đáy. Lắng cho trong thì thấy hết. Email khó hiểu, viết lại cho rõ cũng là *clarify*.
~ L. clarificare: clarus clear + facere to make
% 1f32b@48,60,58 1f48e@150,60,48 >82,60,118,60
justify | justi-:đúng, công bằng + f(y) | làm cho thành đúng → chứng minh là hợp lý
= Sếp hỏi vì sao mua máy đắt. Bạn đưa số liệu cho thấy việc đó là đúng.
~ L. justificare: justus just + facere to make
% 2696@64,58,60 1f4b0@112,82,26 1f4ca@148,56,42 2714@176,24,24
modify | modi-:mức, khuôn khổ + f(y) | làm cho vào đúng mức → sửa đổi
= Khuôn ra chi tiết hơi to. Bạn mài khuôn một chút cho về đúng mức.
~ L. modificare: modus limit, measure + facere to make
% t-mold@66,62,66 1f527@124,44,40 t-tol@160,78,40
terrify | terri-:sợ + f(y) | làm cho sợ → làm khiếp sợ
= *Terror* là nỗi sợ lớn. Con ma nhảy ra làm bạn sợ đứng tim.
~ L. terrificare: terrere to frighten + facere to make
% 1f47b@56,56,56 1f631@146,62,54 >86,56,116,58
x face, fashion | *fashion* cùng gốc “làm” nhưng nghĩa đã đi quá xa; *face* (khuôn mặt) thì từ điển chưa thống nhất. Vì vậy không xếp vào đây.

# cid | 5 | cid, cis | cắt | cid, cis | caedere | Chiếc kéo cắt đôi tờ giấy.
! Latin *caedere* nghĩa là cắt, chặt. *Scissors* (cái kéo) cũng thuộc gốc này nên rất dễ nhớ.
? Accident cũng có cid? | *Cid* trong *accident* là “rơi”, từ *cadere*. Hai động từ Latin khác nhau, viết gần giống nhau. Xem gốc tiếp theo.
scissors | sciss + -ors:vật | vật để cắt → cái kéo
@ /ˈsɪzərz/ | cái kéo | Cut the label with scissors, not with your hands. | Hãy cắt nhãn bằng kéo, đừng dùng tay. | 2
= Vật có hai lưỡi để cắt. Chữ c đầu tiên không đọc.
~ LL. cisorium: a cutting instrument, from caedere
% 2702@70,60,72 1f4c4@148,60,56
decide | de-:rời ra + cid(e) | cắt đứt → quyết định
@ /dɪˈsaɪd/ | quyết định | But it could not decide how many people wanted to buy. | Nhưng hãng không thể quyết định có bao nhiêu người muốn mua. | 0
= Có ba con đường. Bạn cắt bỏ hai, chỉ giữ một. Cắt xong thì không còn phân vân: đó là quyết định.
~ L. decidere: de off + caedere to cut
% -30,60,100,60,7,#5b4fa3 -100,60,176,20,5,#c9c5e2 -100,60,180,60,7,#5b4fa3 -100,60,176,100,5,#c9c5e2 2702@138,28,28 2702@138,92,28
+ decision
* decisive | /dɪˈsaɪsɪv/ | dứt khoát; mang tính quyết định |  | A decisive leader does not wait for a week. | Người lãnh đạo dứt khoát không chờ cả tuần. | 1f3af
precise | pre-:phía trước + cis(e) | cắt gọn phần thừa phía trước → chính xác
= Thanh gỗ thừa một đoạn, bạn cắt đúng vạch. Không thừa, không thiếu: chính xác.
~ L. praecidere: to cut off in front
% |20,56,110,22,#c98f4e [130,56,44,22 2702@130,34,34 -130,46,130,90,2,#d8412f
+ precisely
+ precision
concise | con-:gọn lại + cis(e) | đã cắt cho gọn → súc tích
= Thư dài mười dòng, bạn cắt còn ba dòng mà vẫn đủ ý. Ngắn mà đủ là *concise*.
~ L. concidere: to cut to pieces
% 1f4dc@50,60,64 2702@102,60,34 1f4c4@156,66,40
incision | in-:vào + cis + -ion:việc | cắt vào → vết mổ, vết rạch
@ /ɪnˈsɪʒn/ | vết rạch, vết mổ | The doctor made a small incision. | Bác sĩ rạch một vết nhỏ. | 2
= Bác sĩ đưa dao cắt vào da một đường nhỏ để mổ.
~ L. incidere: in into + caedere to cut
% 1f52a@70,46,50<56,24 |40,82,120,24,#e9b48c -84,82,116,82,4,#c43b3b
pesticide | pesti-:sâu bọ + cid(e) | diệt sâu bọ → thuốc trừ sâu
@ /ˈpestɪsaɪd/ | thuốc trừ sâu | Wash the fruit to remove the pesticide. | Hãy rửa trái cây để sạch thuốc trừ sâu. | 2
= “Cắt” ở đây là chém, giết. Đuôi *-cide* luôn nghĩa là diệt: *pesticide* diệt sâu bọ.
~ parts: pest + -cide, from L. caedere: to cut, kill
% 1f9f4@50,62,54 1f41b@142,68,46 274c@142,66,58

# cad | 5 | cid, cas | rơi | cad, cid, cas, cay, chan | cadere | Quả táo rơi khỏi cành.
! Latin *cadere* nghĩa là rơi. Khi có tiền tố, a đổi thành i nên trông giống gốc “cắt”: *accident*, *incident*. Đi qua tiếng Pháp, nó thành *chance*.
? Decide cũng có cid? | *Cid* trong *decide*, *precise* là “cắt”, xem gốc trước.
accident | ac-:trúng vào + cid + -ent | rơi trúng → tai nạn, chuyện không ngờ
= Bạn đang đi, chậu cây từ trên rơi trúng cạnh chân. Không ai định trước chuyện đó: tai nạn.
~ L. accidere: ad to + cadere to fall; to happen
% _ 1fab4@112,72,38<112,16 1f6b6@60,80,44 1f4a5@112,96,26 >146,16,146,76
+ accidentally
incident | in-:vào + cid + -ent | rơi vào giữa lúc đang yên → sự việc, sự cố
= Ca làm đang bình thường thì một chuyện “rơi vào” giữa chừng: máy dừng, còi kêu.
~ L. incidere: to fall into or upon
% 1f4c5@62,66,62 26a0@134,60,52<134,20 >172,16,172,70
coincide | co-:cùng nhau + in-:vào + cid(e) | rơi vào cùng một lúc → trùng nhau
@ /ˌkoʊɪnˈsaɪd/ | trùng nhau, xảy ra cùng lúc | My day off coincides with her birthday. | Ngày nghỉ của tôi trùng với sinh nhật cô ấy. | 2
= Hai việc cùng rơi vào thứ Bảy: đám cưới và ca trực. Hai việc trùng nhau.
~ L. co- together + incidere: to fall upon
% 1f4c5@100,82,54 1f492@62,26,34<62,10 1f477@138,26,34<138,10 >62,44,86,58 >138,44,114,58
+ coincidence
occasion | oc-:trước mặt + cas + -ion:việc | việc rơi tới trước mặt → dịp
= Sinh nhật, lễ tết lần lượt rơi tới trước mặt bạn. Mỗi lần như vậy là một dịp.
~ L. occidere: ob before + cadere to fall
% 1f382@60,68,54 1f384@140,66,56
case | cas(e) | chuyện rơi xuống mình → trường hợp
= Có thể trời mưa, có thể trời nắng. Chuyện nào rơi xuống thì ta tính theo chuyện đó: trường hợp.
~ L. casus: a falling, chance, from cadere
% 1f327@50,46,48 2600@150,46,48 "A@50,98,24 "B@150,98,24
chance | chan + -ce | xúc xắc rơi xuống → cơ hội; may rủi
= Xúc xắc rơi xuống mặt nào là do may rủi. Từ đó *chance* là khả năng xảy ra, là cơ hội.
~ LL. cadentia: a falling (of dice), from L. cadere
% 1f3b2@72,72,46<72,20 1f3b2@132,76,40<132,24 >172,16,172,80
decay | de-:xuống + cay | rơi rụng xuống → mục nát, sâu (răng)
@ /dɪˈkeɪ/ | mục nát, sâu răng; suy tàn | Sugar causes tooth decay. | Đường gây sâu răng. | 2
= Lá rụng xuống đất rồi mục dần. Răng bị ăn mòn dần cũng là *decay*.
~ OF. decheoir: L. de down + cadere to fall
% _ 1f333@66,62,64 1f342@128,88,30<128,40 1f342@160,92,26<160,48 >184,40,184,90
cascade | cas(c) + -ade | nước rơi từng tầng → thác; lan theo chuỗi
@ /kæˈskeɪd/ | thác nước nhỏ; xảy ra dây chuyền | One small error caused a cascade of problems. | Một lỗi nhỏ gây ra một chuỗi rắc rối. | 2
= Nước rơi từ bậc này xuống bậc kia, bậc kia xuống bậc nữa.
~ It. cascata, from cascare: to fall
% |10,26,54,94,#8d89b8 |64,54,54,66,#9d99c2 |118,82,72,38,#b9b5da 1f4a7@66,30,24<66,14 1f4a7@120,58,24<120,40 1f4a7@176,64,24<176,44
casual | cas + -ual:có tính | rơi vào lúc nào thì hay lúc đó → tùy tiện, bình thường
= Buổi hẹn trang trọng thì có lịch, có áo vest. Gặp nhau tình cờ thì mặc gì cũng được. *Casual* là kiểu “tình cờ mà có”.
~ L. casualis, from casus: a fall, accident; cadere to fall
% _ 1f455@62,60,46 1f45f@112,84,32 2615@150,60,38

# cur | 5 | cur | chạy | cur, curr, cour, corr | currere | Một người đang chạy.
! Latin *currere* nghĩa là chạy. *Courier* (người đưa hàng) và *corridor* (hành lang) cũng từ gốc này.
? Secure, accurate cũng có cur? | *Cur* trong đó là “chăm lo”, từ *cura*. Xem gốc tiếp theo.
current | curr + -ent:đang | đang chạy → dòng nước, dòng điện; hiện tại
= Dòng nước đang chạy, dòng điện đang chạy. Tháng đang chạy là tháng này, nên *current* còn nghĩa là hiện tại.
~ L. currere: to run
% ~0,60,200 1f6f6@112,54,50<50,54 26a1@164,26,34 >60,96,150,96
+ currently
occur | oc-:tới trước mặt + cur | chạy tới trước mặt mình → xảy ra
= Bạn không gọi mà chuyện đó tự chạy tới trước mặt. Chuyện tới tức là xảy ra.
~ L. occurrere: ob towards + currere to run
% _ 1f9cd@148,74,48 26a1@76,60,50<20,60 >30,26,110,26
* occurrence | /əˈkɜːrəns/ | sự việc xảy ra, lần xảy ra |  | This defect is a rare occurrence. | Lỗi này hiếm khi xảy ra. | 1f4c5
+ recurrence | re- là “lại”: chạy trở lại, tái diễn
* recur | /rɪˈkɜːr/ | tái diễn |  | We must find the cause, or the problem will recur. | Phải tìm ra nguyên nhân, nếu không lỗi sẽ tái diễn. | 1f501
course | cours(e) | đường chạy → khóa học; lộ trình
@ /kɔːrs/ | khóa học; hướng đi | This English course has twenty lessons. | Khóa tiếng Anh này có hai mươi bài. | 0
= Trường đua có đường chạy từ vạch xuất phát tới đích. Khóa học cũng có bài đầu, bài cuối: một đường chạy.
~ L. cursus: a running, from currere
% _ 1f3c3@52,76,46<20,76 1f3c1@162,64,50 -16,110,184,110,3,#8d89b8
* cursor | /ˈkɜːrsər/ | con trỏ (trên màn hình) | thứ chạy trên màn hình | The operator quickly moved the cursor up, changed the letter to “e”, and started the beam with the push of a key. | Người vận hành nhanh chóng di con trỏ lên, đổi chữ thành “e”, và bắt đầu chiếu bằng một cái nhấn phím. | 1f5b1
currency | curr + -ency:sự | thứ chạy từ tay này sang tay khác → tiền tệ
= Tờ tiền chạy từ tay bạn sang người bán, rồi sang người khác. Thứ chạy vòng quanh như thế là tiền tệ.
~ L. currere: to run
% 1faf4@36,84,44 1faf4@164,84,44 1f4b5@132,46,36<60,46 >62,20,138,20
curriculum | curr + -iculum | đường chạy → chương trình học
= Học kỳ này học gì trước, gì sau, tới đâu thì xong: đó là đường chạy của cả khóa. *CV* là *curriculum vitae*, “đường chạy của đời”.
~ L. curriculum: a running, a race course
% 1f4da@44,68,50 1f393@160,54,50 >78,62,126,58
excursion | ex-:ra + cur(s) + -ion:việc | chạy ra ngoài → chuyến đi chơi
@ /ɪkˈskɜːrʒn/ | chuyến đi chơi, tham quan | The school organized an excursion to the museum. | Trường tổ chức một chuyến tham quan bảo tàng. | 2
= Cả lớp rời trường, chạy ra ngoài một ngày rồi về.
~ L. excurrere: to run out
% _ 1f3eb@40,70,50 1f68c@126,82,42<62,82 1f3d6@176,40,34 >74,46,144,46
corridor | corr + -idor:nơi | chỗ để chạy qua → hành lang
= Lối dài giữa các phòng, người ta đi chạy qua lại, nên gọi là *corridor*.
~ It. corridore: a runner, a long line, from L. currere
% |20,14,160,92,#d6cfe8 |80,30,40,76,#f3efff 1f6aa@46,72,40 1f6aa@154,72,40 1f3c3@100,80,34<100,56

# cura | 5 | cur, sur | chăm lo | cur, sur | cura | Một người chăm tưới cái cây.
! Latin *cura* nghĩa là sự chăm lo, lo lắng.
? Current cũng có cur? | *Cur* trong đó là “chạy”, từ *currere*. Xem gốc trước.
cure | cur(e) | chăm sóc → chữa khỏi
= Người ốm được chăm sóc hằng ngày cho tới khi khỏe lại. Chăm tới khi khỏi là chữa khỏi.
~ L. cura: care, medical attendance
% 1f469-200d-2695@52,64,58 1f60a@148,66,54 1f48a@102,36,28
secure | se-:không có + cur(e) | không phải lo → an toàn, chắc chắn
= Cửa đã khóa, bạn ngủ không lo gì. Không phải lo là an toàn.
~ L. securus: se without + cura care
% 1f510@66,60,64 1f634@144,64,54
+ security
sure | sur(e) | không phải lo → chắc chắn
= *Sure* chính là *secure* đi qua tiếng Pháp và ngắn lại. Chắc rồi thì không lo nữa.
~ OF. seur, L. securus: without care
% 1f642@70,62,60 1f44d@140,62,54
+ assure | nói cho người ta hết lo: cam đoan
+ surely
+ ensure | en- là “làm cho”: làm cho chắc
+ insurance | mua để chắc rằng có người trả tiền khi gặp nạn
accurate | ac-:vào + cur + -ate | làm với sự chăm lo → chính xác
= Bạn đo cẩn thận, kiểm tra lại từng số. Vì chăm chút nên kết quả đúng.
~ L. accurare: ad + curare to take care of
% t-mic@66,60,64 1f3af@148,60,58
+ accuracy
+ accurately
* inaccurate | /ɪnˈækjərət/ | không chính xác | in- là “không” | An old gauge can give inaccurate results. | Dụng cụ đo cũ có thể cho kết quả không chính xác. | t-devi
curiosity | cur + -iosity:tính | quan tâm tới mọi thứ → sự tò mò
= Người khác đi qua, bạn dừng lại hỏi: “Cái này chạy thế nào?” Để tâm tới mọi thứ là tò mò.
~ L. curiosus: careful, inquisitive, from cura
% 1f431@60,66,56 1f4e6@142,72,52 2753@142,24,28
+ curious
manicure | mani-:bàn tay + cur(e) | chăm sóc bàn tay → làm móng
@ /ˈmænɪkjʊr/ | việc làm móng tay | She has a manicure every month. | Tháng nào cô ấy cũng đi làm móng. | 2
= Ngâm tay, cắt móng, sơn móng: chăm sóc cho bàn tay.
~ L. manus hand + cura care
% 270b@74,64,64 1f485@146,60,54
curator | cur + -ator:người | người chăm lo → người phụ trách bảo tàng
@ /kjʊˈreɪtər/ | người phụ trách bảo tàng | The curator cleaned the old painting. | Người phụ trách bảo tàng lau bức tranh cũ. | 2
= Người trông nom các bức tranh, đồ cổ, lo cho chúng không bị hỏng.
~ L. curator: one who takes care, from curare
% 1f5bc@66,56,60 1f3fa@146,40,36 1f9d1-200d-1f4bc@142,88,42

# serv | 5 | serv | giữ, canh | serv | servare | Người lính canh đứng bên chiếc rương.
! Latin *servare* nghĩa là giữ gìn, canh chừng.
? Serve, service thì sao? | *Serve*, *service*, *deserve* từ một từ Latin khác, *servire*, nghĩa là phục vụ. Hai từ chỉ khác một chữ.
reserve | re-:lại + serv(e) | giữ lại → để dành, đặt trước
= Quán đông, họ giữ lại một cái bàn cho bạn. Bàn đó không ai ngồi được: đã đặt trước.
~ L. reservare: re back + servare to keep
% 1fa91@50,76,48 1fa91@150,76,48 1faa7@100,48,54
+ reservation
* reservoir | /ˈrezərvwɑːr/ | hồ chứa nước | nơi giữ nước lại | The reservoir gives water to the whole city. | Hồ chứa cung cấp nước cho cả thành phố. | 1f4a7
* reserved | /rɪˈzɜːrvd/ | đã đặt trước; kín đáo, ít nói |  | This seat is reserved. | Ghế này đã có người đặt. | 1f4ba
observe | ob-:trước mặt + serv(e) | canh thứ trước mặt → quan sát
= Bạn ngồi yên, mắt không rời con chim trước mặt và ghi lại nó làm gì. Để mắt canh là quan sát.
~ L. observare: ob before + servare to keep, watch
% 1f9d1-200d-1f52c@44,68,52 1f426@158,54,44 >72,52,130,52 1f4dd@84,96,28
+ observer
+ observation
* observatory | /əbˈzɜːrvətɔːri/ | đài quan sát, đài thiên văn | -ory là nơi: nơi để quan sát trời | It was not in a university or a national observatory, but in the garden of a castle. | Nó không ở trường đại học hay đài thiên văn quốc gia, mà ở trong khu vườn của một lâu đài. | 1f52d
preserve | pre-:trước + serv(e) | giữ trước khi hỏng → bảo tồn, gìn giữ
= Dâu chín sẽ hỏng. Bạn làm mứt cất vào lọ trước khi nó hỏng, để ăn cả năm.
~ L. praeservare: prae before + servare to keep
% 1f353@44,62,46 1fad9@144,62,66 >74,60,106,60
conservation | con-:kỹ + serv + -ation:việc | việc giữ gìn cẩn thận → bảo tồn
= Rừng còn ít, người ta giữ lại cho đời sau, không chặt nữa.
~ L. conservare: con + servare to keep
% 1f932@100,86,66 1f333@100,42,56
+ conservative | muốn giữ cái cũ: bảo thủ, thận trọng

# dict | 5 | dict | nói | dict, dic, judg | dicere | Một người đang nói.
! Latin *dicere* nghĩa là nói. *Dictionary* là quyển sách ghi lại các lời nói, tức là các từ.
dictionary | dict + -ionary:nơi chứa | sách chứa các từ → từ điển
@ /ˈdɪkʃəneri/ | từ điển | He made books about religion, science, history and medicine, and a dictionary, too. | Ông làm sách về tôn giáo, khoa học, lịch sử và y học, và cả một cuốn từ điển. | 0
= Mọi từ người ta nói được gom vào một quyển, tra là thấy.
~ L. dictio: a saying, a word
% 1f4d6@100,72,76 1f524@100,30,34
predict | pre-:trước + dict | nói trước → dự đoán
= Trời còn nắng, bạn đã nói: “Chiều nay sẽ mưa.” Nói trước khi nó xảy ra là dự đoán.
~ L. praedicere: prae before + dicere to say
% 1f5e3@44,64,50 1f52e@112,62,46 1f327@170,44,40 >68,30,148,30
+ prediction
+ predictable
contradict | contra-:ngược lại + dict | nói ngược lại → nói trái, mâu thuẫn
@ /ˌkɑːntrəˈdɪkt/ | nói trái lại, mâu thuẫn với | The two reports contradict each other. | Hai báo cáo mâu thuẫn với nhau. | 2
= Người này nói “đúng”, người kia nói “sai”. Nói ngược nhau là mâu thuẫn.
~ L. contradicere: to speak against
% 1f9d1@34,80,44 1f469@166,80,44 2705@76,40,36 274c@124,40,36
verdict | ver-:thật + dict | lời nói thật → phán quyết
= Nghe hết hai bên, người ta tuyên bố đâu là sự thật. Lời tuyên bố đó là phán quyết.
~ LL. veredictum: vere truly + dictum a saying
% 1f9d1-200d-2696@56,62,62 1f4ac@138,50,56 2714@138,46,26
addiction | ad-:cho, vào + dict + -ion:trạng thái | bị “phán” giao cho một thứ → sự nghiện
= Ở La Mã xưa, tòa phán giao một người cho chủ nợ. Người nghiện cờ bạc cũng như bị giao cho cái máy: nó làm chủ mình.
~ L. addicere: to award, give over by a judge’s word
% 1f3b0@52,62,58 26d3@106,62,40 1f635@158,62,50
* dictation | /dɪkˈteɪʃn/ | bài chính tả, đọc cho chép | người này nói, người kia viết | Dictation is a good way to train your ears. | Nghe chép chính tả là cách luyện tai tốt. | 270d
indicate | in-:vào + dic + -ate | nói bằng cách chỉ vào → chỉ ra, cho thấy
= Kim đồng hồ chỉ vào số 3: nó “nói” cho bạn biết mấy giờ. Chỉ cho người ta thấy là *indicate*.
~ L. indicare: in + dicare to proclaim, to point out
% t-gauge@120,60,70 1f449@46,60,44<24,60
+ indication
+ index | ngón tay trỏ là *index finger*; bảng chỉ mục chỉ cho bạn trang nào
judge | ju-:luật + dg(e) | người nói luật → thẩm phán; đánh giá
= Ai đúng ai sai thì nghe người nói luật. Từ nghĩa đó, *judge* còn là đánh giá.
~ L. judex: jus law + dicare to say, pronounce
% 1f469-200d-2696@66,62,66 2696@142,62,56
+ judgment
condition | con-:cùng + dit + -ion:điều | điều hai bên cùng nói ra → điều kiện; tình trạng
= Trước khi ký, hai bên ngồi lại nói: “Tôi bán, với điều kiện anh trả trước.” Điều cùng nói ra đó là *condition*.
~ L. condicio: agreement; con with + a root akin to dicere to say
% 1f9d1@36,70,46 1f468@164,70,46 1f4c4@100,72,38 1f4ac@66,34,26 1f4ac@134,34,26

# sta | 9 | sta | đứng | sta, stat, stan, stit, stin, ste | stare | Một cái cột đứng yên giữa gió.
! Latin *stare* nghĩa là đứng, cùng họ với *stand* trong tiếng Anh. Đây là gốc có nhiều từ nhất trong bộ từ của bạn: thấy *sta* thì nghĩ tới thứ gì đó đứng, đứng yên, hoặc được dựng lên.
? Sao có từ viết là stit? | *Stit* trong *institute* là *sta* bị đổi nguyên âm khi đứng sau tiền tố. Nghĩa vẫn là “dựng cho đứng”.
stable | sta + -ble:có thể | đứng vững được → ổn định, vững chắc
= Cái ghế bốn chân đứng trên nền phẳng thì không lung lay.
~ L. stabilis: firm, from stare to stand
% _ 1fa91@100,68,66 2705@156,40,30
state | stat(e) | cách mà mọi thứ đang đứng → trạng thái; nhà nước; nêu ra
= Bạn hỏi “tình hình đang đứng ở đâu?” để biết trạng thái. Một nước tự đứng được là một *state*. *State a fact* là dựng sự thật lên cho mọi người thấy.
~ L. status: a standing, position; from stare to stand
% _ 1f3db@110,58,70 1f6a9@46,56,44
statue | stat + -ue | vật dựng cho đứng → bức tượng
= Người thật đi lại. Bức tượng thì đứng mãi một chỗ.
~ L. statua, from stare to stand
% _ 1f5fd@100,58,86
status | stat + -us | chỗ đang đứng → địa vị; tình trạng
= Trên bậc thang của công ty, bạn đang đứng ở bậc nào? Đơn hàng đang đứng ở bước nào? Cả hai đều là *status*.
~ L. status: a standing, position; from stare to stand
% |20,84,40,20,#8fb1c9 |62,66,40,38,#7a9fc0 |104,46,40,58,#5a7fb8 1f9cd@82,44,40 1f4cd@164,40,34
stance | stan + -ce | cách đứng → lập trường
= Võ sĩ đứng thế nào thì đánh thế ấy. Trong tranh luận, chỗ bạn đứng là lập trường của bạn.
~ OF. estance, from L. stare to stand
% _ 1f94a@70,68,56 1f5e3@148,54,44
constant | con-:hẳn + stan + -t | đứng hẳn một chỗ → không đổi; liên tục
= Nhiệt độ phòng đo lúc nào cũng 20 độ. Nó đứng yên ở đó.
~ L. constare: con together, firmly + stare to stand
% 1f321@44,58,60 -84,60,184,60,5,#3b6fb6 "20°C@134,48,18
+ constantly
circumstance | circum-:xung quanh + stan + -ce | những thứ đứng quanh bạn → hoàn cảnh
= Bạn đứng ở giữa. Thời tiết, tiền bạc, gia đình đứng vòng quanh và ảnh hưởng tới bạn.
~ L. circumstare: circum around + stare to stand
% 1f9cd@100,62,42 1f327@44,36,30 1f4b0@156,36,30 1f468-200d-1f469-200d-1f467@44,88,30 23f0@156,88,30
distance | di-:ra xa + stan + -ce | đứng cách xa nhau → khoảng cách
= Hai người đứng xa nhau. Khoảng trống ở giữa là *distance*.
~ L. distare: dis- apart + stare to stand
% _ 1f9cd@24,76,46 1f9cd@176,76,46 >92,60,48,60 >108,60,152,60
+ distant
instance | in-:ở ngay + stan + -ce | việc đang đứng ngay trước mắt → ví dụ, trường hợp
= Nói chung chung thì khó hiểu. Bạn chỉ vào một việc đang có trước mắt: *for instance*.
~ L. instantia, from instare: to stand upon, be present
% [116,34,56,56 1f34e@144,62,38 1f449@66,62,48
instant | in-:ở ngay + stan + -t | đứng sát bên → ngay lập tức
= Việc đang đứng sát cạnh bạn thì không phải chờ. Mì ăn liền là *instant noodles*.
~ L. instare: in upon + stare to stand
% 1f35c@74,66,60 26a1@144,56,50
+ instantly
substance | sub-:bên dưới + stan + -ce | thứ đứng bên dưới vẻ ngoài → chất, vật chất
= Lớp sơn thì ở ngoài. Bên dưới là gỗ hay sắt? Thứ nằm dưới lớp vỏ là *substance*.
~ L. substare: sub under + stare to stand
% |60,30,80,16,#d8412f |60,46,80,48,#c98f4e >30,100,56,76 1f50d@160,66,38
obstacle | ob-:chắn trước + sta + -cle | thứ đứng chắn trước mặt → chướng ngại
= Bạn đang đi thì có tảng đá đứng giữa đường.
~ L. obstare: ob before, against + stare to stand
% _ 1f6b6@40,76,46 1faa8@128,76,54 26d4@128,30,26 >64,66,92,66
establish | e:(tiếng Pháp thêm) + sta + -blish | làm cho đứng vững → thành lập; xác lập
= Lập một công ty là dựng nó lên và làm cho nó đứng vững.
~ L. stabilire: to make firm, from stabilis, stare to stand
% _ 1f3e2@104,60,72<104,96 >164,96,164,36
contrast | contra-:ngược lại + st | đứng ngược phía nhau → sự tương phản
= Đặt con chó đen cạnh con chó trắng. Hai màu đứng ngược nhau nên ai cũng thấy khác. Chữ a của *contra* và *sta* nhập làm một.
~ LL. contrastare: L. contra against + stare to stand
% |0,0,100,120,#2b2850 |100,0,100,120,#ffffff 26aa@50,60,46 26ab@150,60,46
institute | in-:vào + stit + -ute | thứ được dựng lên → viện nghiên cứu
= Nhà nước dựng lên một nơi để nghiên cứu. Nơi đó đứng lâu dài, nên gọi là *institute*.
~ L. instituere: in + statuere to cause to stand, set up
% _ 1f3db@90,60,76 1f52c@164,72,40
+ institution
destination | de-:hẳn + stin + -ation:chỗ | chỗ đã định để đứng lại → điểm đến
= Bạn đi qua nhiều nơi, nhưng chỗ đã định sẵn để dừng chân chỉ có một.
~ L. destinare: to make fast, determine; de + a root akin to stare to stand
% _ 1f697@36,86,34 1f4cd@160,58,50 >60,60,130,60
system | sy-:cùng nhau + ste + -m | nhiều thứ đứng cùng nhau → hệ thống
= Một bánh răng thì không làm gì được. Nhiều bánh răng đặt khớp với nhau thì thành một hệ thống.
~ Gr. systema: syn with + histanai to place, make stand
% 2699@66,50,52 2699@112,76,44 2699@148,44,40
+ systemic
statistic | stat + -istic | con số về nhà nước → số liệu thống kê
= Ban đầu, đây là việc ghi số liệu của một nhà nước (*state*): bao nhiêu dân, bao nhiêu thuế.
~ F. statistique, from the same source as state: L. status
% 1f3db@50,60,60 1f4ca@146,60,56 >86,60,112,60
+ statistical
x stage, stay | cũng thuộc họ này nhưng đi vòng qua tiếng Pháp nên khó thấy. Bạn cứ nhớ thẳng nghĩa của chúng.

# act | 9 | act | làm | act, ag | agere | Một cánh tay gạt cần cho máy chạy.
! Latin *agere* là làm, làm cho chạy. *Act* là dạng quá khứ của nó: “đã làm”.
act | act | làm một việc → hành động; diễn
= Nói thì dễ. *Act* là làm thật. Diễn viên cũng “làm” một nhân vật trên sân khấu.
~ L. actus: done, from agere to do
% _ 1f3ad@100,56,64
active | act + -ive:hay | hay làm → năng động, đang hoạt động
= Có người ngồi một chỗ, có người lúc nào cũng làm gì đó.
~ L. activus, from agere to act
% _ 1f3c3@66,68,52 1f6b4@142,68,50
+ activate | làm cho nó hoạt động
actual | act + -ual | đã làm, đã xảy ra → thực tế
= Kế hoạch là 100 cái. Số đã làm ra là 95. Con số 95 là *actual*.
~ L. actualis, from agere to do, act
% "100@50,56,30,#8d89b8 "95@150,56,34,#2f8a63 "kế_hoạch@50,86,13,#8d89b8 "đã_làm@150,86,13,#2f8a63 >82,48,114,48
+ actually
interact | inter-:lẫn nhau + act | làm qua lại với nhau → tương tác
= Bạn nói, họ đáp. Bạn gật đầu, họ cười. Người này làm thì người kia cũng làm.
~ inter- between + act, L. agere to do
% _ 1f9d1@34,72,46 1f468@166,72,46 >60,54,138,54 >138,78,60,78
+ interaction
react | re-:lại + act | làm lại một việc đáp trả → phản ứng
= Quả bóng bay tới, bạn giơ tay chụp. Có việc xảy ra trước, bạn làm một việc đáp lại.
~ re- back + act, L. agere to do
% 26be@36,40,32<8,30 1f932@136,66,56 >58,46,104,60
+ reaction
exact | ex-:ra, tới cùng + act | làm tới cùng → chính xác
= Cắt gần đúng thì ai cũng làm được. Làm tới cùng, không thừa không thiếu, thì mới là *exact*.
~ L. exactus: precise; from exigere, ex out + agere to drive
% 1f3af@100,60,80
+ exactly
agent | ag + -ent:người | người làm việc thay → người đại diện
= Ca sĩ thì hát. Việc gọi điện, ký hợp đồng có một người khác làm thay.
~ L. agens: acting, from agere to act
% 1f468-200d-1f4bc@66,66,56 1f4de@124,46,32 1f4dd@150,78,34
+ agency
agenda | ag + -enda:những thứ phải | những việc phải làm → chương trình nghị sự
= Trước cuộc họp, bạn viết ra: 1, 2, 3. Đó là danh sách việc phải làm trong buổi họp.
~ L. agenda: things to be done, from agere to do
% 1f4cb@100,60,80

# gress | 9 | gress | bước | gress, grad, gred | gradi | Một người bước lên từng bậc.
! Latin *gradi* là bước, *gradus* là một bước, một bậc thang. *Grade* (điểm, bậc) cũng từ đây.
progress | pro-:ra phía trước + gress | bước về phía trước → sự tiến bộ
= Hôm qua ở bậc 3, hôm nay ở bậc 4. Bạn đang bước tới.
~ L. progredi: pro forward + gradi to step, go
% |20,84,34,20,#8fb1c9 |58,66,34,38,#7a9fc0 |96,48,34,56,#5a7fb8 1f6b6@113,28,36<38,64 >142,40,186,40
+ progressive
aggressive | ag-:tới + gress + -ive:hay | hay bước tới đối phương → hung hăng; quyết liệt
= Người hiền thì đứng yên. Người hung hăng bước sát tới trước mặt bạn.
~ L. aggredi: ad to + gradi to step
% _ 1f620@66,60,46<30,60 1f628@156,60,40 >94,60,130,60
gradient | grad + -ient | bước dần → độ chênh dần
= Nhiệt độ trong khuôn không nhảy một phát từ 20 lên 80. Nó tăng từng bước nhỏ từ chỗ này tới chỗ kia.
~ L. gradiens: stepping, from gradi to step
% t-grad@100,60,86
gradually | grad + -ually:một cách | từng bước một → dần dần
= Trời không tối ngay. Nó tối từng bước một.
~ from gradual, L. gradus a step
% 1f315@30,60,38 1f313@78,60,38 1f319@126,60,38 1f311@172,60,38 >50,96,152,96
graduate | grad + -uate | lên được một bậc → tốt nghiệp
= Học xong bốn năm, bạn bước lên một bậc mới và nhận bằng.
~ LL. graduatus, from L. gradus a step, degree
% |96,66,56,38,#7a9fc0 |40,84,56,20,#8fb1c9 1f393@124,40,46 >60,70,96,48
+ graduation
ingredient | in-:vào + gred + -ient | thứ bước vào trong nồi → nguyên liệu
= Hành, thịt, muối lần lượt “đi vào” nồi. Thứ nào đi vào là nguyên liệu.
~ L. ingredi: in into + gradi to go
% 1f372@100,82,60 1f9c5@52,30,28 1f955@100,20,28 1f9c2@148,30,28 >76,34,90,54 >124,34,110,54

# sequ | 9 | sequ | đi theo | sequ, secu, second, cut | sequi | Đàn vịt con đi theo vịt mẹ.
! Latin *sequi* là đi theo. Việc này theo sau việc kia, nên các từ này nói về thứ tự và hậu quả.
sequence | sequ + -ence:sự | cái này đi theo cái kia → trình tự, chuỗi
= 1 rồi 2 rồi 3. Đảo lại thì sai, vì mỗi bước phải theo sau bước trước.
~ L. sequentia, from sequi to follow
% "1@34,74,40 "2@100,74,40 "3@166,74,40 >52,60,80,60 >118,60,146,60
consequence | con-:cùng + sequ + -ence:điều | điều đi theo sau → hậu quả, kết quả
= Bạn thức khuya. Sáng hôm sau, cơn buồn ngủ đi theo.
~ L. consequentia: con with + sequi to follow
% 1f319@40,54,44 1f62b@156,60,52 >70,60,122,60
+ consequently
subsequent | sub-:ngay sau + sequ + -ent:có tính | theo sát ngay sau → sau đó, tiếp theo
= Lô đầu có lỗi. Các lô theo ngay sau thì tốt.
~ L. subsequi: sub under, close after + sequi to follow
% 1f4e6@36,66,36 274c@36,34,20 1f4e6@96,66,36 1f4e6@136,66,36 1f4e6@176,66,36 >56,96,176,96
+ subsequently
second | second | người đi theo sau người đầu → thứ hai
= Người thứ nhất về đích. Người đi theo ngay sau là người thứ hai.
~ L. secundus: following, second; from sequi to follow
% _ 1f3c3@148,70,46 1f3c3@86,70,46<40,70 1f948@86,30,28
+ secondary
+ secondly
executive | ex-:tới cùng + ecut + -ive:người | người theo việc tới cùng → giám đốc điều hành
= Họp xong ai cũng về. Có một người phải theo việc đó cho tới khi xong: người điều hành. Sau *ex-*, chữ s của gốc bị nuốt.
~ L. exsequi: ex out, to the end + sequi to follow
% 1f468-200d-1f4bc@50,66,54 1f4cb@110,50,36 1f3c1@166,54,44 >84,86,146,86

# plic | 9 | plic, ply | gấp | plic, ply, ploy, plex | plicare | Hai bàn tay gấp một tờ giấy.
! Latin *plicare* là gấp, cuộn. Qua tiếng Pháp, nó thành *ply* và *ploy*: *apply*, *reply*, *employ*.
apply | ap-:tới + ply | gấp áp sát vào → áp dụng; nộp đơn
= Dán miếng băng: bạn áp nó sát vào da. Áp một quy tắc vào việc cũng là *apply*. Nộp đơn là “áp mình” vào một chỗ làm.
~ L. applicare: ad to + plicare to fold; to join, attach to
% 1fa79@110,50,46<110,18 270b@80,78,52 >150,30,130,46
+ application
+ applicant
reply | re-:ngược lại + ply | gấp lại gửi trả → trả lời
= Ngày xưa nhận thư, người ta viết câu trả lời, gấp lại rồi gửi về.
~ L. replicare: re back + plicare to fold
% 1f4e8@50,56,44 1f4e9@150,56,44 >122,80,78,80
employ | em-:vào trong + ploy | gói vào trong việc → thuê, tuyển dụng
= Công ty “gói” bạn vào trong công việc của nó. Từ hôm nay bạn là người ở bên trong.
~ F. employer, L. implicare: in in + plicare to fold
% [92,26,96,76 1f3ed@150,56,46 1f477@112,74,36<40,74 >30,40,84,40
+ employee | -ee: người được thuê
+ employer | -er: người đi thuê
+ employment
+ unemployed
+ unemployment
imply | im-:vào trong + ply | gấp ý vào bên trong → ngụ ý
= Bạn nói “Trong này nóng nhỉ”. Ý muốn mở cửa sổ được gấp kín bên trong câu nói.
~ from the same source as employ, L. implicare: in + plicare to fold
% 1f5e3@44,64,48 1f4ac@116,48,62 1fa9f@116,44,24
+ implication
complicated | com-:cùng nhau + plic + -ated:bị | gấp nhiều lớp vào nhau → phức tạp
= Một nếp gấp thì dễ mở. Gấp hai mươi lớp chồng nhau thì khó gỡ.
~ L. complicare: com together + plicare to fold
% 1f9f6@100,60,78
complex | com-:cùng nhau + plex | nhiều sợi bện vào nhau → phức tạp; khu phức hợp
= Dây điện sau tủ máy bện vào nhau. Nhiều tòa nhà nối với nhau cũng là một *complex*.
~ L. complecti: com together + plectere to twist, akin to plicare to fold
% 1f3e2@50,64,50 1f3e8@100,64,50 1f3ec@150,64,50 -50,96,150,96,5,#5a7fb8
multiply | multi-:nhiều + ply | gấp lên nhiều lần → nhân lên
= Tiếng Việt cũng nói “gấp ba”: 2 gấp ba lần là 6.
~ L. multiplicare: multus many + plicare to fold
% "2_×_3@58,68,30 "6@156,72,46,#c4483b >96,58,130,58
duplicate | du-:hai + plic + -ate | gấp làm hai → bản sao
= Gấp tờ giấy còn ướt mực làm đôi rồi mở ra: bên kia có hình y hệt.
~ L. duplicare: to double, from duplex; duo two + plicare to fold
% 1f4c4@60,60,56 1f4c4@140,60,56<60,60 >82,20,120,20

# lect | 9 | lect, leg | nhặt, chọn; đọc | lect, leg, lig | legere | Một bàn tay nhặt quả vào giỏ.
! Latin *legere* ban đầu là nhặt, gom. Đọc là “nhặt” từng chữ, nên *legere* cũng là đọc.
collect | col-:cùng lại + lect | nhặt gom lại một chỗ → thu thập, sưu tầm
= Vỏ sò nằm rải rác trên bãi biển. Bạn nhặt từng cái, bỏ chung vào một xô.
~ L. colligere: con together + legere to gather
% 1f41a@24,34,24 1f41a@176,30,24 1f41a@30,92,24 1f9fa@104,66,54 >44,44,76,58 >160,42,132,58
+ collection
+ collector
select | se-:tách riêng + lect | nhặt ra để riêng → chọn
= Trong mười quả táo, bạn nhặt quả đẹp nhất ra để riêng.
~ L. seligere: se aside + legere to gather, choose
% 1f34f@28,74,30 1f34f@58,74,30 1f34f@88,74,30 1f34e@158,52,42<100,74 >108,58,132,54
+ selection
elect | e-:ra + lect | chọn ra một người → bầu
= Cả lớp bỏ phiếu và chọn ra một lớp trưởng.
~ L. eligere: e out + legere to choose
% 1f5f3@56,66,58 1f64b@148,60,54 >90,60,118,60
+ election
lecture | lect + -ure:việc | việc đọc cho người nghe → bài giảng
= Thời chưa có sách in, thầy đứng trên bục đọc sách, học trò ngồi chép.
~ LL. lectura, from L. legere to read
% 1f468-200d-1f3eb@58,58,64 1f4d6@100,78,28 1f9d1-200d-1f393@160,78,42
legend | leg + -end:thứ phải | chuyện đáng để đọc → truyền thuyết
= Chuyện về các vị thánh được đọc to trong nhà thờ. Kể mãi, chuyện thành truyền thuyết.
~ LL. legenda: things to be read, from legere to read
% 1f4dc@52,60,60 1f409@142,56,66
intelligent | intel-:ở giữa + lig + -ent:có tính | biết chọn ra giữa nhiều thứ → thông minh
= Giữa nhiều ý kiến, người thông minh nhặt ra đúng cái hợp lý.
~ L. intelligere: inter between + legere to gather, choose
% 1f9e0@52,56,54 1f4a1@148,54,46 2753@100,30,22 2753@100,62,22 2753@100,94,22
+ intelligence
+ intellectual | intellect là phần đầu óc dùng để hiểu

# reg | 9 | rect, reg | thẳng; cai quản | rect, reg, ress | regere | Một cái thước kẻ đường thẳng.
! Latin *regere* là dẫn cho thẳng, rồi thành cai quản. *Rectum* là “thẳng”. Thẳng và đúng đi với nhau, giống tiếng Việt “ngay thẳng”.
direct | di-:hẳn + rect | thẳng một mạch → trực tiếp
= Chuyến bay thẳng không dừng ở đâu. Nói thẳng là không vòng vo.
~ L. dirigere: to make straight; dis- + regere to guide
% 2708@60,52,42<20,52 1f4cd@176,52,34 >84,52,152,52
+ direction
+ directly
+ director | người dẫn cả nhóm đi đúng hướng
+ indirect | in- là “không”: đi vòng
correct | cor-:cho hẳn + rect | nắn cho thẳng → đúng; sửa cho đúng
@ /kəˈrekt/ | đúng; sửa cho đúng | But “all correct” does not start with O and K. | Nhưng “all correct” không bắt đầu bằng O và K. | 0
= Thanh sắt cong thì nắn cho thẳng. Câu sai thì sửa cho đúng.
~ L. corrigere: cor- + regere to lead straight
% -20,80,60,50,6,#8d89b8 -60,50,90,84,6,#8d89b8 >100,64,126,64 -134,64,190,64,6,#2f8a63 2705@162,34,26
+ correctly
+ incorrect | in- là “không”
+ corrective | để nắn lại cho đúng: *corrective action*
region | reg + -ion:nơi | vùng do một người cai quản → vùng, khu vực
= Vua chia nước thành từng phần, mỗi phần có một người trông coi.
~ L. regio: a direction, boundary line, region; from regere to guide
% 1f5fa@92,60,80 1f4cd@116,42,32
+ regional
regular | reg + -ular | theo đúng thước → đều đặn; thông thường
= Latin *regula* là cái thước. Các vạch trên thước cách đều nhau. Xe buýt mười phút một chuyến cũng đều như vậy.
~ L. regularis, from regula a rule, ruler; regere to guide
% 1f4cf@100,66,96
+ regularly
regulate | reg + -ulate | đặt vào khuôn thước → điều tiết, quản lý
= Van nước tự do thì chảy ào ào. Bạn vặn cho nó chảy đúng mức.
~ L. regulare, from regula a rule
% 1f6b0@62,60,56 1f39b@142,60,50
+ regulation
address | ad-:tới + dress | hướng thẳng tới → phát biểu trước; giải quyết
= Gửi thư thì ghi địa chỉ để thư đi thẳng tới một nhà. *Address a problem* là hướng thẳng vào vấn đề, không né. *Dress* ở đây không phải cái váy: nó là *direct* đi qua tiếng Pháp.
~ OF. adrecier: to straighten, address; from L. ad to + directus straight
% 2709@44,60,44 1f3e0@154,60,54 >74,60,120,60

# pear | 9 | pear, par | hiện ra | pear, par | parere | Mặt trời hiện ra sau đám mây.
! Latin *parere* là hiện ra cho người ta thấy.
? Có liên quan tới quả lê (pear) không? | Không. *Pear* quả lê là từ khác, đọc /per/. *Appear* đọc /əˈpɪr/.
appear | ap-:tới + pear | hiện ra trước mắt → xuất hiện
= Mây tan, mặt trăng hiện ra.
~ L. apparere: ad to + parere to come forth, be visible
% 1f315@116,54,60 2601@52,70,66<100,60 >60,24,20,24
+ appearance
+ disappear | dis- là “ngược lại”
apparent | ap-:tới + par + -ent:có tính | đang hiện ra trước mắt → rõ ràng; có vẻ như
= Vết xước nằm ngay trên mặt sản phẩm, ai nhìn cũng thấy.
~ L. apparens: appearing, from apparere
% 1f440@50,56,46 1f4f1@142,62,56 -128,48,154,74,3,#d8412f >78,60,108,60
+ apparently
transparent | trans-:xuyên qua + par + -ent:có tính | hiện ra xuyên qua → trong suốt
= Đứng sau tấm kính, bạn vẫn thấy cái cây phía bên kia.
~ L. trans through + parere to appear
% 1f333@140,60,66 [84,16,22,88 1f440@38,60,42 >62,60,82,60

# pris | 9 | pris, prehend | nắm lấy | pris, prent, prehens | prehendere | Một bàn tay chộp lấy quả bóng.
! Latin *prehendere* là nắm lấy. Tiếng Pháp rút lại thành *prendre*, dạng quá khứ là *pris*.
surprise | sur-:từ trên xuống + pris(e) | bị chụp bất ngờ → điều bất ngờ
= Bạn đang ngồi, có người từ phía sau chụp lấy vai. Giật mình!
~ F. surprendre: sur over + prendre to take, L. prehendere
% 1f9d1@100,82,50 1f450@100,30,50<100,8 2757@156,56,30
+ surprised
+ surprising
comprise | com-:cùng + pris(e) | nắm chung trong tay → gồm có
= Một bàn tay nắm lại, bên trong có năm viên bi. Bàn tay đó *comprises* năm viên.
~ F. comprendre, L. comprehendere: com together + prehendere to grasp
% [40,24,120,72 1f534@68,46,24 1f535@100,46,24 1f7e2@132,46,24 1f7e1@84,76,24 1f534@116,76,24
comprehensive | com-:cùng + prehens + -ive:có tính | nắm được hết mọi thứ → toàn diện
= Bản kiểm tra nắm hết các kích thước, không sót cái nào.
~ L. comprehendere: com together + prehendere to grasp
% 1f932@100,92,64 1f4cb@66,42,32 1f4cf@100,34,32 1f4ca@134,42,32
apprenticeship | ap-:tới + prentic + -eship:thời gian | thời gian nắm lấy cái nghề → thời gian học nghề
= Người thợ trẻ đứng cạnh thầy, nắm dần từng thao tác. Hết thời gian đó thì thành nghề.
~ from apprentice; OF. aprendre to learn, L. apprehendere to grasp
% 1f468-200d-1f527@58,60,58 1f9d1-200d-1f527@136,72,44 1f527@98,40,26

# cover | 9 | cover | che, phủ | cover | cooperire | Một tấm khăn phủ lên cái bàn.
! Latin *cooperire* là che kín, qua tiếng Pháp *couvrir* thành *cover*.
cover | cover | phủ lên → che; cái nắp, bìa
= Trời mưa, bạn phủ tấm bạt lên xe.
~ F. couvrir, L. cooperire to cover
% _ 1f697@100,80,46 |62,40,76,14,#3b6fb6 >100,8,100,34
+ covered
+ coverage | phủ được bao nhiêu: bảo hiểm “phủ” những rủi ro nào, báo “phủ” tin nào
discover | dis-:bỏ đi + cover | bỏ tấm che đi → khám phá
= Kho báu nằm dưới lớp cát. Gạt cát đi, bạn thấy nó.
~ OF. descovrir: des- (L. dis-) off + couvrir to cover
% _ 1f4b0@100,78,46 1f343@50,40,26<90,70 1f343@154,40,26<110,70 2728@136,66,24
+ discovery
x recover, recovery | nhìn như re- + cover nhưng không phải. Từ này đến từ Latin *recuperare*, nghĩa là lấy lại.

# pet | 9 | pet | tìm tới, nhắm tới | pet, peat | petere | Hai người cùng lao tới một chiếc cúp.
! Latin *petere* là nhắm tới, tìm để lấy cho được.
compete | com-:cùng + pet(e) | cùng nhắm tới một thứ → thi đấu
= Một chiếc cúp, hai người cùng muốn. Cả hai cùng lao tới.
~ L. competere: com together + petere to seek
% 1f3c6@36,60,54 1f3c3@124,36,44<170,36 1f3c3@142,86,44<188,86 >98,60,70,60
+ competition
+ competitor
+ competitive
+ competency | đủ sức để theo được việc
repeat | re-:lại + peat | nhắm tới lần nữa → lặp lại
= Đo một lần chưa chắc, bạn đo lại, rồi lại đo lần nữa, đúng điểm đó.
~ L. repetere: re again + petere to fall upon, seek
% 1f501@100,60,74
+ repeated
+ repeatable
+ repeatability | cùng một người đo lại có ra cùng kết quả không

# us | 9 | us | dùng | us | uti, usus | Một bàn tay cầm dụng cụ.
! Latin *uti* là dùng, dạng quá khứ là *usus*.
use | us(e) | dùng → dùng; công dụng
= Cái kìm nằm trong hộp thì chưa có ích. Cầm lên làm việc là *use*.
~ L. usus use, from uti to use
% 1f590@66,72,54 1f527@120,48,48
+ user
+ used | đã có người dùng rồi
+ useless | -less là không có: không có công dụng
+ usage
usual | us + -ual:có tính | hay dùng tới → thường lệ
= Quán quen, món quen, ghế quen: thứ bạn dùng hoài.
~ L. usualis, from usus use
% _ 2615@70,66,46 1f4c5@138,58,46
+ unusual | un- là “không”

# log | 10 | log | lời nói; môn học | log | logos | Một người nói, chữ bay ra.
! Từ này là tiếng Hy Lạp, không phải Latin. *Logos* là lời nói, lý lẽ. Nói có lý lẽ về một chủ đề thì thành môn học, nên *-logy* là “môn học về”.
biology | bio-:sự sống + log + -y | môn học về sự sống → sinh học
= *Bio* là sự sống. Cây, con vật, tế bào: thứ gì sống thì môn này học.
~ Gr. bios life + -logy, logos speech
% 1f33f@52,60,46 1f98b@104,44,38 1f9eb@154,66,44
+ biological
technology | techno-:tay nghề, kỹ thuật + log + -y | môn học về kỹ thuật → công nghệ
= *Techne* là tay nghề làm ra đồ vật.
~ Gr. techne art, skill + -logy, logos speech
% 1f916@60,58,56 1f4f1@120,48,36 2699@154,76,36
+ technological
psychology | psycho-:tâm trí + log + -y | môn học về tâm trí → tâm lý học
= *Psyche* là linh hồn, tâm trí. Môn này hỏi vì sao người ta nghĩ và làm như vậy. Chữ p không đọc: /saɪˈkɑːlədʒi/.
~ Gr. psyche soul, mind + -logy, logos speech
% 1f9d1@66,66,62 1f9e0@130,40,40 2753@166,72,28
+ psychological
+ psychologist
metrology | metro-:đo + log + -y | môn học về đo → đo lường học
= Nghề của bạn. *Metron* là đo, cùng họ với *meter*. Đừng nhầm với *meteorology* (khí tượng).
~ Gr. metron measure + -logy, logos speech
% t-caliper@62,58,70 t-cmm@144,58,66
logical | log + -ical:có tính | có lý lẽ → hợp lý
= Câu sau nối được với câu trước, không nhảy cóc.
~ L. logicus, Gr. logikos: of speech or reason; logos
% "A@34,70,34 "B@100,70,34 "C@166,70,34 >50,58,82,58 >116,58,148,58
apology | apo-:rời khỏi + log + -y | lời nói để gỡ mình ra → lời xin lỗi
= Ở tòa án Hy Lạp, đây là lời tự biện hộ, để tách mình khỏi lời buộc tội. Về sau nó thành lời nhận lỗi.
~ Gr. apologia: apo from + logos speech; a speech in defense
% 1f64f@58,66,52 1f4ac@132,48,58 1f494@132,44,24
+ apologize
analog | ana-:theo + log | theo đúng tỷ lệ → dạng kim, không hiện số
= Nhiệt độ lên bao nhiêu, kim chạy theo bấy nhiêu. Đồng hồ số thì nhảy từng con số.
~ Gr. analogos: ana according to + logos ratio, speech
% o-gauge@60,60,66 1f321@146,60,54

# graph | 10 | graph, gram | viết, vẽ | graph, gram | graphein | Một cây bút đang vẽ một đường.
! Tiếng Hy Lạp *graphein* là viết, vẽ. *Gramma* là thứ được viết ra. Vì vậy *-graph* và *-gram* là anh em.
photograph | photo-:ánh sáng + graph | vẽ bằng ánh sáng → chụp ảnh; bức ảnh
= Không cần cọ hay mực: ánh sáng đi vào máy và tự vẽ thành hình.
~ Gr. phos, photos light + graphein to write
% 2600@34,34,40 1f4f7@100,64,52 1f5bc@166,64,46 >52,46,76,58 >126,64,142,64
+ photographer
+ photography
graphic | graph + -ic:thuộc về | thuộc về hình vẽ → đồ họa; sinh động
= Kể mà người nghe thấy như đang nhìn tranh thì gọi là *graphic*.
~ L. graphicus, Gr. graphikos, from graphein to write
% 1f3a8@60,60,54 1f5a5@144,60,58
+ graphics
diagram | dia-:xuyên qua, ngang qua + gram | hình vẽ bằng các đường kẻ ngang dọc → sơ đồ
= Máy có hai mươi bộ phận, viết ra thì dài. Kẻ vài đường và ô là hiểu.
~ Gr. diagramma: dia through + graphein to draw, write
% [20,18,56,30 [124,18,56,30 [72,76,56,30 -76,33,124,33,3,#5a7fb8 -48,48,84,76,3,#5a7fb8 -152,48,116,76,3,#5a7fb8
program | pro-:trước + gram | thứ viết ra trước → chương trình
= Tờ chương trình ghi trước tiết mục nào diễn lúc nào. Chương trình máy tính cũng là các bước viết sẵn, máy cứ thế làm theo.
~ Gr. programma: pro before + graphein to write; a public notice
% 1f4dd@50,60,56 1f5a5@146,60,60 >84,60,110,60
+ programmer
+ programming
histogram | histo-:cột dựng đứng + gram | hình vẽ các cột đứng → biểu đồ tần suất
= *Histos* là vật dựng đứng. Biểu đồ này là một hàng cột đứng cạnh nhau, cột càng cao thì càng nhiều chi tiết rơi vào khoảng đó.
~ parts: Gr. histos anything set upright + gramma a drawing, thing written
% t-hist@100,60,96

# spond | 10 | spond, spons | hứa | spond, spons | spondere | Hai người bắt tay, đưa ra lời hứa.
! Latin *spondere* là hứa chắc một điều.
respond | re-:đáp lại + spond | hứa lại → đáp lại
= Người ta hứa với bạn một câu, bạn hứa lại một câu. Lời đi thì có lời về.
~ L. respondere: re back + spondere to promise
% 1f4ac@44,42,44 1f4ac@156,70,44 >74,36,128,36 >128,84,74,84
+ response
responsible | re-:đáp lại + spons + -ible:có thể | người phải trả lời → chịu trách nhiệm
= Có lỗi thì hỏi ai? Người phải đứng ra trả lời chính là người chịu trách nhiệm.
~ L. respondere: to answer, promise in return
% 1f468-200d-1f4bc@66,66,58 2753@154,40,34 >178,74,104,74
+ responsibility
+ responsive | hay đáp lại, nên “phản hồi nhanh”
sponsor | spons + -or:người | người hứa sẽ lo → nhà tài trợ
= Đội bóng thiếu tiền áo. Một công ty đứng ra hứa: để tôi trả.
~ L. sponsor, from spondere to engage oneself, promise
% 1f91d@58,60,50 1f4b0@112,60,36 1f455@162,60,44
+ sponsorship

# gen | 10 | gen, gin | sinh ra; loại | gen, gin | gignere, genus | Một mầm cây mọc lên từ hạt.
! Latin *gignere* là sinh ra. Những thứ cùng được sinh ra từ một gốc thì cùng một loại: *genus*.
generate | gen + -erate:làm cho | làm cho sinh ra → tạo ra
= Máy phát điện quay và điện sinh ra.
~ L. generare: to beget, produce; from genus birth, kind
% 2699@56,60,60 26a1@146,58,58 >92,60,118,60
+ generation | những người sinh ra cùng một thời
gene | gen(e) | thứ sinh ra con người mình → gen
= Bạn có mũi giống bố. Thứ truyền điều đó xuống là *gene*.
~ parts: Gr. genea birth, race; from the same root as L. gignere to beget
% 1f9ec@100,60,80
+ genetic
genre | gen + -re | loại → thể loại
= Phim hài một kệ, phim kinh dị một kệ.
~ F. genre: kind, from L. genus kind
% 1f602@44,60,44 1f47b@100,60,44 1f496@156,60,44
gender | gen + -der | loại lúc sinh ra → giới tính
= Trai hay gái là “loại” của một người khi sinh ra.
~ OF. gendre, from L. genus: birth, kind
% 1f467@62,60,52 1f466@138,60,52
genius | gen + -ius | tài có sẵn từ lúc sinh ra → thiên tài
= Người La Mã tin mỗi người sinh ra đều có một vị thần đi kèm, gọi là *genius*. Người tài lạ thường là do vị thần đó.
~ L. genius: the spirit born with a person; from gignere to beget
% 1f476@52,68,50 2728@52,28,26 1f9e0@146,54,54 >82,60,112,60
engine | en-:bên trong + gin(e) | tài sinh ra ở bên trong → máy, động cơ
= *Ingenium* ban đầu là tài năng bẩm sinh, rồi là thứ do tài năng nghĩ ra: cỗ máy.
~ L. ingenium: natural capacity, invention; in + the root of gignere
% o-engine@100,60,90
+ engineer | người nghĩ ra và làm máy
+ engineering
general | gen + -eral:thuộc về | thuộc về cả loại → chung
= Nói về cả loài mèo, không phải con mèo nhà bạn.
~ L. generalis: of a whole kind, from genus kind
% 1f408@36,52,36 1f408@84,52,36 1f408@36,90,36 1f408@84,90,36 -110,30,110,104,3,#5a7fb8 "tất_cả@154,74,18
+ generally
generous | gen + -erous:có tính | sinh ra trong nhà quý tộc → hào phóng
= Người quý tộc được trông đợi phải rộng tay. Từ “dòng dõi cao” thành “rộng rãi”.
~ L. generosus: of noble birth, from genus birth
% 1f451@44,40,36 1f9d1@44,82,44 1f381@110,66,36 1f381@154,66,36 >70,84,92,84
genuine | gen + -uine:có tính | đúng dòng sinh ra → thật, chính hiệu
= Hàng thật là hàng “sinh ra” đúng từ nhà máy đó, không phải hàng nhái.
~ L. genuinus: native, from gignere to beget
% 1f48e@74,62,58 2705@138,54,44
+ genuinely

# nat | 10 | nat | sinh ra | nat | nasci, natus | Một em bé mới chào đời.
! Latin *nasci* là được sinh ra. *Nat* cùng họ với *gen*, chỉ mất chữ g ở đầu.
nation | nat + -ion:sự | những người sinh ra từ một nguồn → quốc gia, dân tộc
= Cùng sinh ra trên một mảnh đất, cùng tổ tiên thì thành một dân tộc.
~ L. natio: a being born, race; from nasci to be born
% _ 1f30f@66,52,60 1f468-200d-1f469-200d-1f467@150,72,48
+ national
+ international | inter- là “giữa”: giữa các nước
native | nat + -ive:có tính | sinh ra ở đó → bản địa, bản xứ
= Người học tiếng Anh từ lúc sinh ra là *native speaker*.
~ L. nativus, from nasci to be born
% _ 1f476@66,68,48 1f3e1@142,60,60
nature | nat + -ure:cái | cái có từ lúc sinh ra → tự nhiên, thiên nhiên
= Núi, sông, cây tự sinh ra, không ai làm. Tính trời sinh của một người cũng là *nature*.
~ L. natura, from nasci to be born
% _ 1f3de@100,56,90
+ naturally

# popul | 10 | popul, publ | người dân | popul, publ | populus | Một đám đông người dân.
! Latin *populus* là người dân. *People* cũng từ đây. *Publicus* là “của người dân”.
popular | popul + -ar:thuộc về | được người dân thích → phổ biến, được ưa chuộng
@ /ˈpɑːpjələr/ | phổ biến, được nhiều người thích | In America, soccer is one of the most popular sports for girls. | Ở Mỹ, bóng đá là một trong những môn được các bé gái chơi nhiều nhất. | 0
= Một người thích thì chưa phải. Cả đám đông đều thích thì mới là *popular*.
~ L. popularis, from populus people
% 1f465@44,74,40 1f465@156,74,40 2b50@100,48,52 1f44d@100,94,28
+ popularity
population | popul + -ation:số | số người dân → dân số
= Đếm hết người trong một thành phố.
~ L. populatio, from populus people
% 1f465@34,46,40 1f465@84,46,40 1f465@34,88,40 1f465@84,88,40 "9.000.000@154,72,17
public | publ + -ic:thuộc về | thuộc về người dân → công cộng
= Công viên là của mọi người. Ai vào cũng được.
~ L. publicus, from populus people
% _ 1f333@40,60,52 1fa91@100,82,34 1f46b@158,72,48
+ publicity | làm cho người dân biết tới
publish | publ + -ish:làm cho | đưa ra cho người dân → xuất bản
= Bản thảo nằm trong ngăn kéo thì chỉ bạn biết. In ra, bán ra thì ai cũng đọc được.
~ F. publier, L. publicare: to make public
% 1f4d6@44,60,46 1f465@156,38,34 1f465@156,84,34 >72,56,130,42 >72,68,130,82
+ publication
+ publishing

# cresc | 10 | cre, cresc | lớn lên; tạo ra | cre, creas, crem, cret | crescere, creare | Một cái cây lớn dần.
! Latin *crescere* là lớn lên, *creare* là làm cho sinh ra. Hai từ cùng một nhà. Trăng lưỡi liềm là *crescent*: trăng đang lớn.
increase | in-:thêm vào + creas(e) | lớn thêm → tăng lên
= Cây hôm qua một mét, hôm nay một mét hai.
~ L. increscere: in + crescere to grow
% |30,84,26,20,#8fb1c9 |70,64,26,40,#7a9fc0 |110,40,26,64,#5a7fb8 >150,96,150,24
+ increasingly
decrease | de-:xuống + creas(e) | lớn ngược xuống → giảm
= Ngược với *increase*: mỗi lần một ít đi.
~ L. decrescere: de down + crescere to grow
% |30,40,26,64,#5a7fb8 |70,64,26,40,#7a9fc0 |110,84,26,20,#8fb1c9 >150,24,150,96
increment | in-:thêm vào + crem(ent) | mỗi lần lớn thêm một chút → bước tăng
= Kim panme nhảy từng 0,01 mm. Mỗi bước nhỏ đó là một *increment*.
~ L. incrementum: growth, from increscere
% t-step@100,60,90
concrete | con-:cùng nhau + cret(e) | lớn lên dính vào nhau → bê tông; cụ thể
= Cát, đá, xi măng trộn lại rồi đông thành một khối. Thứ đã đông cứng, sờ được thì cũng là “cụ thể”.
~ L. concrescere: con together + crescere to grow
% 1f3d7@52,58,58 1f9f1@142,64,56
create | cre + -ate:làm cho | làm cho sinh ra → tạo ra
@ /kriˈeɪt/ | tạo ra | Very strict timetables can create pressure, and pressure can be dangerous. | Lịch chạy khắt khe có thể tạo áp lực, và áp lực có thể nguy hiểm. | 0
= Trước đó chưa có gì. Bạn vẽ, và có một bức tranh.
~ L. creare: to create, akin to crescere to grow
% [24,30,60,60 1f58c@100,60,34 1f5bc@158,60,54
+ creation
+ creative
+ creativity
+ creature | thứ được tạo ra: con vật, sinh vật

# ple | 10 | ple, pli | đầy, làm đầy | ple, pli, plen, plu, ply | plere, plenus | Một cốc nước được rót đầy.
! Latin *plere* là làm đầy, *plenus* là đầy. *Full* và *fill* của tiếng Anh cũng cùng nguồn xa với nó.
complete | com-:hẳn + ple + -te | làm đầy hẳn → hoàn thành; đầy đủ
@ /kəmˈpliːt/ | hoàn thành; đầy đủ | If one dimension is forgotten, the report is not complete. | Nếu quên một kích thước, báo cáo chưa hoàn chỉnh. | 0
= Bộ ghép hình còn thiếu một miếng. Đặt miếng cuối vào thì đầy đủ.
~ L. complere: com + plere to fill
% 1f9e9@72,60,52 1f9e9@128,60,52<166,20 2705@172,92,28
+ completely
+ completion
supply | sup-:từ dưới lên + ply | làm đầy từ dưới lên → nguồn cung, cung cấp
= Kệ hàng vơi đi, nhân viên chất thêm cho đầy.
~ L. supplere: sub under + plere to fill
% |40,24,110,8,#8a5a2b |40,64,110,8,#8a5a2b |40,104,110,8,#8a5a2b 1f4e6@64,86,30 1f4e6@98,86,30<98,116 1f96b@64,48,24 1f96b@94,48,24 >172,104,172,34
implement | im-:vào + ple + -ment:việc | làm đầy điều đã hứa → thực hiện
= Kế hoạch trên giấy còn rỗng. Làm thật thì nó mới “đầy”.
~ L. implere: in in + plere to fill up, complete
% 1f4cb@50,60,52 1f477@148,60,54 >82,60,116,60
accomplish | ac-:tới + com-:hẳn + pli + -sh | làm cho đầy hẳn → hoàn thành
= Leo tới đỉnh, cắm cờ: việc đã trọn vẹn.
~ OF. acomplir: L. ad to + complere to fill up, complete
% 26f0@100,72,84 1f6a9@100,24,32<100,70
+ accomplishment
plenty | plen + -ty:sự | sự đầy → nhiều, dư dả
= Bàn ăn đầy món, ăn không hết.
~ L. plenitas, from plenus full
% 1f35a@36,60,36 1f35c@78,60,36 1f355@120,60,36 1f957@162,60,36 |10,84,180,8,#a8623c
plus | plu + -s | đầy hơn → cộng thêm
= Đổ thêm nước thì cốc đầy hơn.
~ L. plus more, akin to plenus full
% 1f95b@56,62,50 2795@104,60,30 1f4a7@148,58,42

# part | 10 | part | phần | part, port | pars, partis | Một chiếc bánh được cắt thành phần.
! Latin *pars* là một phần. Cùng họ có *portio*, cũng là phần, nên *portion* thuộc nhóm này chứ không thuộc *port* (mang).
part | part | phần → phần; chi tiết máy
@ /pɑːrt/ | phần, bộ phận; chi tiết | The women could only take part in one sport, figure skating. | Phụ nữ chỉ được dự một môn, trượt băng nghệ thuật. | 0
= Tháo máy ra thì được nhiều phần. Ở xưởng, mỗi chi tiết là một *part*.
~ L. pars, partis: a part
% 1f9e9@100,60,60
+ partly
+ part-time | làm một phần thời gian
+ partnership | mỗi người góp một phần
particular | part + -icular:nhỏ | một phần nhỏ riêng → cụ thể, riêng
= Không phải cả cái bánh, chỉ đúng miếng này.
~ L. particularis, from particula: a small part
% 1f370@138,60,52 1f449@66,62,46
+ particularly
depart | de-:rời ra + part | tách mình ra → khởi hành, rời đi
= Tàu tách khỏi ga. Bạn tách khỏi người tiễn.
~ F. départir: L. de from + partire to divide, part
% _ 1f689@158,64,54 1f682@60,78,46<116,78 >92,40,26,40
+ department | một phần tách ra của công ty: phòng, ban
+ departure
portion | port + -ion:cái | phần chia cho một người → khẩu phần
= Nồi cơm chia ra bốn bát. Mỗi bát là một *portion*.
~ L. portio, akin to pars a part
% 1f372@44,58,54 1f35a@112,40,30 1f35a@152,40,30 1f35a@112,82,30 1f35a@152,82,30
proportion | pro-:theo + port + -ion:cái | theo phần của nó → tỷ lệ
= Hai phần nước, một phần gạo. Nấu nhiều hay ít cũng giữ đúng như thế.
~ L. proportio: pro for + portio part, share
% 1f4a7@40,60,34 1f4a7@80,60,34 "∶@112,72,34 1f33e@150,60,36

# prim | 10 | prim, prin | đầu tiên | prim, prin, prior | primus | Người về nhất đứng trên bục.
! Latin *primus* là đầu tiên. *Prior* là “trước hơn”, cùng họ. Người đứng đầu thì quan trọng nhất.
prime | prim(e) | đầu tiên → chính, hàng đầu
= *Prime minister* là bộ trưởng đứng đầu, tức thủ tướng.
~ L. primus: first
% 1f947@100,60,72
+ primary
+ primarily
prince | prin + -ce:người nắm | người nắm vị trí đầu → hoàng tử
= Latin *princeps* là người đứng đầu. Sau này dùng cho con trai của vua.
~ L. princeps: the first, chief; primus first + capere to take
% 1f934@100,60,76
+ princess
principal | prin + -cipal | thuộc về người đứng đầu → chính, chủ yếu
= Hiệu trưởng ở Mỹ cũng là *principal*: người đứng đầu trường. Mẹo phân biệt với *principle*: *principal* có *pal* (bạn), chỉ người.
~ L. principalis, from princeps: first, chief
% 1f3eb@60,60,62 1f468-200d-1f4bc@144,62,56
principle | prin + -ciple | điều đặt ra đầu tiên → nguyên tắc
= Trước khi làm, đặt ra một điều gốc: đo trước, sửa sau. Mọi việc khác dựa vào đó.
~ L. principium: beginning, foundation; from princeps
% |50,84,100,16,#5a7fb8 1f3e0@100,54,58 >20,92,46,92
prior | prior | trước hơn → trước, có trước
= Xếp hàng: ai đứng trước bạn thì người đó *prior to you*.
~ L. prior: former, previous; comparative of primus first
% _ 1f9cd@50,74,44 1f9cd@92,74,44 1f9cd@134,74,44 >70,30,28,30
+ priority | việc được làm trước
+ prioritize

# fin | 10 | fin | cuối, giới hạn | fin | finis | Một lá cờ đích ở cuối đường.
! Latin *finis* là điểm cuối, đường biên. Phim cũ của Pháp kết thúc bằng chữ *Fin*.
final | fin + -al:thuộc về | ở điểm cuối → cuối cùng; trận chung kết
= Sau mọi vòng đấu chỉ còn một trận, đó là trận cuối.
~ L. finalis, from finis: boundary, limit, end
% 1f3c6@100,56,72
+ finally
finish | fin + -ish:làm cho | làm cho tới điểm cuối → xong; đích
= Chạy qua vạch cuối là xong.
~ L. finire: to limit, end; from finis end
% _ 1f3c1@158,56,56 1f3c3@92,72,48<30,72
define | de-:hẳn + fin(e) | vạch rõ đường biên → định nghĩa, xác định
= Vẽ một vòng rào quanh từ đó: trong vòng là nó, ngoài vòng không phải nó.
~ L. definire: de + finire to limit, end
% [36,22,128,76 1f34e@100,60,42 1f34c@20,96,24 1f347@184,96,24
+ definition
definite | de-:hẳn + fin + -ite | đã vạch rõ biên → rõ ràng, chắc chắn
= “Chắc tầm tuần sau” thì mơ hồ. “Thứ Ba, 9 giờ” thì *definite*.
~ L. definitus, from definire: to limit, define
% 1f4c5@66,60,56 1f558@142,60,48
+ definitely
finance | fin + -ance:việc | kết thúc món nợ → tài chính
= Trả xong tiền thì món nợ kết thúc. Từ “trả cho xong”, nó thành chuyện tiền bạc nói chung.
~ F. finance, LL. financia payment of money; from L. finis end
% 1f4b0@60,60,52 1f4c4@120,58,46 2705@160,36,30
+ financial

# hab | 10 | hab, hib | có, giữ | hab, hib, ab | habere | Hai bàn tay giữ chặt một chiếc hộp.
! Latin *habere* là có, giữ. *Able* là *habilis*, “dễ cầm, cầm nổi”, rụng mất chữ h.
habit | hab + -it | điều mình giữ mãi → thói quen
= Sáng nào cũng cà phê. Bạn giữ việc đó, rồi nó giữ bạn.
~ L. habitus: state, dress; from habere to have
% 2615@66,60,48 1f501@138,58,46
able | ab + -le:có thể | cầm nổi → có thể, có khả năng
= Cái tạ này bạn nhấc nổi thì bạn *able*.
~ L. habilis: easily held, apt; from habere to have, hold
% _ 1f3cb@100,64,66
+ ability
+ unable | un- là “không”
+ enable | en- là “làm cho”
+ disabled | dis- là “không”
+ disability
exhibit | ex-:ra + hib + -it | giữ và chìa ra cho xem → trưng bày
= Bảo tàng không cất tranh trong kho mà đưa ra cho mọi người nhìn.
~ L. exhibere: ex out + habere to have, hold; to hold forth
% 1f3db@44,58,54 1f5bc@120,56,46 1f440@170,58,34
+ exhibition
prohibit | pro-:ở phía trước + hib + -it | giữ người ta lại từ phía trước → cấm
= Bảo vệ đứng trước cửa và giữ bạn lại: không được vào.
~ L. prohibere: pro before + habere to have, hold
% 1f6b6@36,72,46 1f6ab@100,56,48 1f6aa@160,62,56
inhabitant | in-:trong + hab + -itant:người | người giữ chỗ ở trong đó → cư dân
= *Habitare* là “giữ mãi một chỗ”, tức là ở.
~ L. inhabitare: in in + habitare to dwell, from habere
% _ 1f3d8@112,58,80 1f9d1@34,78,42
habitat | hab + -itat:nó ở | nơi nó ở → môi trường sống
= Gấu trắng ở trên băng, lạc đà ở sa mạc.
~ L. habitat: it dwells; from habitare, habere
% ~0,86,200 1f9ca@116,76,44 1f43b-200d-2744@100,48,52

# sid | 11 | sid, sess | ngồi | sid, sess | sedere | Một người ngồi xuống ghế. | _ 1fa91@110,74,60 1f9d1@110,46,40<50,46
! Latin *sedere* là ngồi, cùng họ với *sit* và *seat* trong tiếng Anh. Ngồi một chỗ thì có họp, có canh giữ, có ở lại.
session | sess + -ion:lần, buổi | một buổi ngồi lại → phiên, buổi
= Mọi người ngồi xuống thì buổi học bắt đầu, đứng dậy thì hết buổi. Mỗi lần ngồi như thế là một *session*.
~ L. sessio, from sedere to sit
% _ 1fa91@50,82,40 1fa91@100,82,40 1fa91@150,82,40 1f9d1@50,54,30 1f469@100,54,30 1f468@150,54,30 23f0@100,22,28
assess | as-:cạnh + sess | ngồi bên cạnh (quan tòa) để định mức → đánh giá
= Ngày xưa có người ngồi cạnh quan tòa để tính xem mỗi nhà phải đóng bao nhiêu thuế. Ngày nay ai ngồi xem kỹ rồi cho ý kiến cũng là *assess*.
~ L. assidere: ad to, by + sedere to sit; LL. assessare to value for taxation
% 1f9d1@44,60,46 1f3e0@112,64,50 1f4b0@166,64,40 >62,28,100,36
+ assessment
possess | pos-:làm chủ + sess | ngồi trên thứ thuộc về mình → sở hữu
= Ngồi hẳn lên cái rương thì không ai lấy được. Của bạn đấy.
~ L. possidere: a prefix akin to that in position + sedere to sit
% _ |66,72,68,32,#a8623c |66,72,68,7,#d9a11e 1f451@100,24,24 1f9d1@100,50,40
+ possession
president | pre-:trước + sid + -ent:người | người ngồi trước mọi người → chủ tịch; tổng thống
= Trong phòng họp, người điều khiển ngồi ở đầu, quay mặt về phía mọi người.
~ L. praesidens, from praesidere: prae before + sedere to sit
% |60,66,80,8,#a8623c 1f468-200d-1f4bc@100,44,44 1f464@40,98,30 1f464@80,98,30 1f464@120,98,30 1f464@160,98,30
resident | re-:lại + sid + -ent:người | người ngồi lại đó → cư dân
= Khách thì đến rồi đi. Người ngồi lại, ở luôn, là cư dân.
~ L. residens, from residere: re back + sedere to sit
% _ 1f3e0@72,64,72 1f9d1@124,82,40 1f9f3@176,86,30 >146,62,184,62

# pass | 11 | pass | bước qua | pass, past | passus | Một người bước qua cổng. | _ o-gate@120,66,72 1f6b6@110,80,44<30,80
! Latin *passus* là một bước chân. Tiếng Pháp làm ra động từ *passer*: bước qua, đi qua.
? Có liên quan tới passion không? | Không. *Passion* và *patient* đến từ một từ Latin khác, nghĩa là “chịu đựng”.
pass | pass | bước qua → đi qua; thi đỗ
= Kỳ thi như một cánh cổng. Đủ điểm thì bạn bước qua được.
~ F. passer, LL. passare, from L. passus step
% _ o-gate@110,68,66 1f6b6@168,80,40<40,80 2705@110,22,28
+ past | dạng cũ của *passed*: đã đi qua rồi
passage | pass + -age:nơi, việc | chỗ để bước qua → lối đi; đoạn văn
= Hành lang là chỗ đi qua giữa hai phòng. Một đoạn văn là một quãng mà mắt bạn đi qua.
~ F. passage, from passer to pass
% |0,0,60,120,#c9c5e2 |140,0,60,120,#c9c5e2 |60,84,80,36,#dcb28a 1f6b6@100,70,46 >100,30,100,6
passenger | passen + -ger:người | người đi qua bằng xe, tàu → hành khách
= Hành khách chỉ ngồi để đi qua quãng đường. Người lái thì không phải hành khách. Ngày xưa viết là *passager*, chữ n thêm vào sau.
~ OE. and F. passager, from passage
% _ 1f68c@110,66,76 1f9f3@34,88,28 1f9d1@34,58,34

# it | 11 | it | đi | it | ire, itum | Mũi tên đi ra khỏi cửa. | o-exit@70,60,70 >100,60,176,60
! Latin *ire* là đi. Gốc này rất ngắn, chỉ còn hai chữ *it*, nên chỉ nhận ra khi có tiền tố đi kèm.
exit | ex-:ra ngoài + it | đi ra → lối ra
= Biển này treo trên cửa của mọi rạp phim và nhà máy.
~ L. exit: he goes out, from exire: ex out + ire to go
% o-exit@76,58,72 1f6b6@150,70,46<96,70 >168,40,192,40
initial | in-:vào + it + -ial | lúc mới bước vào → ban đầu
= Bước vào cửa là bắt đầu. *Initial results* là kết quả của những ngày đầu.
~ L. initialis, from initium: in into + ire to go
% 1f6aa@120,58,76 1f6b6@56,72,46<16,72 >70,30,104,30 "1@170,60,34,#2f8a63
+ initially
+ initiative | tự mình bước vào việc trước, không chờ ai bảo
ambition | amb-:vòng quanh + it + -ion:việc | đi vòng quanh xin phiếu → tham vọng
= Ở La Mã, người muốn làm quan đi quanh thành phố để xin từng lá phiếu. Đi vì rất muốn được chức.
~ L. ambitio: a going around to ask for votes; ambi around + ire to go
% 1f3db@100,60,50 1f6b6@36,70,38 1f5f3@164,70,36 >50,24,150,24 >150,106,50,106
+ ambitious
transition | trans-:sang bên kia + it + -ion:việc | việc đi sang bên kia → sự chuyển tiếp
= Từ đi học sang đi làm: bạn đang đi trên cây cầu giữa hai bên.
~ L. transitio, from transire: trans across + ire to go
% 1f309@100,66,84 1f392@24,44,32 1f4bc@178,44,32 >50,24,150,24

# sume | 11 | sum | lấy | sum, sumpt | sumere | Một bàn tay lấy quả táo trên kệ. | |30,84,140,8,#8a5a2b 1f34e@120,62,38 1f34e@160,64,30 1f932@60,40,44<20,100
! Latin *sumere* là lấy về mình. Danh từ có thêm chữ p: *assume* → *assumption*.
assume | as-:về phía + sum + -e | lấy làm của mình → cho là đúng, mặc định
= Chưa kiểm tra mà đã nhặt một ý lên và tin luôn. Đó là *assume*.
~ L. assumere: ad to + sumere to take
% 1f4ad@128,42,74 2753@128,38,30 1f9d1@56,76,52
+ assumption
consume | con-:hết + sum + -e | lấy hết → tiêu thụ, ăn uống
= Đĩa đầy, ăn hết. Bình đầy xăng, xe chạy hết.
~ L. consumere: to take wholly; con + sumere to take
% 1f35c@54,66,56 1f37d@150,66,56 >86,66,118,66
+ consumer
+ consumption
+ consumable | dùng là hết: găng tay, giấy, dầu
resume | re-:lại + sum + -e | lấy lại, gom lại → bản tóm tắt nghề nghiệp
= Bạn gom lại cả quãng đời đi làm vào một trang giấy. Tiếng Pháp viết *résumé*, nghĩa là “đã tóm lại”.
~ F. résumé, from L. resumere: re back + sumere to take
% 1f3eb@28,30,30 1f3ed@28,66,30 1f3e2@28,100,30 1f4c4@146,60,70 >48,60,102,60

# manu | 11 | manu, man | bàn tay | manu, man, main | manus | Một bàn tay mở ra. | 270b@100,60,80
! Latin *manus* là bàn tay. Ở phần tiền tố bạn đã gặp nó trong *manufacture* và *maintain*.
manual | manu + -al:thuộc về | thuộc về bàn tay → làm bằng tay; sổ hướng dẫn
= Cuốn sổ nhỏ vừa tay, thợ cầm theo để xem cách làm.
~ L. manualis, from manus hand
% 270b@56,64,60 1f4d8@142,60,58
manage | man + -age | cầm cương ngựa bằng tay → điều khiển, quản lý; xoay xở được
= Ngựa thì khỏe hơn người, nhưng nắm được dây cương thì ngựa đi theo ý mình. Việc khó mà nắm được cũng thế.
~ It. maneggiare to manage (horses), from L. manus hand
% _ 1f40e@110,68,70 1f590@34,54,40 -48,54,86,56,3,#8a5a2b
+ manager
+ management
manner | mann + -er | cách dùng tay → cách thức; (manners) phép lịch sự
= Người thì vẫy tay, người thì bắt tay. Mỗi cách làm là một *manner*.
~ OF. maniere, from L. manuarius: belonging to the hand, manus
% 1f44b@60,60,54 1f91d@142,60,60

# fend | 11 | fend | đánh | fend, fens | fendere | Tấm khiên chặn cú đánh. | 2694@50,60,50 1f6e1@136,60,66<190,60
! Latin *fendere* chỉ dùng kèm tiền tố, nghĩa là đánh, đâm vào. *De-* đẩy cú đánh ra xa, *of-* là lao vào người ta.
defend | de-:ra xa + fend | đánh bật ra xa → bảo vệ, phòng thủ
= Cú đấm lao tới, bạn gạt nó ra.
~ L. defendere: de from, away + fendere to strike
% 1f94a@36,56,46 1f6e1@116,60,62 1f9d1@168,66,46 >92,30,60,18
+ defender
+ defense | nước Anh viết *defence*
offend | of-:vào + fend | đâm vào người khác → xúc phạm
= Một câu nói cũng có thể đâm trúng người nghe.
~ L. offendere: ob against + fendere to thrust
% 1f5e3@44,60,52 1f622@160,62,52 >76,56,130,56
+ offense | nước Anh viết *offence*
+ offensive
+ offender | người vi phạm

# cord | 11 | cord, cour | trái tim | cord, cour | cor, cordis | Một trái tim đang đập. | 2764@100,60,78
! Latin *cor*, *cordis* là trái tim. Người xưa tin rằng trí nhớ và lòng dũng cảm đều nằm trong tim. Qua tiếng Pháp, *cor* thành *cour*.
record | re-:lại + cord | đưa lại vào tim → ghi lại
= Tiếng Anh nói *learn by heart* là học thuộc. Ghi lại một điều là cất nó để sau này “tim” vẫn còn nhớ.
~ L. recordari to remember: re again + cor, cordis heart, mind
% 2764@44,60,46 1f4dd@110,60,48 1f399@164,60,44
+ recording
courage | cour + -age | sức của trái tim → lòng can đảm
= Tim đập mạnh nhưng vẫn bước lên.
~ OF. corage, from L. cor heart
% _ 1f981@116,62,68 2764@46,56,44
encourage | en-:đưa vào + cour + -age | đưa thêm can đảm vào → khuyến khích
= Bạn vỗ vai: “Làm được mà!” Người kia có thêm gan.
~ F. encourager: en in + courage
% 1f44f@40,64,46 1f9d7@150,60,60 2764@94,40,30<56,60 >70,84,112,84
discourage | dis-:lấy đi + cour + -age | lấy mất can đảm → làm nản lòng
= Nghe “việc này không ai làm nổi đâu”, bạn mất hết khí thế.
~ OF. descoragier: des- (L. dis-) + corage courage
% 1f44e@44,60,46 1f61e@144,62,56 1f494@94,36,30<144,60

# pati | 11 | pati, pass | chịu đựng | pati, pass | pati, passus | Một người ngồi chờ rất lâu. | _ 1fa91@110,80,44 1f9d1@110,52,38 23f3@168,60,42
! Latin *pati* là chịu, chịu đau. Người chịu được lâu là người kiên nhẫn, người đang chịu đau là bệnh nhân.
? Vì sao “bệnh nhân” và “kiên nhẫn” cùng là patient? | Cả hai đều là “người đang chịu”. Bệnh nhân chịu đau. Người kiên nhẫn chịu chờ.
patient | pati + -ent:người, có tính | người chịu đựng → bệnh nhân; kiên nhẫn
= Nằm trên giường bệnh thì phải chịu đau và chịu chờ. Một từ nói cả hai.
~ L. patiens, from pati to suffer
% 1f6cf@78,72,70 1f915@70,46,36 23f3@164,60,44
+ patience
impatient | im-:không + pati + -ent:có tính | không chịu chờ được → nôn nóng
= Đèn còn đỏ mà đã bấm còi.
~ L. impatiens: in not + patiens patient
% 1f6a6@40,58,52 1f697@112,82,48 1f624@166,46,44
passion | pass + -ion:sự | nỗi đau rất mạnh trong lòng → niềm đam mê
= Ban đầu là nỗi đau lớn, sau chỉ mọi tình cảm mạnh. Ai mê đàn thì đau tay vẫn chịu, vẫn tập.
~ L. passio, from pati, passus to suffer
% 1f3b8@62,60,60 1f525@142,58,60
+ passionate

# path | 12 | path | cảm xúc, nỗi đau | path | pathos | Hai người cùng buồn. | 1f622@64,60,54 1f622@136,60,54
! Tiếng Hy Lạp *pathos* là cảm xúc, nỗi đau. Nghĩa gần giống gốc Latin *pati* nhưng là một từ khác.
? Path là “con đường” mà? | *Path* đứng một mình là con đường, từ gốc tiếng Anh cổ. *Path* trong *sympathy* là từ Hy Lạp, đọc cũng khác.
sympathy | sym-:cùng + path + -y | cùng chung nỗi đau → sự cảm thông
= Bạn của bạn khóc. Bạn cũng thấy buồn theo.
~ Gr. sympatheia: syn together + pathos feeling, suffering
% 1f622@60,62,50 1f614@140,62,50 2764@100,30,28
+ sympathetic

# gest | 11 | gest | mang | gest, gist | gerere, gestum | Một người mang chồng sách tới. | _ 1f6b6@110,72,54<30,72 1f4da@140,58,30<60,58
! Latin *gerere* là mang, đưa ra. Dạng quá khứ *gestum* cho ta *gest*; trong *register* nó đổi thành *gist*.
suggest | sug-:từ dưới lên + gest | mang từ dưới lên, đặt ra → đề xuất, gợi ý
= Bạn lấy một ý ra, đặt lên bàn cho mọi người xem. Lấy hay không là tùy họ.
~ L. suggerere: sub under + gerere to carry, bring
% |40,76,120,8,#a8623c 1f4a1@100,48,46<100,106 1f9d1@30,52,36 1f469@172,52,36
+ suggestion
gesture | gest + -ure:sự | cách mang thân mình → cử chỉ
= Không nói gì, chỉ giơ ngón cái lên.
~ LL. gestura: mode of action, from L. gerere to bear, behave
% 1f44d@52,62,48 1f44b@104,62,48 1f64f@156,62,48
register | re-:về + gist + -er | mang tên về ghi vào sổ → đăng ký; sổ đăng ký
= Tên bạn được mang vào cuốn sổ ở quầy. Có tên trong sổ là đã đăng ký.
~ LL. registrum, from L. regerere: re back + gerere to carry
% 1f4d6@130,68,66 "Lan@40,54,22 >66,48,102,56 1f58a@172,40,30
+ registration

# volv | 11 | volv | cuộn, lăn | volv, volu | volvere | Một bánh xe lăn trên đường. | _ 1f6de@140,76,54<40,76 >34,76,96,76
! Latin *volvere* là cuộn, lăn. Danh từ đổi v thành u: *evolve* → *evolution*.
involve | in-:vào trong + volv + -e | cuộn vào trong → kéo vào, có sự tham gia của
= Bạn chỉ định đứng xem, nhưng bị cuốn vào việc luôn.
~ L. involvere: in in + volvere to roll, wrap
% 1f300@120,60,76 1f9d1@120,60,32<30,60 >50,30,84,40
+ involved
evolve | e-:ra + volv + -e | cuộn mở dần ra → tiến hóa, phát triển dần
= Cuộn giấy mở ra từng chút, mỗi lúc thấy thêm một đoạn mới.
~ L. evolvere: e out + volvere to roll
% 1f95a@30,72,30 1f423@76,70,34 1f425@122,68,36 1f414@172,64,44 >40,28,160,28
+ evolution
revolution | re-:lại + volu + -tion:sự | sự lăn một vòng → cuộc cách mạng
= Bánh xe lăn một vòng: chỗ đang ở dưới lên trên. Cách mạng cũng lật ngược mọi thứ.
~ L. revolutio, from revolvere: re back, again + volvere to roll
% 1f3a1@100,60,84 >160,86,164,30
volume | volu + -me | cuộn giấy viết → quyển sách; thể tích; âm lượng
= Sách ngày xưa là một cuộn. Cuộn càng to thì chứa càng nhiều, nên sau này *volume* là độ lớn của thùng nước, rồi độ lớn của tiếng.
~ L. volumen: a roll of writing, from volvere to roll
% 1f4dc@40,60,44 1f4e6@102,60,44 1f50a@164,60,44

# solv | 11 | solv | gỡ, tháo | solv, solu | solvere | Một nút dây được gỡ ra. | 1faa2@64,60,66 270c@150,60,44
! Latin *solvere* là gỡ ra, làm cho rời. Danh từ dùng *solu*: *solve* → *solution*.
solve | solv + -e | gỡ nút → giải, giải quyết
= Bài toán như sợi dây rối. Tìm được đầu dây thì gỡ xong.
~ L. solvere: to loosen
% 1f9f6@50,62,54 1f4a1@150,58,48 >84,62,120,62
+ solution
resolve | re-:hẳn + solv + -e | gỡ ra hết → giải quyết xong; quyết tâm
= Gỡ rối từng điểm cho tới khi rõ hết, rồi mới quyết được phải làm gì.
~ L. resolvere to untie, loosen: re + solvere; the sense “decide” comes from breaking into parts and settling
% 1faa2@46,60,46 >74,60,104,60 2705@136,60,48
+ resolution
absolute | ab-:rời khỏi + solu + -te | đã tháo khỏi mọi ràng buộc → tuyệt đối
= Không “nếu”, không “trừ khi”. Không còn sợi dây nào buộc vào nữa.
~ L. absolutus, from absolvere: ab from + solvere to loosen
% 1f388@120,40,60<120,80 26d3@58,88,40 274c@58,88,24
+ absolutely

# cern | 11 | cern, cert | phân ra, phân định | cern, cert | cernere, certus | Cái sàng tách sỏi khỏi cát. | |50,40,100,10,#8a5a2b 1faa8@80,28,24 1faa8@118,28,24 -70,56,70,96,3,#d9a860 -90,56,90,96,3,#d9a860 -110,56,110,96,3,#d9a860 -130,56,130,96,3,#d9a860
! Latin *cernere* là sàng: tách cái này khỏi cái kia để nhìn cho rõ. Khi đã phân định xong thì gọi là *certus*, chắc chắn.
concern | con-:cùng + cern | cho chung vào một cái sàng → liên quan đến; làm lo lắng
= Việc này trộn lẫn với chuyện của bạn, nên bạn phải để tâm. Để tâm nhiều thì thành lo.
~ L. concernere: to mix together, as in a sieve; con + cernere to sift, distinguish
% 1f61f@100,56,56 1f3e0@36,40,34 1f4b0@164,40,34 1fa7a@36,92,32 1f476@164,92,32
+ concerned
certain | cert + -ain | đã phân định rõ → chắc chắn
= Trước đó có ba khả năng. Sàng xong chỉ còn một.
~ L. certus: determined, fixed; originally from cernere to decide
% 2753@34,60,34 2753@76,60,34 >98,60,124,60 2705@156,60,48
+ certainly
+ certainty
+ uncertainty | *un-*: chưa chắc. Ở phòng đo, đây là “độ không đảm bảo đo”.

# prob | 11 | prob, prov | thử, chứng minh | prob, prov, proo | probare | Một người gõ thử xem có tốt không. | 1f528@66,50,46 1f9f1@120,76,50 2705@170,40,34
! Latin *probare* là thử xem có tốt không. Thử rồi thấy tốt thì công nhận. Qua tiếng Pháp, b thành v: *prove*, *approve*.
probe | prob + -e | cái dùng để thử → đầu dò
= Đầu dò CMM chạm từng điểm để thử xem chi tiết đúng tới đâu.
~ L. probare: to try, examine
% t-probe@100,60,88
probable | prob + -able:có thể | có thể chứng minh được → có khả năng xảy ra
= Mây đen kéo tới. Chưa mưa, nhưng có đủ dấu hiệu để tin là sẽ mưa.
~ L. probabilis, from probare to try, approve, prove
% 2601@70,54,60 2602@148,60,54
+ probability
prove | prov + -e | thử cho mọi người thấy → chứng minh
= Bạn nói keo này chắc. Treo quả tạ lên: nó không rơi. Đã chứng minh.
~ OF. prover, from L. probare to try, prove
% -30,18,170,18,6,#8a5a2b -100,18,100,50,4,#8d89b8 1f3cb@100,74,48 2705@164,66,36
proof | proof | cái đem ra thử → bằng chứng
= Dấu chân trên cát là thứ bạn đưa ra để ai cũng tin.
~ OF. prueve, from L. proba, from probare to prove
% 1f463@66,62,50 1f50d@124,62,56
+ proofread | đọc bản in thử để tìm lỗi
approve | ap-:tới + prov + -e | xem thử rồi công nhận là tốt → phê duyệt
= Khách xem mẫu, thấy đạt, ký tên.
~ L. approbare: ad to + probare to esteem as good
% 1f4c4@72,60,60 1f58a@120,54,36 2705@158,72,44
+ approval

# peri | 11 | peri | thử, trải qua | peri, per | experiri | Một người thử từng bước trên cầu treo. | -10,84,190,84,4,#8a5a2b 1f6b6@90,60,46<30,60 2601@40,24,30 2601@160,30,30
! Latin *experiri* là thử cho biết. Thử nhiều lần thì có kinh nghiệm, và thành chuyên gia.
experience | ex-:ra + peri + -ence:sự | điều biết ra sau khi thử → kinh nghiệm; trải nghiệm
= Đọc sách không biết nước lạnh thế nào. Nhảy xuống thì biết.
~ L. experientia, from experiri: ex out + the root of peritus, experienced
% ~0,74,200 1f3ca@110,78,54 1f976@160,34,34
+ experienced
experiment | ex-:ra + peri + -ment:việc | việc thử cho ra kết quả → thí nghiệm
= Đổ hai chất vào nhau xem chuyện gì xảy ra.
~ L. experimentum, from experiri to try
% 1f9ea@66,60,56 2697@136,60,60
expert | ex-:ra + per + -t | người đã thử nhiều → chuyên gia
= Thử một nghìn lần thì biết rõ hơn người thử một lần.
~ L. expertus, from experiri to try
% 1f9d1-200d-1f52c@80,60,64 1f31f@140,36,36 "×1000@148,86,22
+ expertise

# clar | 11 | clam, clar | kêu to; rõ | claim, clar, clear | clamare, clarus | Một tiếng gọi rất rõ. | 1f4e3@64,60,64 -112,40,150,26,4,#ea6a12 -116,60,160,60,4,#ea6a12 -112,80,150,94,4,#ea6a12
! Latin *clamare* là kêu to, *clarus* là to, rõ, sáng. Hai từ được coi là cùng một nguồn: tiếng kêu to thì ai cũng nghe rõ.
claim | claim | kêu lên là của mình → khẳng định; yêu cầu bồi thường
= “Cái này của tôi!” Kêu lên như vậy là *claim*. Kêu chưa có nghĩa là đúng.
~ OF. clamer, from L. clamare: to cry out, call
% 1f9f3@128,72,52 1f5e3@52,56,56 "của_tôi!@128,30,20,#c4483b
declare | de-:hẳn + clar + -e | làm cho thật rõ → tuyên bố
= Đứng trước mọi người, nói rõ ràng để không ai hiểu nhầm.
~ L. declarare: de + clarare to make clear, from clarus clear
% 1f3a4@60,62,50 1f4dc@140,60,56
+ declaration
clear | clear | rõ, trong → rõ ràng; trong; dọn sạch
= Nước trong thì nhìn thấy đáy. Bàn dọn sạch thì không còn gì che.
~ OF. cler, from L. clarus: clear, bright, loud
% |60,30,80,70,#dff0f7 -60,30,60,100,4,#8d89b8 -140,30,140,100,4,#8d89b8 -60,100,140,100,4,#8d89b8 1f41f@100,72,40
+ clearly
+ clearance | chỗ được để trống giữa hai chi tiết

# not | 12 | not, gn | biết | not, gn, cogn | noscere, notum | Bóng đèn sáng lên trong đầu. | 1f9e0@66,64,56 1f4a1@136,50,54<136,96
! Latin *noscere* là biết, ngày xưa viết *gnoscere*. Chữ gn còn lại trong *recognize*. *Know* của tiếng Anh cùng họ: chữ k câm là dấu vết của chữ g đó.
recognize | re-:lại + co-:hẳn + gn + -ize | biết lại lần nữa → nhận ra
= Mười năm không gặp. Nhìn nụ cười, bạn biết ngay là ai.
~ L. recognoscere: re again + cognoscere to know
% 1f9d1@44,64,48 1f469@156,64,48 1f4a1@100,26,30 >70,66,128,66
+ recognition
notice | not + -ice:điều | điều được biết → để ý thấy
= Áo có một vết bẩn nhỏ. Trước không biết, giờ mắt bạn thấy.
~ L. notitia: a being known, from noscere, notum to know
% 1f455@120,62,66 1f440@42,54,44 |128,60,8,8,#6d4022 >66,56,112,62
notion | not + -ion | điều đang biết trong đầu → ý niệm, khái niệm
= Bạn chưa giải thích được hết, nhưng trong đầu đã có hình dung.
~ L. notio, from noscere to know
% 1f914@60,68,52 1f4ad@136,44,64
x note, notebook | trông rất giống, nhưng Latin *nota* (dấu, vết ghi) chưa chắc cùng nguồn với *noscere*: từ điển cũ nói có, nghiên cứu mới nói không. Bạn cứ nhớ thẳng: *note* là ghi chú.

# punct | 12 | point, punct | chấm, mũi nhọn | point, punct | punctum | Mũi kim chấm một điểm. | 1f4cd@100,48,64<100,10 -60,96,140,96,3,#8d89b8
! Latin *pungere* là đâm bằng mũi nhọn, để lại một chấm *punctum*. Qua tiếng Pháp thành *point*.
point | point | chấm do mũi nhọn → điểm; chỉ vào
= Ngón tay cũng là một mũi nhọn: bạn chỉ đúng vào một điểm.
~ F. point, L. punctum, from pungere to prick
% 1f449@74,60,64 1f534@148,60,18
+ pointed
appoint | ap-:tới + point | định tới đúng một điểm → hẹn; bổ nhiệm
@ /əˈpɔɪnt/ | bổ nhiệm; ấn định | They appointed her head of the team. | Họ bổ nhiệm cô ấy làm trưởng nhóm. | 2
= Trên lịch có 31 ngày. Bạn chấm đúng một ngày, đúng một giờ.
~ OF. apointier to arrange: a to + point
% 1f4c5@84,62,70 1f4cd@128,44,40<170,14
+ appointment
disappoint | dis-:phá bỏ + ap-:tới + point | phá điều đã hẹn → làm thất vọng
= Hẹn 7 giờ mà bạn không tới. Người chờ thất vọng.
~ OF. desapointier: des- (L. dis-) + apointier to appoint
% 1f4c5@52,60,54 274c@52,64,34 1f61e@146,62,54 >82,60,112,60
+ disappointed
+ disappointing
+ disappointment
punctual | punct + -ual:có tính | đúng ngay điểm → đúng giờ
= Kim chỉ đúng 8 giờ thì bạn bước vào.
~ L. punctum: a point
% 23f0@64,60,60 1f6aa@144,60,64 1f6b6@144,72,32

# fund | 12 | fund, found | đáy, nền | fund, found | fundus | Lớp móng nằm dưới ngôi nhà. | |50,84,100,22,#8d89b8 1f3e0@100,54,66
! Latin *fundus* là đáy. Muốn dựng gì thì phải có đáy vững trước đã.
found | found | đặt phần đáy → thành lập
= Viên gạch đầu tiên nằm ở đáy. Người đặt viên đó là người lập ra ngôi trường.
~ F. fonder, L. fundare, from fundus bottom
% |40,88,120,14,#8d89b8 1f9f1@100,72,30<100,20 1f3eb@160,64,46 1f477@44,60,44
+ founder
+ foundation
fund | fund | phần đáy, vốn ban đầu → cấp vốn; quỹ
= Muốn mở tiệm phải có tiền nằm sẵn ở dưới cùng rồi mới xây lên được.
~ F. fonds, from L. fundus: bottom, ground, foundation
% |60,84,80,20,#d9a11e 1f4b0@100,92,30 1f3ea@100,50,62
+ funding
fundamental | fund + -amental:thuộc về | thuộc về phần nền → cơ bản, nền tảng
= Rút phần này ra thì cả tòa nhà đổ.
~ F. fondamental, from L. fundus bottom
% |50,84,100,20,#d8412f |60,62,80,20,#8fb1c9 |70,40,60,20,#8fb1c9 |80,18,40,20,#8fb1c9 >20,94,46,94
+ fundamentally

# termin | 12 | term | ranh giới, điểm cuối | term, termin | terminus | Cọc mốc ở cuối đường. | _ 1f6e3@84,80,56 1f6a9@156,68,56
! Latin *terminus* là cọc mốc, ranh giới. Bến cuối của tuyến xe trong tiếng Anh vẫn gọi là *terminus*.
term | term | khoảng có ranh giới → học kỳ, thời hạn; thuật ngữ
= Học kỳ có ngày đầu và ngày cuối. Thuật ngữ là từ có nghĩa được vạch ranh giới rõ.
~ F. terme, L. terminus: a boundary, limit, end
% 1f6a9@24,56,40 1f4c5@100,60,54 1f6a9@176,56,40 -30,94,176,94,4,#8d89b8
+ terms | *terms* của hợp đồng: những ranh giới hai bên phải giữ
terminal | term + -inal:thuộc về | chỗ tận cùng → nhà ga, bến cuối
= Xe buýt chạy tới đây là hết đường.
~ L. terminalis, from terminus end
% _ 1f68c@64,80,50 1f3e2@150,64,72 1f6d1@108,30,28
determine | de-:hẳn + term + -ine | vạch ranh giới cho rõ → xác định; quyết định
= Cây này của ai? Vạch một đường: bên này của tôi, bên kia của anh. Xong.
~ L. determinare: de + terminare to limit, from terminus
% -100,14,100,104,5,#d8412f 1f333@50,62,50 1f333@150,62,50 270f@112,24,30
+ determined | đã vạch xong trong đầu, không đổi nữa
+ determination

# norm | 12 | norm | thước vuông, chuẩn | norm | norma | Cây thước vuông của thợ mộc. | 1f4d0@100,60,84
! Latin *norma* là cây thước vuông của thợ mộc, dùng để xem góc có đúng không. Từ đó thành “chuẩn”.
norm | norm | cây thước chuẩn → chuẩn mực, điều thông thường
= Ở đây ai cũng xếp hàng. Đó là cái thước mà mọi người tự đo mình.
~ L. norma: a rule, pattern, carpenter's square
% 1f4d0@44,60,46 1f9cd@100,66,38 1f9cd@132,66,38 1f9cd@164,66,38
normal | norm + -al:thuộc về | đúng theo thước → bình thường
= Đặt thước vào thấy khít, không lệch: bình thường.
~ L. normalis, from norma rule, carpenter's square
% |60,30,76,70,#c98f4e 1f4d0@84,72,56 2705@164,56,40
+ normally
enormous | e-:ra ngoài + norm + -ous:có tính | vượt ra ngoài thước → khổng lồ
= Cái thước chỉ dài tới đây, mà con voi còn vượt xa.
~ L. enormis: out of rule; e out + norma rule
% _ 1f418@124,60,88 1f4cf@34,80,40

# uni | 12 | un | một | uni, un | unus | Nhiều sợi dây nhập thành một. | -20,26,110,60,5,#d8412f -20,60,110,60,5,#2f8a63 -20,94,110,60,5,#3b6fb6 -110,60,184,60,11,#7a4fa3
! Latin *unus* là một. Bạn đã gặp nó trong *uniform* (một kiểu quần áo).
unit | un + -it | một cái → đơn vị; bộ phận
= Đo dài thì đếm từng mét. Một mét là một *unit*.
~ from unity: L. unitas, from unus one
% -20,70,180,70,4,#8d89b8 |20,56,50,26,#3b6fb6 [72,56,50,26 [124,56,50,26 "1@45,42,24
+ unity | sự là một: đoàn kết
unite | un + -ite | làm thành một → hợp nhất
= Hai đội nhập lại thành một đội.
~ L. unire, unitus, from unus one
% 1f465@44,60,48 1f465@156,60,48 1f91d@100,60,46
+ united
union | un + -ion | sự thành một → liên minh, công đoàn
= Một công nhân nói thì khó ai nghe. Cả nghìn người gộp lại thành một tiếng nói.
~ L. unio: oneness, from unus one
% 1f477@30,70,38 1f477@66,70,38 1f477@102,70,38 270a@156,56,56
unique | un + -ique | chỉ có một → độc nhất
= Cả thế giới chỉ có một cái như thế.
~ F. unique, L. unicus, from unus one
% 26aa@30,60,30 26aa@66,60,30 1f48e@110,56,46 26aa@152,60,30 26aa@184,60,26

# min | 12 | min | nhỏ | min | minor, minimus | Một viên bi nhỏ cạnh viên bi to. | 1f535@70,60,76 1f534@150,80,20
! Latin *minor* là nhỏ hơn, *minimus* là nhỏ nhất. *Minus* (dấu trừ) cũng cùng họ.
minor | min + -or:hơn | nhỏ hơn → nhỏ, không đáng kể
= Vết xước chỉ 1 mm. Có, nhưng nhỏ.
~ L. minor: less, smaller
% 1f697@96,62,76 1fa79@120,66,14 1f50d@160,42,40
+ minority | phía ít người hơn
minimum | min + -imum:nhất | nhỏ nhất → mức tối thiểu
= Dưới vạch này là không được. Ở xưởng, MIN là số nhỏ nhất đo được.
~ L. minimum, from minimus: least
% |30,34,24,70,#8fb1c9 |70,54,24,50,#8fb1c9 |110,82,24,22,#d8412f |150,44,24,60,#8fb1c9 >122,40,122,74
minister | min + -ister:người | người ở vị trí nhỏ hơn, người phục vụ → bộ trưởng; mục sư
= Đúng nghĩa ban đầu, bộ trưởng là người phục vụ đất nước, không phải ông chủ.
~ L. minister: a servant, from the root of minor less
% 1f935@66,60,56 1f3db@144,58,60
+ administration | *ad-*: phục vụ cho một nơi: công việc điều hành
minutes | min + -utes | những dòng ghi nhỏ, tóm tắt → biên bản cuộc họp
= Họp hai tiếng, ghi lại bằng vài dòng nhỏ. Không phải “phút”, dù viết giống hệt.
~ ety: from L. minuta small; perhaps short for minuta scriptura, small writing, rough notes
% 1f465@44,56,50 1f4dd@140,60,58 >74,60,104,60

# vari | 12 | vari, vary | thay đổi, khác nhau | vari, vary | varius | Nhiều quả bóng khác màu. | 1f534@36,60,36 1f7e1@78,60,36 1f7e2@120,60,36 1f535@162,60,36
! Latin *varius* là khác nhau, nhiều màu.
various | vari + -ous:có tính | nhiều loại khác nhau → khác nhau, đa dạng
= Một rổ hoa quả: táo, chuối, nho.
~ L. varius: diverse
% 1f34e@36,60,40 1f34c@80,60,40 1f347@124,60,40 1f34a@166,60,40
+ variety | sự nhiều loại
vary | vary | trở nên khác nhau → thay đổi, dao động
= Đo năm chi tiết cùng khuôn mà ra năm số khác nhau một chút.
~ L. variare, from varius various
% t-vary@100,60,92
+ variation
+ variability
+ variance

# fort | 12 | fort, forc | mạnh | fort, forc | fortis | Một cánh tay gồng lên. | 1f4aa@100,60,84
! Latin *fortis* là mạnh. *Fort* đứng một mình trong tiếng Anh là pháo đài, một chỗ làm cho mạnh.
force | forc + -e | sức mạnh → lực; lực lượng
= Đẩy cái tủ: phải có lực thì nó mới chịu đi.
~ LL. fortia, from L. fortis strong
% _ 1f4aa@44,60,50 1f5c4@140,68,64 >74,60,106,60
effort | ef-:ra + fort | đưa sức ra → nỗ lực
= Mặt đỏ, tay run: bạn đang đưa hết sức ra.
~ F. effort, OF. esforcier: ex out + L. fortis strong
% _ 1f3cb@96,64,74 1f4a6@154,34,34
comfort | com-:thêm nhiều + fort | làm cho mạnh lên nhiều → an ủi; sự thoải mái
= Bạn đang yếu lòng. Có người ngồi cạnh, đưa cốc trà nóng, bạn thấy có sức lại.
~ L. confortare: to strengthen much; con + fortis strong
% 1f6cb@84,72,72 2615@158,66,44
+ comfortable
+ uncomfortable
reinforce | re-:thêm + in-:vào + forc + -e | đưa thêm sức vào → gia cố
= Kệ bị võng. Bắt thêm một thanh sắt bên dưới.
~ re- again + inforce (enforce): in + L. fortis strong
% |20,44,160,10,#c98f4e 1f4e6@70,28,28 1f4e6@130,28,28 |92,54,16,50,#d8412f >140,84,112,84

# val | 12 | val | có sức, đáng giá | val, vail | valere | Một viên ngọc trên cái cân. | 2696@100,66,76 1f48e@79,70,22
! Latin *valere* là khỏe, có sức; rồi là đáng giá.
value | val + -ue | sự đáng giá → giá trị
= Cái đồng hồ cũ không chạy, nhưng là của ông nội. Với bạn nó đáng giá lắm.
~ OF. value, from L. valere: to be strong, to be worth
% 231a@64,60,56 2764@124,46,34 1f48e@156,78,38
+ valuable
evaluate | e-:ra + val + -uate:làm | tìm ra xem đáng giá bao nhiêu → đánh giá
= Người thợ vàng soi kính, cân, rồi mới nói giá.
~ F. évaluer: é (L. ex) out + value, L. valere
% 1f48d@62,62,48 1f50d@86,54,56 1f4b5@156,62,46
+ evaluation
equivalent | equi-:bằng + val + -ent:có tính | có sức bằng nhau → tương đương
= Một tờ 100 đổi được hai tờ 50. Khác tờ nhưng cùng giá.
~ L. aequivalens: aequus equal + valere to be strong, be worth
% "100@50,68,34 "=@98,66,30 "50@136,48,26 "50@160,84,26
valid | val + -id:có | có sức → còn hiệu lực
= Vé hôm nay thì vào được. Vé hôm qua hết “sức” rồi.
~ L. validus: strong, from valere to be strong
% 1f3ab@72,60,66 2705@144,60,48
+ validate
available | a-:tới + vail + -able:có thể | có thể có ích ngay → có sẵn
= Phòng đang trống, bạn vào dùng được ngay.
~ from avail: L. ad to + valere to be strong, be worth
% 1f6aa@76,60,68 1f7e2@116,36,20 1f511@154,66,44

# ess | 12 | ess, sent | là, có mặt | ess, sent | esse | Một người đứng ngay trước mặt, vẫy tay. | _ 1f64b@110,66,70
! Latin *esse* là “là, có, ở đó”, giống *be* của tiếng Anh. Khi ghép với *pre-*, nó thành *present*: đang ở trước mặt.
essential | ess + -ential:thuộc về | thuộc về chính cái làm nên nó → thiết yếu
= Bánh mì có thể thiếu mè, nhưng không thể thiếu bột. Bột làm cho nó *là* bánh mì.
~ from essence: L. essentia, from esse to be
% 1f35e@66,62,58 1f33e@144,60,56 2757@182,30,24
+ essentially
present | pre-:trước mặt + sent | ở ngay trước mặt → có mặt; đưa ra trước mọi người
= Điểm danh: “Có!” Bạn đang ở trước mặt thầy. Đưa một thứ ra trước mặt người khác cũng là *present*: trao quà, trình bày.
~ L. praesens, from praeesse: prae before + esse to be
% 1f64b@50,64,54 1f381@116,66,44 1f4ca@168,60,42
+ presence
+ presentation
+ presenter
represent | re-:lại + pre-:trước mặt + sent | đưa ra trước mặt lần nữa, thay cho cái thật → đại diện, tượng trưng
= Cả lớp không thể cùng lên sân khấu. Một bạn đứng đó thay cho cả lớp.
~ L. repraesentare: re again + praesentare to place before
% 1f465@40,64,40 1f465@78,64,40 >102,60,126,60 1f9d1@156,62,50 1f6a9@180,30,28
+ representative

# soci | 12 | soci | bạn cùng | soci | socius | Hai người đi cùng nhau. | _ 1f46b@100,64,74
! Latin *socius* là bạn đồng hành, người đi cùng.
social | soci + -al:thuộc về | thuộc về việc có bạn cùng → có tính xã hội
= Kiến sống cả đàn, làm gì cũng có nhau.
~ L. socialis, from socius a companion
% _ 1f41c@44,84,30 1f41c@82,84,30 1f41c@120,84,30 1f41c@158,84,30 1f34e@100,42,36
society | soci + -ety:sự | nhóm người sống cùng nhau → xã hội
= Một mình trên đảo thì không có luật. Có nhiều người sống cùng mới thành xã hội.
~ L. societas, from socius a companion
% 1f3d8@100,50,64 1f468-200d-1f469-200d-1f467@50,92,36 1f465@100,94,36 1f46b@150,92,36
associate | as-:tới + soci + -ate:làm | cho đi cùng nhau → liên tưởng, gắn với
= Nghe tiếng sóng, bạn nghĩ ngay tới kỳ nghỉ. Hai thứ đi cùng nhau trong đầu.
~ L. associare: ad to + sociare to join, from socius companion
% 1f30a@50,64,48 1f3d6@150,58,56 -78,60,120,60,4,#8d89b8
+ associated
+ association | nhiều người đi cùng nhau: hội

# organ | 12 | organ | công cụ | organ | organon | Bộ dụng cụ, mỗi cái một việc. | 1f6e0@100,60,80
! Tiếng Hy Lạp *organon* là công cụ, thứ dùng để làm việc.
organ | organ | công cụ của cơ thể → cơ quan
= Tim để bơm máu, phổi để thở. Cơ thể cũng có bộ dụng cụ của nó.
~ L. organum, Gr. organon: instrument, akin to ergon work
% 1fac0@44,60,46 1fac1@102,60,50 1f9e0@160,60,46
+ organic | thuộc về cơ thể sống, về thiên nhiên
organize | organ + -ize:làm cho | làm cho mỗi phần có việc của nó → tổ chức, sắp xếp
= Đồ nghề đổ đống thì không dùng được. Mỗi cái một ngăn thì thành một bộ.
~ F. organiser, from organ: Gr. organon instrument
% 1f527@30,40,26 1f529@52,74,24 1f528@30,96,26 >72,62,100,62 [108,26,80,72 1f527@124,62,24 1f528@148,62,24 1f529@172,62,24
+ organized
+ organizer
+ organization

# electr | 12 | electr | hổ phách; điện | electr | elektron | Cục hổ phách hút sợi bông. | 1f7e0@80,64,50 26a1@136,54,52
! Tiếng Hy Lạp *elektron* là hổ phách, một loại nhựa cây cứng màu vàng. Chà nó vào vải thì nó hút được giấy vụn. Tên gọi “điện” ra đời từ đó.
electric | electr + -ic:thuộc về | giống như hổ phách bị chà → (thuộc) điện
= Chải tóc khô bằng lược nhựa, tóc dựng lên. Hổ phách cũng làm được như vậy.
~ L. electrum, Gr. elektron: amber; the name came from the electricity made by rubbing amber
% 1f7e0@44,62,40 1f9e3@84,62,36 >108,60,130,60 26a1@160,58,52
+ electrical
+ electricity
electronic | electr + -onic:thuộc về | thuộc về hạt điện electron → điện tử
= Electron là tên đặt cho hạt điện rất nhỏ. Máy chạy nhờ điều khiển các hạt đó là máy điện tử.
~ parts: electron (named from electric, Gr. elektron amber) + -ic
% 26a1@44,60,44 1f4bb@112,60,54 1f4f1@168,60,40
+ electronics

# fortun | 12 | fortun | may rủi | fortun | fortuna | Con xúc xắc và cỏ bốn lá. | 1f3b2@62,62,54 1f340@140,60,56
! Latin *fortuna* là vận, may rủi. Không cùng gốc với *fort* (mạnh).
fortune | fortun + -e | vận may → gia tài; vận may
= Trúng số một lần thì thành giàu. Tiền lớn cũng gọi là *fortune*.
~ L. fortuna, akin to fors chance
% 1f3ab@44,60,46 >74,60,102,60 1f4b0@146,60,62
fortunate | fortun + -ate:có | được vận may → may mắn
= Vừa vào nhà thì trời đổ mưa.
~ L. fortunatus, from fortuna
% 1f3e0@110,64,68 1f327@44,44,48 1f340@168,44,34
+ fortunately
+ unfortunate
+ unfortunately

# mem | 13 | mem | nhớ | mem | memor | Một tấm ảnh cũ trong đầu. | 1f9e0@56,64,54 1f5bc@142,58,58
! Latin *memor* là còn nhớ. *Remember* cũng thuộc họ này.
memory | mem + -ory | việc còn nhớ → trí nhớ; ký ức
= Mùi bánh này đưa bạn về bếp nhà bà.
~ L. memoria, from memor mindful
% 1f9e0@50,64,50 1f475@130,54,50 1f370@168,84,32
+ memorize
+ memorable | đáng để nhớ

# ment | 13 | ment | đầu óc | ment | mens, mentis | Một cái đầu đang nghĩ. | 1f914@100,64,72
! Latin *mens*, *mentis* là đầu óc, tâm trí. Khác đuôi *-ment* trong *payment*: đuôi đó chỉ có nghĩa “việc, sự”.
mental | ment + -al:thuộc về | thuộc về đầu óc → (thuộc) tinh thần
= Cơ bắp khỏe là *physical*. Đầu óc khỏe là *mental*.
~ L. mentalis, from mens, mentis the mind
% 1f4aa@44,64,44 1f9e0@136,60,60 [96,22,84,78
mention | ment + -ion:việc | việc gọi một điều vào trong đầu → nhắc đến
= Đang nói chuyện khác, bạn nhắc tên một người. Cả bàn nhớ ra ngay.
~ L. mentio, from the root of meminisse to remember, akin to mens mind
% 1f5e3@44,64,50 1f4ac@118,40,56 1f464@118,36,26 1f4a1@172,70,34
comment | com-:thêm + ment | nghĩ kỹ rồi nói ra → lời nhận xét
= Đọc bài xong, nghĩ một chút, viết một dòng bên dưới.
~ L. commentari: to think over, explain; com + the root of mens mind
% |30,16,90,60,#ffffff |40,28,70,6,#c9c5e2 |40,42,70,6,#c9c5e2 |40,56,50,6,#c9c5e2 1f4ac@140,80,56

# mon | 13 | mon, monstr | nhắc nhở, chỉ cho thấy | mon, monstr | monere, monstrare | Cái chuông nhắc việc. | 1f514@70,60,62 2757@146,58,44
! Latin *monere* là nhắc nhở, cảnh báo. *Monstrare* cùng họ, nghĩa là chỉ cho thấy.
monitor | mon + -itor:người, vật | vật canh và nhắc → màn hình theo dõi; giám sát
= Máy ở bệnh viện canh nhịp tim cả đêm. Có gì lạ là nó kêu.
~ L. monitor: one who reminds, from monere to warn, remind
% 1f5a5@100,60,80 1f493@100,48,30
monument | mon + -ument:vật | vật để nhắc người ta nhớ → đài tưởng niệm
= Đi ngang qua bức tượng đá là nhớ tới người đã mất.
~ L. monumentum, from monere to remind
% _ 1f5ff@100,62,70 1f490@150,90,32
monster | monst + -er | điềm báo của trời → quái vật
= Người xưa tin con vật sinh ra dị dạng là lời cảnh báo của thần linh.
~ L. monstrum: a divine omen of misfortune, akin to monere to warn
% 26a1@40,40,46 1f479@118,64,70
demonstrate | de-:hẳn + monstr + -ate:làm | chỉ ra cho thấy rõ → chứng minh; trình diễn
= Người bán máy xay không chỉ nói. Anh ta bỏ quả táo vào và bật máy ngay trước mặt bạn.
~ L. demonstrare: de + monstrare to show
% 1f449@40,64,46 2699@110,64,56 1f440@170,50,40
+ demonstration

# sens | 13 | sens, sent | cảm thấy | sens, sent | sentire, sensum | Ngón tay chạm vào chiếc lá. | 1f449@66,64,52 1f343@136,60,56
! Latin *sentire* là cảm thấy, nhận ra bằng giác quan hoặc bằng đầu óc.
sense | sens + -e | điều cảm thấy được → giác quan; sự hợp lý
= Mắt, tai, mũi, lưỡi, da: năm *sense*. Đầu óc cũng “cảm” được một câu là hợp lý hay không.
~ L. sensus, from sentire to perceive, feel
% 1f441@30,60,34 1f442@66,60,34 1f443@100,60,34 1f445@134,60,34 270b@170,60,34
sensible | sens + -ible:có thể | cảm được điều đúng → biết điều, khôn ngoan
= Trời lạnh thì mặc áo ấm. Người nhận ra và làm như thế là *sensible*.
~ L. sensibilis, from sensus sense
% 2744@44,50,46 1f9e5@110,62,56 1f44d@168,62,40
sensitive | sens + -itive:dễ | dễ cảm thấy → nhạy, nhạy cảm
= Răng vừa chạm kem lạnh đã buốt. Cảm biến vừa có chút ánh sáng đã kêu.
~ F. sensitif, from L. sensus sense
% 1f366@50,60,54 1f9b7@128,60,56 26a1@168,34,30
sentence | sent + -ence:điều | điều người ta nghĩ và nói ra → câu; kết án
= Quan tòa nghĩ xong thì nói ra bằng một câu. Câu đó quyết định cả đời một người.
~ L. sententia: opinion, from sentire to feel, think
% 1f9d1-200d-2696@66,60,58 1f4ac@144,50,62

# crit | 13 | crit, cris | phán xét | crit, cris | krinein | Người xem tranh và chấm điểm. | 1f5bc@70,58,64 1f9d0@146,66,54
! Tiếng Hy Lạp *krinein* là phân ra, phán xét. Cùng họ xa với gốc Latin *cern* (sàng).
critic | crit + -ic:người | người phán xét hay dở → nhà phê bình
= Xem phim xong, người ta khóc hay cười. Nhà phê bình thì viết vì sao phim hay, vì sao dở.
~ L. criticus, Gr. kritikos: able to judge, from krinein to judge
% 1f3ac@52,60,54 1f9d0@116,62,52 1f4dd@168,64,42
+ critical | ở điểm quyết định: then chốt; hay phê phán
+ critically
+ criticism
+ criticize
crisis | cris + -is | lúc phải ngã ngũ → khủng hoảng
= Cơn sốt lên cao nhất. Qua đêm nay thì sống, không qua thì chết. Lúc đó gọi là *crisis*.
~ L. crisis, from Gr. krinein to judge, decide
% -20,90,70,70,5,#8d89b8 -70,70,104,26,5,#d8412f -104,26,136,64,5,#2f8a63 -104,26,140,100,5,#d8412f 2753@170,60,40
criterion | crit + -erion:vật để | cái dùng để phán xét → tiêu chí
= Chọn quán theo gì: ngon, rẻ, hay gần? Mỗi điều là một *criterion*. Số nhiều là *criteria*.
~ Gr. kriterion: a means for judging, from krinein
% 1f4cb@64,60,66 2696@144,60,58

# put | 13 | put, count | tính, đếm | put, count | putare, computare | Bàn tính đang đếm. | 1f9ee@100,60,80
! Latin *putare* là tính, nghĩ. *Computare* (tính gộp) cho ta *computer*, và qua tiếng Pháp co lại thành *count*.
count | count | tính gộp lại → đếm
= Một, hai, ba con vịt.
~ OF. conter, compter, from L. computare: com together + putare to reckon
% ~0,78,200 1f986@40,72,36 1f986@96,72,36 1f986@152,72,36 "1@40,36,24 "2@96,36,24 "3@152,36,24
account | ac-:cho + count | tính ra cho người khác xem → tài khoản; lời kể, giải thích
= Tiền vào, tiền ra, ghi từng dòng để người khác xem được. Kể lại từng việc đã xảy ra cũng là một *account*.
~ OF. aconter: a (L. ad) to + conter to count, tell
% 1f4d2@66,60,60 1f4b5@144,40,40 1f5e3@144,84,40
+ accountant
discount | dis-:bớt đi + count | tính bớt đi → giảm giá; không tính đến
= Giá 100, tính bớt 20, còn 80.
~ OF. desconter: des- (L. dis-) away + conter to count
% "100@46,54,34,#8d89b8 -20,42,74,42,4,#d8412f >84,46,112,46 "80@150,58,46,#2f8a63 "-20%@100,98,22,#d8412f
reputation | re-:nhiều lần + put + -ation:sự | điều người ta nghĩ đi nghĩ lại về bạn → danh tiếng
= Một lần giao trễ thì người ta quên. Mười lần giao đúng hẹn thì thành tiếng tốt.
~ L. reputatio: a reckoning, consideration; re again + putare to reckon, think
% 1f9d1@100,80,46 1f4ad@40,40,44 1f4ad@100,28,44 1f4ad@160,40,44 2b50@40,36,20 2b50@100,24,20 2b50@160,36,20

# rat | 13 | rat, reason | tính, lý lẽ | rat, reason | reri, ratus | Hai số đặt cạnh nhau: ba phần và một phần. | t-ratio@100,60,84
! Latin *ratus* là đã tính rồi. Tính cho đúng cũng là nghĩ cho có lý, nên tiếng Pháp làm ra *raison*, tiếng Anh là *reason*.
rate | rat + -e | phần đã tính → tỷ lệ, tốc độ; xếp hạng
= 60 km trong một giờ. Con số đã tính ra đó là *rate*.
~ OF. from L. rata: reckoned, fixed by calculation
% 1f697@56,70,50 "60_km/h@140,66,26
+ rating
ratio | rat + -io | phép tính so hai số → tỷ số
= Một phần xi măng, ba phần cát: 1 : 3.
~ L. ratio: reckoning, from reri, ratus to reckon
% |30,60,34,34,#8d89b8 |90,60,34,34,#d9a860 |126,60,34,34,#d9a860 |108,24,34,34,#d9a860 "1_:_3@46,44,24
reasonable | reason + -able:có thể | tính ra thì thấy có lý → hợp lý, phải chăng
= Phở 45 nghìn: được. Phở 450 nghìn: vô lý.
~ F. raisonnable, from L. rationabilis, from ratio reckoning, reason
% 1f35c@60,64,60 "45k@142,56,30,#2f8a63 1f44d@142,86,34
+ reasonably

# fa | 13 | fa, fess | nói | fa, fess | fari | Người này kể cho người kia. | 1f5e3@50,60,52 1f442@150,60,52 >80,60,120,60
! Latin *fari* là nói. *Fateri* (thú nhận, tuyên bố) cùng họ với nó và cho ta *fess*.
fame | fam + -e | điều người ta nói về bạn → danh tiếng
= Đi đâu cũng nghe người ta nói tên mình.
~ L. fama, from fari to speak
% 1f4e3@40,40,38 1f4e3@40,86,38 1f929@116,62,60 2b50@168,40,30
fabulous | fab + -ulous:như trong | như trong chuyện kể → tuyệt vời
= Đẹp như trong truyện cổ tích: lâu đài, kỳ lân, vàng ròng.
~ L. fabulosus, from fabula a story, from fari to speak
% 1f3f0@66,60,70 1f984@148,66,58
profession | pro-:ra trước + fess + -ion:việc | việc mình nói ra trước mọi người là “tôi làm” → nghề nghiệp
= Ban đầu là lời tuyên thệ. Bác sĩ, luật sư phải tuyên thệ trước khi hành nghề.
~ L. professio, from profiteri: pro forth + fateri to own, declare
% 1f9d1-200d-2695@100,64,64 1f4ac@160,34,44
+ professional
professor | pro-:ra trước + fess + -or:người | người đứng ra nói trước lớp → giáo sư
= Đứng trên bục, nói cho cả giảng đường nghe.
~ L. professor: a public teacher, from profiteri to declare publicly
% 1f9d1-200d-1f3eb@66,56,64 1f465@150,82,44 1f4ac@124,30,34

# pleas | 13 | pleas | làm vừa lòng | pleas | placere | Một đứa trẻ nhận quà và cười. | 1f60a@64,60,60 1f381@140,64,54
! Latin *placere* là làm vừa lòng. *Please* (làm ơn) là nói tắt của “nếu điều đó làm bạn vừa lòng”.
please | pleas + -e | làm vừa lòng → làm hài lòng
= Nấu đúng món mẹ thích.
~ OF. plaisir, from L. placere to please
% 1f372@60,66,56 1f60b@142,60,58
+ pleased
+ pleasure
pleasant | pleas + -ant:có tính | làm người ta vừa lòng → dễ chịu
= Trời mát, gió nhẹ, không ồn.
~ F. plaisant, from plaisir to please
% _ 1f333@50,64,62 1f324@118,34,46 1f60c@156,72,46
+ unpleasant

# jus | 13 | jus, jur | luật, lẽ phải | jus, jur | jus, juris | Cái cân của tòa án. | 2696@100,60,84
! Latin *jus*, *juris* là luật, lẽ phải.
justice | just + -ice:sự | sự đúng theo lẽ phải → công lý
= Hai bên cân bằng nhau, không ai được thiên vị.
~ L. justitia, from justus just, from jus right, law
% 2696@66,60,62 1f3db@146,60,60
jury | jur + -y | nhóm người đã thề nói đúng theo luật → bồi thẩm đoàn
= Mười hai người dân thường giơ tay thề, rồi cùng quyết định có tội hay không.
~ OF. jurée, from L. jurare to swear, akin to jus, juris right, law
% 1f9d1@30,46,30 1f469@66,46,30 1f468@102,46,30 1f9d1@138,46,30 1f469@174,46,30 |14,64,174,30,#a8623c 270b@100,90,28
injury | in-:không + jur + -y | điều không đúng lẽ phải → vết thương, chấn thương
= Đầu tiên là “điều sai trái gây ra cho ai đó”, sau chỉ luôn chỗ đau trên người.
~ L. injuria: in not + jus, juris right, law
% 1f915@66,60,58 1fa79@140,60,46
+ injure
+ injured

# commun | 13 | commun, common | chung | commun, common | communis | Một cái bàn dùng chung. | |40,70,120,10,#a8623c -56,80,56,106,6,#8a5a2b -144,80,144,106,6,#8a5a2b 1f372@100,50,44 1f9d1@30,46,34 1f469@170,46,34
! Latin *communis* là của chung.
community | commun + -ity:sự | nhóm có cái chung → cộng đồng
= Chung một con hẻm, chung một giếng nước, chung một ngày hội.
~ L. communitas, from communis common
% _ 1f3e1@40,74,46 1f3e1@100,74,46 1f3e1@160,74,46 1f465@100,34,40
communicate | commun + -icate:làm cho | làm cho thành của chung → giao tiếp
= Tin chỉ mình bạn biết. Nói ra thì cả hai cùng biết.
~ L. communicare, from communis common
% 1f9d1@36,76,46 1f469@164,76,46 1f4a1@100,44,44 >60,60,82,50 >140,60,118,50
+ communication
common | common | của chung mọi người → phổ biến, thường gặp
@ /ˈkɑːmən/ | phổ biến, thường gặp; chung | Why is the most common English letter, E, not in the middle? | Tại sao chữ cái phổ biến nhất trong tiếng Anh, E, không nằm ở giữa? | 0
= Áo thun trắng: ai cũng có một cái.
~ OF. comun, from L. communis
% 1f455@40,60,44 1f455@100,60,44 1f455@160,60,44
+ commonly

# nov | 13 | nov | mới | nov | novus | Một mầm cây mới nhú. | _ 1f331@100,74,60 2728@146,40,34
! Latin *novus* là mới. *New* của tiếng Anh cùng họ xa với nó.
novel | nov + -el:nhỏ | câu chuyện mới, nhỏ → tiểu thuyết
= Ngày xưa người ta kể lại chuyện cũ. Chuyện mới nghĩ ra được gọi là *novel*.
~ L. novellus, diminutive of novus new
% 1f4d5@70,60,60 2728@140,40,40 1f4d6@150,80,40
+ novelist
innovation | in-:đưa vào + nov + -ation:sự | đưa cái mới vào → sự đổi mới
= Cả xưởng đo bằng tay. Có người đưa robot vào.
~ L. innovatio, from innovare: in + novare to make new, from novus
% 1f3ed@120,64,76 1f916@44,60,44 >68,50,90,58
+ innovative

# propr | 13 | propr, proper | của riêng | propr, proper | proprius | Cái cặp có ghi tên. | 1f392@100,58,72 1f3f7@140,86,36
! Latin *proprius* là của riêng mình, đúng của nó.
proper | proper | đúng của nó → đúng, phù hợp
= Mỗi ốc có một cái cờ lê của riêng nó. Dùng đúng cái thì vặn được.
~ F. propre, from L. proprius: one's own
% 1f529@66,64,48 1f527@134,58,54 2705@174,32,30
+ properly
property | proper + -ty:điều | thứ của riêng → tài sản, nhà đất
= Bên trong hàng rào này là của nhà tôi.
~ OF. propriété, from L. proprietas, from proprius one's own
% _ [30,20,140,84 1f3e1@84,68,58 1f511@144,64,36
appropriate | ap-:tới + propr + -iate:có tính | hợp với riêng việc đó → phù hợp
= Đi biển mặc đồ bơi. Đi đám cưới thì không.
~ L. appropriare: ad to + proprius one's own
% 1f3ca@44,60,44 1f3d6@100,60,44 2705@154,60,36
+ appropriately

# ord | 13 | ord | thứ tự | ord, order | ordo, ordinis | Các khối xếp theo hàng. | |24,84,26,20,#8fb1c9 |62,70,26,34,#7a9fc0 |100,54,26,50,#5a7fb8 |138,36,26,68,#3b6fb6
! Latin *ordo*, *ordinis* là hàng lối, thứ tự.
order | order | hàng lối → thứ tự; đặt hàng, ra lệnh
@ /ˈɔːrdər/ | thứ tự; mệnh lệnh; đơn hàng | So the original order of the rooms had to stay the same. | Vì vậy trật tự ban đầu của các phòng phải được giữ nguyên. | 0
= Xếp hàng mua vé: ai đến trước đứng trước.
~ F. ordre, from L. ordo, ordinis
% _ 1f9cd@30,76,42 1f9cd@66,76,42 1f9cd@102,76,42 1f3ab@160,60,46
+ disorder | *dis-*: mất trật tự; cơ thể chạy sai trật tự là bệnh
ordinary | ordin + -ary:thuộc về | theo thứ tự thường ngày → bình thường
= Dậy, đánh răng, đi làm, về nhà. Ngày nào cũng theo thứ tự đó.
~ L. ordinarius, from ordo, ordinis order
% 23f0@30,60,36 1faa5@76,60,36 1f3ed@122,60,38 1f3e0@168,60,36
extraordinary | extra-:ở ngoài + ordin + -ary:thuộc về | nằm ngoài điều thường ngày → phi thường
= Đang đi làm thì thấy một con voi đứng giữa đường.
~ L. extraordinarius: extra outside + ordo order
% _ 1f697@30,86,30 1f697@66,86,30 1f418@130,66,68 2757@180,40,28
coordinate | co-:cùng + ordin + -ate | cùng xếp theo thứ tự → tọa độ
= Trục X một số, trục Y một số. Hai số xếp cùng nhau cho đúng một điểm.
~ co- together + L. ordinare to set in order, from ordo
% t-coord@100,60,92

# dat | 13 | dat, don | cho | dat, don | dare, donum | Một bàn tay đưa món quà. | 1f381@130,60,56<70,60 1f932@130,96,44
! Latin *dare* là cho. *Donum* là món quà.
data | dat + -a | những điều đã cho → dữ liệu
= Đề toán viết: “Cho a = 5, b = 3”. Những số đã cho sẵn để bạn làm việc là *data*.
~ L. plural of datum: a thing given, from dare to give
% |40,20,120,80,#ffffff "a_=_5@100,54,24 "b_=_3@100,86,24
+ database | *base*: nơi để dữ liệu nằm lên
date | dat + -e | “đã trao ngày…” → ngày tháng
= Cuối thư, người La Mã viết *data* rồi tới ngày, nghĩa là “thư này trao đi ngày…”.
~ LL. data, from L. datus given, from dare to give
% 1f4dc@60,60,58 1f4c5@144,60,54
donate | don + -ate:làm | làm việc cho đi → quyên góp, hiến tặng
= Quần áo cũ còn tốt, bạn gói lại mang cho.
~ L. donare, from donum gift, from dare to give
% 1f455@44,62,46 >74,60,104,60 1f4e6@142,62,54 2764@142,30,24
+ donation

# pot | 13 | pot, poss | có sức làm được | pot, poss | posse, potens | Một mầm cây có thể thành cây to. | _ 1f331@40,86,34 >66,80,96,80 1f333@146,60,76
! Latin *posse* là làm được, *potens* là có sức.
possible | poss + -ible:có thể | có thể làm được → có thể
@ /ˈpɑːsəbəl/ | có thể, có khả năng | It was not possible, he said, and he walked away. | Ông nói điều đó không thể, và bỏ đi. | 0
= Thử một lần thấy được, vậy là *possible*.
~ L. possibilis, from posse to be able
% _ -100,44,100,104,4,#8d89b8 -160,44,160,104,4,#8d89b8 -96,52,164,52,4,#d8412f 1f938@130,26,40<40,80
+ possibly
+ possibility
+ impossible | *im-*: không
potential | pot + -ential:có | có sức nhưng chưa dùng tới → tiềm năng
= Hạt giống chưa là gì, nhưng bên trong có cả một cái cây.
~ from potency: L. potentia, from potens able, powerful
% 1f330@50,80,36 1f4ad@126,46,72 1f333@126,40,40
+ potentially

# salv | 13 | salv, sav, saf | an toàn | sav, saf, sal | salvus | Phao cứu người dưới nước. | ~0,64,200 1f6df@110,66,52<110,10
! Latin *salvus* là lành lặn, an toàn. Qua tiếng Pháp, *salv* thành *sauv*, rồi *save* và *safe*.
save | sav + -e | làm cho an toàn → cứu; tiết kiệm; lưu
= Kéo người lên khỏi nước, bỏ tiền vào heo đất, bấm lưu file: đều là giữ cho khỏi mất.
~ F. sauver, L. salvare, from salvus safe
% 1f6df@36,60,44 1f437@100,60,48 1f4be@164,60,44
safe | saf + -e | lành lặn → an toàn
= Xe đổ nhưng người không sao.
~ F. sauf, from L. salvus
% 1f6e1@66,60,60 1f60c@140,60,54
+ safety
salutation | salut + -ation:lời | lời chúc khỏe mạnh → lời chào đầu thư
= Người La Mã chào nhau bằng cách chúc sức khỏe. Trong email, đó là dòng *Dear Ms. Lee*.
~ L. salutatio, from salus health, safety, akin to salvus
% |30,24,140,76,#ffffff "Dear_...@72,50,20 -44,66,150,66,4,#c9c5e2 -44,82,130,82,4,#c9c5e2 1f44b@150,40,36

# metr | 14 | meter, metr | đo | meter, metr | metron | Một cái thước. | 1f4cf@100,60,84
! Tiếng Hy Lạp *metron* là số đo, thước đo. *Mét* cũng là từ này.
diameter | dia-:xuyên qua + meter | số đo xuyên qua tâm → đường kính
= Đo từ mép này, qua tâm, tới mép kia.
~ Gr. diametros: dia through + metron measure
% t-dia@100,60,90
thermometer | thermo-:nhiệt + meter | cái đo nhiệt → nhiệt kế
= Kẹp vào nách, đọc 38,5 độ.
~ thermo- (Gr. thermos hot) + -meter, Gr. metron measure
% 1f321@66,60,66 1f912@140,62,54
micrometer | micro-:rất nhỏ + meter | cái đo khoảng rất nhỏ → panme
= Panme đọc tới 0,001 mm.
~ micro- (Gr. mikros small) + -meter, Gr. metron measure
% t-mic@100,60,92
geometric | geo-:đất + metr + -ic:thuộc về | thuộc về việc đo đất → thuộc hình học
= Hình học ban đầu là để đo ruộng: ruộng vuông, ruộng tròn, ruộng tam giác.
~ L. geometricus: Gr. ge earth + metron measure
% t-geo@100,60,88
symmetric | sym-:cùng + metr + -ic:có tính | hai bên cùng số đo → đối xứng
= Gấp con bướm lại, hai cánh trùng khít.
~ ety: from symmetry: Gr. syn with, together + metron measure
% 1f98b@100,60,76 -100,14,100,106,3,#d8412f

# mens | 14 | mens, meas | đo | mens, meas | metiri, mensus | Cuộn thước dây. | t-tape@100,60,88
! Latin *metiri*, *mensus* là đo. Nó là anh em của *metron* trong tiếng Hy Lạp.
measure | meas + -ure:việc | việc đo → đo
= Đo hai lần, cắt một lần.
~ F. mesure, L. mensura, from metiri, mensus to measure
% t-caliper@100,60,96
+ measurement
dimension | di-:ra các phía + mens + -ion:việc | số đo theo từng phía → kích thước
= Dài một số, rộng một số, cao một số.
~ L. dimensio, from dimetiri: dis- + metiri to measure out
% t-dim@100,60,92
+ dimensional

# mod | 14 | mod | khuôn mức | mod | modus | Cái ly có vạch đo. | 1f95b@84,60,64 -116,34,136,34,3,#8d89b8 -116,54,136,54,3,#d8412f -116,74,136,74,3,#8d89b8
! Latin *modus* là mức, cách thức, khuôn khổ.
mode | mod + -e | một cách chạy → chế độ
= Điện thoại có chế độ máy bay, chế độ im lặng.
~ L. modus: a measure, manner
% 1f4f1@62,60,60 2708@130,36,34 1f507@130,84,34
model | mod + -el:nhỏ | khuôn thu nhỏ → mô hình
= Chưa xây tòa nhà thật thì làm một cái bằng bìa đặt trên bàn.
~ It. modello, from L. modulus: a small measure, from modus
% 1f3e2@140,54,76 >104,60,76,60 1f3e2@44,76,28 |20,92,56,6,#a8623c
modest | mod + -est:giữ | giữ trong mức → khiêm tốn; vừa phải
= Giỏi mười nhưng chỉ nói ba. Nhà đủ ở, không khoe.
~ L. modestus, from modus measure
% 1f3c5@44,62,42 1f64f@104,60,50 1f3e1@164,66,46
accommodate | ac-:cho + com-:cùng + mod + -ate:làm | làm cho vừa khuôn → chứa được, cung cấp chỗ ở
= Phòng này kê đủ bốn giường thì vừa.
~ L. accommodare: ad to + commodare to make fit: com + modus measure
% [30,18,140,86 1f6cf@66,44,40 1f6cf@134,44,40 1f6cf@66,84,40 1f6cf@134,84,40
+ accommodation

# medi | 14 | medi | ở giữa | medi | medius | Một người đứng giữa hai người. | 1f468@40,64,46 1f469@160,64,46 1f9d1@100,60,58
! Latin *medius* là ở giữa.
medium | medi + -um | cái ở giữa → cỡ vừa; phương tiện truyền tin
= Áo có S, M, L. M nằm giữa.
~ L. medium: the middle
% 1f455@36,70,30 1f455@94,64,46 1f455@164,58,64 "S@36,100,16 "M@94,104,18 "L@164,108,18
+ media | số nhiều của *medium*: báo, đài đứng giữa sự việc và người xem
median | medi + -an | số đứng giữa → trung vị
= Xếp năm số từ nhỏ tới lớn. Số thứ ba là *median*.
~ L. medianus, from medius middle
% t-median@100,60,92
immediate | im-:không + medi + -ate | không có gì ở giữa → ngay lập tức
= Bấm nút là đèn sáng. Giữa hai việc không có thời gian trống.
~ from im- (L. in not) + mediate, L. medius middle
% o-switch@50,60,54 >82,60,114,60 1f4a1@150,58,56
+ immediately

# centr | 14 | center, centr | điểm giữa | center, centr | centrum | Chấm giữa hình tròn. | 1f3af@100,60,84
! Tiếng Hy Lạp *kentron* là mũi nhọn, chỗ cắm chân com-pa để vẽ vòng tròn. Nước Anh viết *centre*.
center | center | chỗ cắm chân com-pa → trung tâm; tập trung vào
= Cắm mũi nhọn xuống giấy, quay một vòng. Chỗ cắm là tâm.
~ F. centre, L. centrum, Gr. kentron: a sharp point, the point round which a circle is drawn
% 2b55@100,60,84 1f4cd@103,48,34
+ centered
central | centr + -al:thuộc về | thuộc về điểm giữa → ở trung tâm; chủ yếu
= Ga trung tâm: mọi tuyến tàu đều đi qua.
~ L. centralis, from centrum
% -20,20,180,100,5,#3b6fb6 -20,100,180,20,5,#d8412f -100,8,100,112,5,#2f8a63 1f689@100,60,44
concentrate | con-:cùng + centr + -ate:làm | cùng dồn về một điểm → tập trung
= Kính lúp dồn nắng vào một chấm nhỏ, giấy cháy.
~ con- together + L. centrum center
% >20,20,78,54 >20,100,78,66 >180,20,122,54 >180,100,122,66 1f525@100,60,40
+ concentration
telecentric | tele-:xa + centr + -ic:thuộc về | ống kính có tâm nhìn đặt ở rất xa → viễn tâm
= Ống kính thường: vật gần thì to, vật xa thì nhỏ. Ống kính này xem như nhìn từ rất xa, nên gần xa đều to bằng nhau. Vì vậy máy đo 2D dùng nó.
~ parts: tele- (Gr. tele far) + centric, from L. centrum center
% t-tele@100,60,92

# cycl | 14 | cycl | bánh xe, vòng | cycl | kyklos | Một bánh xe quay. | 1f6de@100,60,80
! Tiếng Hy Lạp *kyklos* là vòng tròn, bánh xe. *Bicycle* là xe hai bánh.
cycle | cycl + -e | một vòng quay → chu kỳ; đạp xe
= Đóng khuôn, ép, nguội, mở khuôn, rồi lại đóng khuôn. Mỗi vòng là một *cycle*.
~ LL. cyclus, from Gr. kyklos ring, circle
% 1f504@66,60,62 1f6b2@146,62,58
recycle | re-:lại + cycl + -e | đưa vào vòng lần nữa → tái chế
= Chai cũ nấu chảy ra, thành chai mới.
~ parts: re- again + cycle, Gr. kyklos circle
% 267b@100,60,58 1f9f4@36,60,40 1f9f4@166,60,40
x circle | cũng là vòng tròn nhưng đến từ Latin *circus*, từ khác với *kyklos*. Tiền tố *circum-* mới cùng họ với *circle*.

# vid | 14 | vid, vis, vic | chia | vid, vis, vic | dividere | Cái bánh chia làm hai. | 1f355@60,60,58 1f355@140,60,58 -100,14,100,106,4,#8d89b8
! Latin *dividere* là chia ra. Khác *vis* nghĩa là “nhìn” trong *visit*: ở đây luôn có *di-* hoặc *de-* đứng trước.
divide | di-:ra nhiều phía + vid + -e | tách ra nhiều phần → chia
= Một thanh sô-cô-la, bốn đứa trẻ.
~ L. dividere: dis- apart + a root meaning to part
% 1f36b@100,34,44 >86,58,40,84 >114,58,160,84 1f467@30,92,32 1f466@170,92,32
+ division
individual | in-:không + di-:ra + vid + -ual:có tính | không chia nhỏ thêm được → từng cái, cá nhân
= Lớp chia thành tổ, tổ chia thành người. Một người thì không chia được nữa.
~ L. individuus: in not + dividuus divisible, from dividere
% 1f465@40,60,52 >70,60,98,60 1f9d1@136,60,54 26d4@174,60,28
device | de-:ra + vic + -e | cái được phân ra, tính ra cho một việc → thiết bị
= Ban đầu là “cách chia việc, kế hoạch”. Sau đó là món đồ nghĩ ra theo kế hoạch.
~ OF. devis division, plan; deviser to arrange, from L. dividere
% 1f4d0@44,60,44 >72,60,100,60 1f4f1@140,60,56

# loc | 14 | loc | chỗ | loc | locus | Cái ghim trên bản đồ. | 1f5fa@100,64,80 1f4cd@112,44,40<112,-10
! Latin *locus* là chỗ, nơi.
local | loc + -al:thuộc về | thuộc về chỗ này → địa phương, người địa phương
= Hỏi đường người bán nước ở góc phố: họ ở đây từ nhỏ.
~ L. localis, from locus place
% 1f3e1@50,66,58 1f9d1@110,72,46 1f4cd@160,54,46
locate | loc + -ate:làm | tìm ra chỗ → xác định vị trí
= Bấm vào bản đồ xem điện thoại rơi ở đâu.
~ L. locare to place, from locus place
% 1f50d@66,60,58 1f4cd@142,58,56
+ located
+ location
+ relocate | *re-*: đổi sang chỗ khác

# lev | 14 | lev, liev | nhẹ, nâng lên | lev, liev | levis, levare | Quả bóng bay lên. | 1f388@100,50,64<100,130
! Latin *levis* là nhẹ, *levare* là nâng lên. Nhẹ thì nâng được.
elevator | e-:lên + lev + -ator:vật | vật nâng người lên → thang máy
= Bước vào, bấm số 9, nó nâng bạn lên.
~ L. elevator: one who raises, from elevare: e out + levare to raise
% 1f6d7@80,60,70 >146,96,146,26
relieve | re-:lại + liev + -e | làm cho nhẹ lại → làm dịu
= Uống viên thuốc, cái đầu nhẹ hẳn.
~ L. relevare: re again + levare to raise, from levis light
% 1f915@50,60,52 1f48a@100,60,30 1f60c@152,60,52
+ relief | danh từ, v đổi thành f
+ relieved
relevant | re-:lên + lev + -ant:có tính | nâng vấn đề lên, giúp được cho nó → liên quan
= Đang tìm chìa khóa. “Trên bàn có gì đó sáng” thì giúp được. “Hôm nay thứ Ba” thì không.
~ F. relevant, from relever to raise again, relieve
% 1f511@50,60,46 1f517@100,60,40 1f6aa@154,60,56

# maj | 14 | maj, max, magn | lớn | maj, max, magn | magnus, major | Con voi cạnh con chuột. | _ 1f418@80,64,80 1f401@164,90,28
! Latin *magnus* là lớn, *major* lớn hơn, *maximus* lớn nhất.
major | maj + -or:hơn | lớn hơn → lớn, quan trọng
= Đường nhỏ đổ ra đường lớn. Đường lớn là *major road*.
~ L. major, comparative of magnus great
% |0,40,200,44,#8d89b8 -10,62,190,62,3,#ffffff |92,84,16,36,#8d89b8 1f69b@60,60,38 1f697@140,60,30
+ majority | phía đông người hơn
maximum | max + -imum:nhất | lớn nhất → tối đa
= Thang máy ghi: tối đa 8 người. Người thứ chín phải chờ.
~ L. maximum, from maximus: the greatest
% |30,64,24,40,#8fb1c9 |70,24,24,80,#d8412f |110,54,24,50,#8fb1c9 |150,72,24,32,#8fb1c9 >122,40,100,30
magnification | magn + -ification:làm cho | làm cho lớn lên → độ phóng đại
= Con kiến dưới kính to bằng con mèo.
~ from magnify: L. magnificare, magnus great + facere to make
% 1f41c@40,80,24 1f50d@80,64,56 >112,60,132,60 1f41c@166,56,64

# flu | 14 | flu | chảy | flu | fluere | Dòng nước chảy. | ~0,70,200 1f6f6@60,64,40<10,64 >110,96,170,96
! Latin *fluere* là chảy.
fluent | flu + -ent:có tính | trôi chảy như nước → lưu loát
= Nói không vấp, không dừng để tìm từ.
~ L. fluens, from fluere to flow
% 1f5e3@50,60,54 1f30a@130,64,60
influence | in-:vào + flu + -ence:sự | chảy vào trong → ảnh hưởng
= Người xưa tin có một dòng từ các vì sao chảy vào người và đổi vận mệnh.
~ F. influence, from L. influens: in in + fluere to flow
% 2b50@40,34,40 >64,46,110,68 1f9d1@142,74,50
+ flu | nói tắt của *influenza*, tiếng Ý: “ảnh hưởng” của các vì sao gây ra bệnh
fluctuate | fluct + -uate:làm | lên xuống như sóng → dao động
= Giá xăng tuần này lên, tuần sau xuống.
~ L. fluctuare, from fluctus wave, from fluere to flow
% t-fluct@100,60,92

# fus | 14 | fus | rót, đổ | fus | fundere, fusum | Rót nước từ bình ra. | 1fad7@70,50,60 1f4a7@128,66,26 1f375@128,96,34
! Latin *fundere*, *fusum* là rót. Đừng nhầm với *fundus* (đáy) trong *foundation*.
confuse | con-:chung + fus + -e | đổ chung lẫn vào nhau → làm lẫn lộn, bối rối
= Đổ muối và đường vào một lọ. Giờ không biết hạt nào là hạt nào.
~ L. confundere, confusus: con together + fundere to pour
% 1f9c2@40,40,40 1f36c@160,40,40 >60,54,86,72 >140,54,114,72 1f635@100,88,44
+ confused
+ confusing
+ confusion
refuse | re-:ngược lại + fus + -e | rót trả lại → từ chối
= Người ta rót trà mời, bạn đổ trả lại vào ấm.
~ F. refuser, probably from L. refundere: re back + fundere to pour
% 1f375@56,64,46 >86,60,118,60 1f645@154,60,54

# tect | 14 | tect | che | tect | tegere, tectum | Cái ô che mưa. | 1f327@100,24,40 2602@100,70,62
! Latin *tegere* là che, đậy.
protect | pro-:phía trước + tect | che ở phía trước → bảo vệ
= Mái che trước mặt, mưa không tới được người.
~ L. protegere: pro before + tegere to cover
% 1f525@36,60,44 1f6e1@96,60,56 1f476@158,66,46
+ protection
detect | de-:bỏ ra + tect | bỏ lớp che ra → phát hiện
= Nhấc tấm khăn lên: dưới đó có một con chuột.
~ L. detegere: de off + tegere to cover
% 1f401@110,86,36 1f9e3@110,40,48<110,80 1f50d@44,60,46
+ detective | người lật từng tấm che để tìm sự thật

# text | 14 | text | dệt | text | texere, textum | Khung dệt vải. | -20,30,180,30,4,#d8412f -20,54,180,54,4,#d8412f -20,78,180,78,4,#d8412f -40,16,40,104,4,#3b6fb6 -80,16,80,104,4,#3b6fb6 -120,16,120,104,4,#3b6fb6 -160,16,160,104,4,#3b6fb6
! Latin *texere* là dệt. Viết một đoạn văn cũng là dệt các chữ vào nhau.
text | text | chữ được dệt thành tấm → văn bản; nhắn tin
= Một chữ rời thì chưa nói gì. Dệt lại thì thành bài.
~ L. textus: texture, structure, from texere to weave
% 1f9f6@44,60,46 >74,60,102,60 1f4c4@142,60,58
+ textbook
context | con-:cùng + text | những thứ dệt liền xung quanh → ngữ cảnh
= Cắt một mảnh ra khỏi tấm vải thì không biết nó là hoa hay lá. Nhìn cả tấm mới rõ.
~ L. contextus: con together + texere to weave
% |20,20,160,84,#fdf6e3 1f33c@50,42,28 1f33f@100,36,28 1f33c@150,42,28 1f33f@50,84,28 1f33c@150,84,28 [80,54,40,40 2753@100,74,26
texture | text + -ure:sự | cách tấm vải được dệt → vân, độ nhám bề mặt
= Lụa thì trơn, vải bố thì ráp. Mặt nhựa cũng có vân lấy từ khuôn.
~ L. textura, from texere to weave
% t-texture@100,60,92

# camp | 14 | camp | cánh đồng | camp | campus | Cái lều trên cánh đồng. | _ 26fa@110,76,58 2600@40,30,34
! Latin *campus* là cánh đồng bằng phẳng.
camp | camp | dựng lều trên đồng → khu trại; cắm trại
= Quân La Mã tập trên cánh đồng rồi ngủ lại đó.
~ F. camp, from L. campus: field
% _ 26fa@60,76,50 1f525@116,84,32 26fa@164,76,50
+ camping
campaign | camp + -aign | quân kéo ra đồng → chiến dịch
= Mùa đông quân ở trong thành. Mùa xuân họ ra đồng đánh nhau: một *campaign*.
~ F. campagne, from L. Campania, from campus field
% _ 1f3f0@36,70,56 >70,76,104,76 1f6e1@130,76,36 1f6e1@166,76,36
campus | camp + -us | cánh đồng → khuôn viên trường
= Trường đại học có bãi cỏ rộng giữa các tòa nhà.
~ L. campus: a field
% _ 1f3eb@44,66,60 1f333@106,76,42 1f3db@160,68,56

# orig | 14 | ori | mọc lên | ori | oriri | Mặt trời mọc. | _ 1f31e@100,84,50<100,140 |0,104,200,16,#cfe3bf
! Latin *oriri* là mọc lên. Mặt trời mọc ở phía đông, nên *Orient* là phương Đông.
origin | ori + -gin | chỗ mọc lên → nguồn gốc
= Con sông này mọc lên từ đâu? Từ một khe nước nhỏ trên núi.
~ L. origo, originis, from oriri to rise
% 26f0@50,48,70 -66,58,110,84,5,#5aa6de -110,84,190,100,9,#5aa6de 1f4cd@66,36,30
+ original | có từ lúc mới mọc lên: bản đầu tiên
+ originally
orientation | ori + -entation:việc | việc quay mặt về phía mặt trời mọc để biết hướng → buổi định hướng
= Biết đâu là hướng đông thì không lạc. Ngày đầu đi làm, người ta chỉ cho bạn mọi thứ ở đâu.
~ ety: from orient, F. s'orienter: to face the east; L. oriens the rising sun, from oriri to rise
% 1f31e@156,70,46 |120,92,80,28,#cfe3bf 1f9ed@52,60,52 >84,64,122,64

# labor | 14 | labor | làm việc | labor | labor | Người công nhân làm việc. | _ 1f477@74,66,56 1faa8@140,80,44 26cf@110,40,38
! Latin *labor* là công việc nặng.
labor | labor | công việc nặng → lao động, nhân công
= Giá một chiếc bàn gồm tiền gỗ và tiền công. Tiền công là *labor*. Nước Anh viết *labour*.
~ OF. labour, from L. labor
% _ 1f477@56,64,58 1f9f1@128,84,38 1f9f1@166,84,38 1f9f1@146,58,38
laboratory | labor + -atory:nơi | nơi làm việc → phòng thí nghiệm
= Nhà hóa học làm việc ở đó cả ngày với ống nghiệm.
~ from L. laborare to work; Webster: shortened from elaboratory
% 1f9ea@50,60,50 1f52c@112,60,56 1f97c@166,62,44
+ lab
collaborate | col-:cùng + labor + -ate:làm | cùng làm việc → cộng tác
= Hai người khiêng cái tủ mà một người không khiêng nổi.
~ parts: col- (L. con together) + laborare to work
% _ 1f5c4@100,62,52 1f9d1@40,70,46 1f469@160,70,46

# strict | 15 | strict | siết chặt | strict | stringere, strictus | Sợi dây siết quanh cái hộp. | 1f4e6@100,62,64 -64,62,136,62,6,#d8412f -100,30,100,96,6,#d8412f >30,62,58,62 >170,62,142,62
! Latin *stringere* là siết, buộc chặt.
strict | strict | siết chặt → nghiêm khắc, nghiêm ngặt
= Giờ vào lớp là 7:00. 7:01 là đứng ngoài. Không nới chút nào.
~ L. strictus, from stringere to draw tight
% 1f9d1-200d-1f3eb@66,60,60 23f0@136,50,44 26d4@170,86,26
+ strictly
restrict | re-:lại + strict | siết lại → hạn chế
= Đường này cấm xe tải: cái cổng bị thắt nhỏ lại.
~ L. restringere: re back + stringere to draw tight
% |0,0,200,26,#8d89b8 |0,94,200,26,#8d89b8 >100,30,100,46 >100,90,100,74 1f69a@40,60,40 26d4@154,60,32
+ restriction
district | di-:tách ra + strict | vùng nằm trong tay một vị quan, bị giữ riêng ra → quận, khu vực
= Trên bản đồ thành phố, mỗi quận có một đường viền siết quanh.
~ LL. districtus, from L. distringere: dis- + stringere to draw tight
% 1f3d9@56,60,56 1f3d8@148,60,56 [22,24,68,74 [112,24,72,74

# trib | 15 | tribut | chia cho, giao cho | tribut | tribuere | Chia bánh cho từng người. | 1f355@100,34,46 >84,56,46,82 >100,60,100,84 >116,56,154,82 1f9d1@36,96,30 1f469@100,102,28 1f468@164,96,30
! Latin *tribuere* là chia phần, giao cho. Nó cùng họ với *tribus*, một bộ tộc La Mã: việc và thuế ngày xưa được chia theo từng bộ tộc.
contribute | con-:cùng + tribut + -e | cùng đưa phần của mình vào → đóng góp
= Mỗi nhà mang một món, thành cả bàn tiệc.
~ L. contribuere: con together + tribuere to grant
% 1f35a@36,30,34 1f957@164,30,34 1f34e@36,92,34 1f35e@164,92,34 >56,40,80,52 >144,40,120,52 >56,84,80,70 >144,84,120,70 1f37d@100,60,42
+ contribution
distribute | dis-:ra nhiều phía + tribut + -e | chia ra nhiều nơi → phân phối
= Một kho hàng, xe chở đi khắp nơi.
~ L. distribuere: dis- apart + tribuere to assign, give
% 1f3ed@100,60,48 >78,48,44,28 >122,48,156,28 >78,74,44,94 >122,74,156,94 1f3ea@26,22,30 1f3ea@174,22,30 1f3ea@26,96,30 1f3ea@174,96,30
+ distribution
tribe | trib + -e | một phần của dân La Mã → bộ tộc
= Dân La Mã đời đầu được chia thành các *tribus*.
~ L. tribus: a division of the Roman people
% _ 1f6d6@50,76,50 1f6d6@150,76,50 1f465@100,76,50

# tour | 15 | tour | quay một vòng | tour, tourn | tourner | Đi một vòng rồi về. | 1f3e0@100,34,40 >124,34,166,60 >160,72,110,96 >90,96,40,70 >36,60,74,36
! Tiếng Pháp *tour* là một vòng, *tourner* là quay. *Turn* của tiếng Anh cùng họ, đều từ Latin *tornare*: tiện trên máy tiện.
tour | tour | đi một vòng → chuyến tham quan
= Xe đón bạn ở khách sạn, chạy qua năm chỗ, rồi thả bạn về đúng khách sạn đó.
~ F. tour a turn, round; from tourner to turn
% 1f68c@52,60,54 1f3db@112,34,38 1f5fd@164,40,42 1f3f0@132,88,38
+ tourism
tournament | tourn + -ament:việc | việc quay ngựa đấu với nhau → giải đấu
= Hiệp sĩ cưỡi ngựa lao vào nhau, trượt qua, quay đầu lại đấu tiếp.
~ OF. torneiement: a turning or wheeling round
% _ 1f3c7@54,70,58 1f504@124,44,36 1f3c6@168,68,46

# ser | 15 | ser | nối, xếp hàng | ser, sert | serere, sertum | Các hạt được xâu thành chuỗi. | -10,60,190,60,4,#8d89b8 1f534@36,60,26 1f7e1@72,60,26 1f7e2@108,60,26 1f535@144,60,26
! Latin *serere* là nối, xâu lại với nhau. Khác *serv* (giữ, phục vụ).
series | ser + -ies | những thứ nối tiếp nhau → chuỗi, loạt
= Phim bộ: hết tập 1 tới tập 2.
~ L. series, from serere to join, bind together
% 1f4fa@34,60,38 1f4fa@78,60,38 1f4fa@122,60,38 1f4fa@166,60,38
insert | in-:vào + sert | xâu vào trong → đưa vào, lắp vào
= Đẩy thẻ vào máy ATM.
~ L. inserere: in in + serere to join
% |110,30,70,70,#5a7fb8 |110,58,34,8,#2b2850 1f4b3@50,62,50<10,62 >78,62,106,62
desert | de-:bỏ, tách + sert | bỏ mối nối, bỏ đi → rời bỏ; sa mạc
= Nơi mọi người đã bỏ đi, không còn ai: sa mạc. Trọng âm khác nhau: DEsert là sa mạc, deSERT là rời bỏ.
~ L. deserere: de- + serere to join together
% 1f3dc@100,60,80

# par | 15 | par | chuẩn bị, sắp sẵn | par | parare | Người đầu bếp bày sẵn nguyên liệu. | |20,84,160,10,#a8623c 1f52a@40,62,36 1f955@82,62,36 1f9c5@122,62,34 1f373@164,62,38
! Latin *parare* là làm cho sẵn sàng.
prepare | pre-:trước + par + -e | làm sẵn từ trước → chuẩn bị
@ /prɪˈper/ | chuẩn bị | Each of these words is a question waiting for you: prepare one true story for each. | Mỗi từ trong đó là một câu hỏi đang chờ bạn: hãy chuẩn bị một câu chuyện có thật cho mỗi từ. | 0
= Tối nay xếp ba lô cho chuyến đi sáng mai.
~ L. praeparare: prae before + parare to make ready
% 1f319@36,30,32 1f392@84,68,58 >120,68,144,68 1f305@170,60,46
+ prepared
+ preparation
separate | se-:riêng ra + par + -ate:làm | sắp riêng ra → tách ra; riêng rẽ
= Quần áo trắng một chậu, quần áo màu một chậu.
~ L. separare: se- aside + parare to make ready
% 1f9fa@50,72,48 1f9fa@150,72,48 26aa@50,36,24 1f534@150,36,24 -100,14,100,106,4,#8d89b8

# vinc | 15 | vinc, vict | thắng | vinc, vict | vincere, victum | Người thắng giơ cao chiếc cúp. | 1f3c6@100,60,80
! Latin *vincere* là thắng.
victory | vict + -ory | việc đã thắng → chiến thắng
= Hai ngón tay chữ V là chữ đầu của *victory*.
~ L. victoria, from vincere, victum to conquer
% 270c@60,60,60 1f3c6@140,60,58
convince | con-:hẳn + vinc + -e | thắng hẳn bằng lý lẽ → thuyết phục
= Bạn đưa hình, đưa số đo. Người kia hết cãi, gật đầu.
~ L. convincere: con- + vincere to conquer
% 1f4ca@44,60,48 >74,60,102,60 1f468@130,64,46 1f4a1@166,34,34
+ convinced
+ convincing

# test | 15 | test | làm chứng | test | testis | Nhân chứng giơ tay thề. | 1f64b@70,64,60 2696@148,60,54
! Latin *testis* là nhân chứng. Từ *test* (bài kiểm tra) lại đến từ một cái nồi nung thử vàng, không cùng nguồn.
protest | pro-:trước mọi người + test | nói rõ trước mọi người như một nhân chứng → phản đối
= Mọi người cầm bảng đứng trước cổng, nói to điều mình tin.
~ L. protestari: pro before + testari to be a witness
% 1faa7@44,56,50 1f4e2@104,56,46 270a@160,60,50
+ protester
contest | con-:cùng + test | gọi nhân chứng để đấu nhau ở tòa → cuộc thi
= Ban đầu là cuộc đấu lý lẽ trước tòa, sau thành mọi cuộc đấu.
~ L. contestari: con- + testari to be a witness; to bring an action
% 1f9d1@36,64,42 1f19a@100,60,40 1f469@164,64,42 1f3c5@100,22,26

# clin | 15 | clin, clim | nghiêng, ngả | clin, clim | clinare, klinein | Một tấm ván nghiêng. | -30,96,170,34,7,#a8623c 26bd@132,30,30<160,16 -30,100,176,100,4,#8d89b8
! Latin *clinare* và Hy Lạp *klinein* cùng họ, đều là nghiêng, ngả. *Lean* của tiếng Anh cũng cùng họ.
decline | de-:xuống + clin + -e | nghiêng xuống → giảm; từ chối
= Đường biểu đồ dốc xuống. Khi từ chối, người ta nghiêng mình tránh ra.
~ L. declinare: de- + clinare to incline; to turn aside
% 1f4c9@66,60,62 1f645@148,62,50
climate | clim + -ate | độ nghiêng của mặt đất so với mặt trời → khí hậu
= Người Hy Lạp chia Trái Đất theo độ nghiêng của nắng: nơi nắng đứng thì nóng, nơi nắng xiên thì lạnh.
~ L. clima, from Gr. klinein to lean, slope
% 1f30d@126,64,66 2600@36,40,40 >58,50,90,60
clinic | clin + -ic:thuộc về | nơi có giường để nằm → phòng khám
= *Kline* trong tiếng Hy Lạp là cái giường, vì ta ngả người lên đó.
~ Gr. klinikos, from kline bed, from klinein to lean, recline
% 1f6cf@70,68,56 1fa7a@140,56,50

# auct | 15 | auct, auth | làm tăng, tạo ra | auct, auth | augere, auctum | Con số tăng dần. | "10@36,78,22 "20@84,64,28 "50@144,50,40 >30,110,176,82
! Latin *augere* là làm tăng lên. *Auctor* là người làm cho một thứ lớn lên, sinh ra.
auction | auct + -ion:việc | việc trả giá tăng dần → bán đấu giá
= “Một triệu!” “Một triệu rưỡi!” “Hai triệu!”
~ L. auctio: an increasing, from augere to increase
% 1f5bc@44,60,50 "1@94,84,24 "2@124,70,30 "3@158,56,38 >86,104,178,74
author | auth + -or:người | người làm cho cuốn sách sinh ra → tác giả
= Trang giấy trắng. Người này viết, và có một câu chuyện.
~ L. auctor, from augere to increase, produce
% 270d@56,62,54 >88,60,114,60 1f4da@148,60,54
+ authority | *Auctor* nói thì người ta tin. Có quyền nói là *authority*.

# urg | 15 | urg | thúc, đẩy | urg | urgere | Người sau đẩy người trước. | _ 1f6b6@66,72,48<40,72 1f6b6@130,72,48 >84,60,110,60
! Latin *urgere* là đẩy, thúc.
urge | urg + -e | thúc tới → thúc giục
= “Đi khám đi, đi ngay hôm nay đi!”
~ L. urgere: to press, push
% 1f5e3@48,60,52 >82,60,110,60 1f3e5@150,60,58
urgent | urg + -ent:đang | đang thúc sau lưng → khẩn cấp
= Xe cứu thương hú còi: không chờ được.
~ L. urgens, from urgere
% 1f691@74,66,70 1f6a8@152,46,42 >116,86,184,86
+ urgency

# mand | 15 | mand | giao việc, ra lệnh | mand | mandare | Ông chủ đưa tờ lệnh. | 1f468-200d-1f4bc@44,62,54 1f4dc@104,56,42<60,56 1f9d1@164,62,50
! Latin *mandare* là giao vào tay, giao việc.
command | com-:hẳn + mand | giao hẳn việc phải làm → mệnh lệnh, chỉ huy
= “Tất cả, bước!” Cả hàng cùng bước.
~ OF. comander: L. com- + mandare to commit to, command
% 1f396@44,60,46 1f4e2@94,54,44 1f482@150,66,56
+ commander
demand | de-:hẳn + mand | bắt phải giao → đòi hỏi; nhu cầu
= Khách hỏi áo mưa suốt cả ngày mưa: *demand* cao.
~ F. demander, from L. demandare: de- + mandare to commit, order
% 1f44b@30,40,34 1f64b@80,68,44 1f64b@120,68,44 1f64b@160,68,44 2602@130,22,30

# spir | 15 | spir | thở | spir | spirare | Hơi thở bay ra. | 1f62e-200d-1f4a8@70,60,66 1f32c@146,60,54
! Latin *spirare* là thở. Người xưa coi hơi thở là thứ làm cho người ta sống.
inspire | in-:vào + spir + -e | thổi hơi vào trong → truyền cảm hứng
= Như có ai thổi vào người bạn một luồng khí. Bạn đứng dậy và làm.
~ L. inspirare: in in + spirare to breathe
% 1f32c@44,60,54 >78,60,106,60 1f9d1-200d-1f3a8@148,60,56
spirit | spir + -it | hơi thở của sự sống → tinh thần
= Người chết không còn thở. Thứ đã rời đi, người ta gọi là *spirit*.
~ L. spiritus: breath, from spirare to breathe
% 1f56f@60,64,54 1f54a@140,54,54
+ spiritual

# firm | 15 | firm | chắc | firm | firmus | Cái cọc đóng chắc xuống đất. | _ |90,40,20,70,#8a5a2b 1f528@136,30,46<150,4
! Latin *firmus* là chắc, vững.
firm | firm | chắc chắn → vững; công ty
= Chữ ký làm cho lời hứa thành chắc, tiếng Ý gọi chữ ký là *firma*. Tên ký dưới giấy tờ thành tên công ty.
~ L. firmus; the business sense from It. firma: a (confirming) signature
% 1f4dd@52,60,50 >82,60,106,60 1f3e2@148,58,64
+ firmly
confirm | con-:thêm + firm | làm cho chắc thêm → xác nhận
= Đã đặt phòng, khách sạn nhắn lại “OK”. Giờ thì chắc.
~ L. confirmare: con- + firmare to make firm
% 1f4c5@56,62,54 1f4f1@116,62,48 2705@168,58,40

# flect | 15 | flect, flex | uốn, bẻ | flect, flex | flectere, flexum | Một thanh thép bị uốn cong. | -20,90,80,40,7,#8d89b8 -80,40,120,40,7,#8d89b8 -120,40,180,90,7,#8d89b8 >100,8,100,32
! Latin *flectere* là uốn, làm đổi hướng.
reflect | re-:trở lại + flect | bẻ hướng quay trở lại → phản chiếu, phản ánh
= Tia sáng tới gương rồi bị bẻ ngược về mắt bạn.
~ L. reflectere: re back + flectere to bend
% |160,14,10,92,#8fb1c9 >30,24,154,58 >154,64,30,98
+ reflective
flexible | flex + -ible:có thể | uốn được → dẻo; linh hoạt
= Ống hút uốn cong mà không gãy. Người dễ đổi lịch cũng thế.
~ L. flexibilis, from flectere to bend
% 1f938@60,62,56 1f4c5@136,60,50 1f504@172,34,28

# mix | 15 | mix | trộn | mix | miscere, mixtum | Trộn hai màu. | 1f534@50,50,40 1f7e1@110,50,40 >62,72,76,92 >100,72,88,92 1f7e0@160,70,44
! Latin *miscere*, *mixtum* là trộn. Tiếng Anh cổ đã có từ gần giống từ trước.
mix | mix | trộn → trộn; (mix up) nhầm lẫn
= Bột, trứng, sữa vào một tô, quậy đều.
~ AS. miscan, influenced by L. miscere, mixtum to mix
% 1f95a@40,40,32 1f95b@80,36,32 1f963@132,68,64 >58,56,96,70
+ mixed
mixture | mix + -ture:kết quả | thứ đã trộn xong → hỗn hợp
= Bột bánh trong tô: không còn tách trứng ra được.
~ L. mixtura, from miscere to mix
% 1f963@100,60,76

# tail | 15 | tail | cắt | tail | tailler | Cái kéo cắt vải. | 2702@70,60,56 1f9e3@136,62,54
! Tiếng Pháp *tailler* là cắt. *Tailor*, người thợ may, là người cắt vải.
? Tail là “cái đuôi” mà? | *Tail* đứng một mình là đuôi, một từ tiếng Anh cổ khác hẳn.
detail | de-:nhỏ ra + tail | cắt nhỏ ra → chi tiết
= Nhìn cả chiếc xe thì dễ. Tách ra từng con ốc mới là *detail*.
~ F. détailler: to cut in pieces; dé- (L. de or dis-) + tailler to cut
% 1f697@46,60,54 >78,60,104,60 2699@124,34,28 1f529@154,44,26 2699@136,82,26 1f529@168,84,26
+ detailed
retail | re-:nữa + tail | cắt nữa ra miếng nhỏ mà bán → bán lẻ
= Cả tấm vải về cửa hàng, khách mua hai mét thì cắt hai mét.
~ OF. retailler: re- again + tailler to cut
% 1f4e6@44,60,54 >76,60,102,60 1f6cd@126,40,34 1f6cd@164,40,34 1f6cd@126,84,34 1f6cd@164,84,34

# vot | 15 | vot | thề, nguyện | vot | vovere, votum | Hai bàn tay chắp lại để nguyện. | 1f64f@70,60,60 1f56f@140,60,52
! Latin *vovere* là thề, nguyện. *Vow* (lời thề) cùng họ.
vote | vot + -e | điều mình nguyện, mong muốn → bỏ phiếu
= Bỏ lá phiếu vào thùng là nói ra điều mình muốn.
~ L. votum: a vow, wish, will, from vovere to vow
% 1f5f3@100,60,76
+ voting
devote | de-:hẳn + vot + -e | nguyện dành hẳn cho → cống hiến
= Bà ấy dành ba mươi năm cho một ngôi trường nhỏ.
~ L. devovere: de + vovere to vow
% 1f475@50,62,54 2764@100,50,34 1f3eb@152,62,56

# vest | 15 | vest | mặc áo | vest | vestis | Một chiếc áo vest. | 1f9ba@100,60,76
! Latin *vestis* là quần áo.
invest | in-:vào + vest | mặc áo mới cho đồng tiền → đầu tư
= Tiền mặt được “mặc áo khác”: thành căn nhà, thành máy móc, rồi sinh lời.
~ L. investire: in in + vestire to clothe
% 1f4b5@40,60,46 >68,60,94,60 1f3ed@130,60,48 1f4c8@176,40,34
+ investment
+ investor

# liber | 15 | liver | thả ra | liver, liber | liberare | Con chim bay khỏi lồng. | |20,30,64,70,#dff0f7 -36,30,36,100,3,#8d89b8 -52,30,52,100,3,#8d89b8 -68,30,68,100,3,#8d89b8 1f54a@150,50,54<54,66
! Latin *liberare* là thả tự do. Tượng Nữ thần Tự do tên là *Liberty*.
deliver | de-:ra khỏi tay + liver | thả ra khỏi tay mình, trao cho người khác → giao hàng
= Người giao hàng buông gói hàng ra, nó là của bạn.
~ LL. deliberare: de + L. liberare to set free
% 1f69a@50,66,56 1f4e6@112,60,40<60,60 1f932@164,72,46
+ delivery
+ deliverable | thứ phải giao ra khi xong việc

# nounc | 15 | nounc | báo tin | nounc, nunci | nuntiare | Chiếc loa đọc tờ tin. | 1f4e2@60,60,60 1f4dc@140,60,56
! Latin *nuntius* là người đưa tin.
announce | an-:tới + nounc + -e | báo tin tới mọi người → thông báo
= Loa ở ga: “Tàu số 5 sắp vào ga.”
~ L. annuntiare: ad to + nuntiare to report, from nuntius messenger
% 1f4e2@50,56,54 1f465@148,72,56 >84,52,114,60
+ announcement
pronounce | pro-:ra + nounc + -e | nói ra thành tiếng → phát âm
= Mở miệng, đưa từng âm ra ngoài.
~ L. pronunciare: pro forth + nuntiare to announce
% 1f444@60,62,54 1f4ac@136,48,62 "th@136,52,24

# oper | 15 | oper | làm việc | oper | opus, operis | Bàn tay điều khiển máy. | 1f579@66,60,56 1f3ed@146,60,58
! Latin *opus*, *operis* là công việc, tác phẩm.
operate | oper + -ate:làm | làm cho công việc chạy → vận hành; mổ
= Đứng máy, bấm nút, canh từng chu kỳ.
~ L. operari to work, from opus, operis work
% 1f477@50,66,54 >82,60,108,60 2699@144,60,60
+ operation
+ operator
opera | oper + -a | tác phẩm → nhạc kịch
= Hát, diễn, dàn nhạc: một tác phẩm gồm cả ba.
~ It. opera: work, composition, from L. opera work
% 1f3bb@44,60,48 1f3a4@100,60,48 1f3ad@156,60,50

# lys | 15 | lys | tháo rời | lys | lyein | Tháo chiếc đồng hồ ra từng phần. | 23f1@44,60,50 >74,60,100,60 2699@122,36,28 2699@154,46,26 1f529@128,82,24 1f529@162,84,24
! Tiếng Hy Lạp *lyein* là tháo, gỡ ra.
analysis | ana-:ra hết + lys + -is:việc | việc tháo ra hết → sự phân tích
= Muốn hiểu cái máy thì tháo ra từng phần mà xem.
~ ety: Gr. analysis, from analyein: ana up, throughout + lyein to unfasten
% 1f9ea@52,60,48 >82,60,108,60 1f4ca@146,60,56
+ analyze
+ analyst

# caus | 15 | caus, cus | lý do, việc kiện | caus, cus | causa | Ngón tay đẩy quân domino đầu tiên. | |60,40,14,64,#5a5588 |96,40,14,64,#5a5588 |132,40,14,64,#5a5588 1f449@30,58,40 _
! Latin *causa* là lý do; cũng là vụ kiện ở tòa.
cause | caus + -e | lý do → nguyên nhân; gây ra
= Nền ướt là lý do người ta trượt ngã.
~ L. causa: a reason
% 1f4a7@44,70,40 >72,60,104,60 1f938@146,62,54
accuse | ac-:tới + cus + -e | đưa ai tới vụ kiện → buộc tội
= “Chính anh ta lấy!”
~ L. accusare: ad to + causa cause, lawsuit
% 1f620@44,60,50 1f449@96,60,40 1f628@154,60,50
excuse | ex-:ra khỏi + cus + -e | đưa ra khỏi tội → tha lỗi; lý do bào chữa
= “Xe hỏng nên em tới trễ.” Lý do này đưa bạn ra khỏi lỗi.
~ L. excusare: ex out + causa cause
% 1f647@50,64,52 1f4ac@110,40,54 1f697@110,38,26 1f44c@164,66,42

# via | 16 | vi | đường | via, vi | via | Một con đường dài. | 1f6e3@100,62,80
! Latin *via* là con đường.
via | via | đi theo đường → qua, bằng cách qua
= Bay từ Hà Nội tới Paris, dừng ở Doha: *via Doha*.
~ L. via: way, road
% -24,84,100,40,4,#8d89b8 -100,40,176,84,4,#8d89b8 1f4cd@24,70,28 1f534@100,40,16 1f4cd@176,70,28 2708@62,40,34
previous | pre-:trước + vi + -ous:có tính | đi trước trên đường → trước đó
= Hai xe trên cùng một con đường. Xe đã đi qua trước là *previous*.
~ L. praevius: prae before + via way
% |0,66,200,34,#8d89b8 1f697@150,62,42 1f697@56,62,42 >176,30,194,30
+ previously
obvious | ob-:ngay trước + vi + -ous:có tính | nằm ngay giữa đường → hiển nhiên
= Tảng đá to nằm giữa đường: ai cũng thấy.
~ L. obvius: ob before + via way
% |70,0,60,120,#8d89b8 1faa8@100,54,54 1f440@100,102,30
+ obviously

# exter | 16 | extr | bên ngoài | extr, exter | exter, extra | Đứng bên ngoài hàng rào. | [20,24,90,80 1f465@64,64,46 1f9d1@156,64,46
! Latin *exter* là ở ngoài.
extra | extr + -a | ở ngoài số đã định → thêm
= Mua mười hai cái bánh, người bán cho thêm một cái ngoài hộp.
~ L. extra: outside, beyond, from exter
% [20,30,100,70 1f369@46,52,26 1f369@92,52,26 1f369@46,82,26 1f369@92,82,26 1f369@156,66,34 2795@134,34,20
extreme | extr + -eme:nhất | ở tận ngoài cùng → cực độ
= Tận cùng phía bắc của bản đồ: lạnh kinh khủng.
~ L. extremus: outermost, superlative of exter
% 1f321@36,58,54 1f976@94,60,50 1f43b-200d-2744@152,64,54
+ extremely

# typ | 16 | typ | dấu in, khuôn mẫu | typ | typos | Cái khuôn đập xuống để lại vết. | t-stamp@100,60,86
! Tiếng Hy Lạp *typos* là dấu để lại sau khi đập xuống. Cùng một khuôn thì in ra dấu giống nhau.
type | typ + -e | dấu in ra từ một khuôn → loại; gõ phím
= Máy đánh chữ đập từng con chữ xuống giấy.
~ L. typus, Gr. typos: the mark of a blow, impression, model
% 2328@66,72,60 >100,46,126,34 1f4c4@154,56,50
typical | typ + -ical:thuộc về | đúng như khuôn mẫu → điển hình
= Sáng cà phê vỉa hè, trưa cơm văn phòng: một ngày điển hình.
~ L. typicus, from Gr. typos model
% 2615@44,60,46 1f35a@102,60,46 1f319@158,60,42
+ typically
prototype | proto-:đầu tiên + typ + -e | cái mẫu đầu tiên → nguyên mẫu
= Bản làm thử trước khi mở khuôn hàng loạt.
~ Gr. prototypos: protos first + typos type, model
% 1f947@44,30,34 1f697@66,70,56 >104,66,126,66 1f697@144,44,26 1f697@176,44,26 1f697@144,88,26 1f697@176,88,26

# vant | 16 | vanc, vant | phía trước | vanc, vant | ab ante | Người chạy vượt lên trước. | _ 1f3c3@140,72,48<60,72 1f3c3@50,72,48
! Tiếng Pháp *avant* là phía trước, từ Latin *ab ante*. Chữ d trong *advance* do người ta viết thêm nhầm.
advance | ad:(viết thêm nhầm) + vanc + -e | ra phía trước → tiến lên; sự tiến bộ
= Quân cờ đi thêm một ô.
~ F. avancer, from L. ab from + ante before; the d was added by mistake
% 265f@70,66,46<30,66 >96,66,150,66 1f3c1@176,60,34
+ advanced
advantage | ad:(viết thêm nhầm) + vant + -age:sự | sự đứng phía trước → lợi thế
= Chạy đua mà bạn được đứng trước mười mét.
~ F. avantage, from avant before
% _ 1f3c3@136,72,48 1f3c3@44,72,48 -90,20,90,104,3,#d8412f 1f44d@172,34,32
+ disadvantage

# cruc | 16 | cruc, cross | dấu chéo, thập giá | cruc, cross, cruis | crux, crucis | Hai con đường cắt nhau. | |0,48,200,26,#8d89b8 |86,0,28,120,#8d89b8
! Latin *crux*, *crucis* là cây thập giá, hình chữ thập.
cross | cross | vạch cắt ngang → băng qua
= Đi ngang qua đường thì lối đi của bạn và con đường thành hình chữ thập.
~ OF. crois, from L. crux
% |0,40,200,44,#8d89b8 1f6b6@100,34,40<100,96 >140,100,140,22
crucial | cruc + -ial:thuộc về | ở ngay ngã tư, phải chọn đường → then chốt
= Tới ngã tư: rẽ đúng thì tới nơi, rẽ sai thì lạc.
~ F. crucial, from L. crux, crucis cross
% |0,52,200,24,#8d89b8 |88,0,24,120,#8d89b8 2753@100,64,40
cruise | cruis + -e | chạy ngang dọc trên biển → đi du ngoạn bằng tàu
= Tàu không vội tới đâu cả, chạy qua chạy lại giữa các đảo.
~ D. kruisen: to move crosswise or in a zigzag, from kruis cross
% ~0,70,200 1f6f3@76,58,62 1f3dd@166,62,42

# glob | 16 | glob | quả cầu | glob | globus | Quả địa cầu. | 1f30f@100,60,84
! Latin *globus* là quả cầu, khối tròn.
globe | glob + -e | quả cầu → địa cầu
= Trái Đất thu nhỏ, đặt trên bàn, xoay được.
~ L. globus: a ball
% 1f310@66,60,60 1f30d@140,60,58
global | glob + -al:thuộc về | thuộc cả quả cầu → toàn cầu
= Một mẫu điện thoại bán ở mọi nước.
~ from globe, L. globus
% 1f30d@100,60,66 1f4f1@30,30,26 1f4f1@170,30,26 1f4f1@30,92,26 1f4f1@170,92,26
+ globalization

# insul | 16 | insul, isol | hòn đảo | insul, isol | insula | Hòn đảo giữa biển. | ~0,70,200 1f3dd@100,56,70
! Latin *insula* là hòn đảo; tiếng Ý là *isola*. Đảo thì tách riêng khỏi mọi thứ.
insulation | insul + -ation:việc | làm cho thành đảo, không cho gì truyền qua → cách nhiệt, cách điện
= Lớp xốp quanh ống: hơi nóng ở trong không ra được, như có biển bao quanh.
~ from insulate: L. insulatus, from insula island
% t-insul@100,60,90
isolate | isol + -ate:làm | làm thành đảo → cách ly
= Người bệnh ở riêng một phòng.
~ It. isolare, from isola island, L. insula
% [66,20,70,84 1f912@100,62,46 1f465@28,64,38 1f465@172,64,38
+ isolated

# corp | 16 | corp | thân thể | corp | corpus | Một thân người. | 1f9cd@100,60,88
! Latin *corpus* là thân thể.
corporate | corp + -orate | được gộp thành một thân thể → (thuộc) công ty
= Trăm người ký tên chung thành một “người” trước pháp luật: đó là công ty.
~ L. corporare to shape into a body, from corpus body
% 1f465@40,40,36 1f465@40,84,36 >66,60,96,60 1f3e2@142,58,66
+ corporation
incorporate | in-:vào + corp + -orate | đưa vào trong thân → kết hợp, đưa vào
= Ý kiến của khách được đưa vào bản vẽ mới.
~ L. incorporare: in in + corporare to make into a body
% 1f4a1@40,56,42<20,30 >66,58,96,58 1f4d0@136,60,58

# domin | 16 | dom, domin | nhà, ông chủ | dom, domin | domus, dominus | Ngôi nhà và người chủ. | _ 1f3e0@80,64,74 1f468@148,74,46
! Latin *domus* là nhà. *Dominus* là chủ của ngôi nhà đó.
domestic | dom + -estic:thuộc về | thuộc về trong nhà → gia đình; trong nước
= Bay từ Hà Nội vào Đà Nẵng: vẫn trong “nhà mình”.
~ L. domesticus, from domus house
% 1f3e0@60,62,60 1f6eb@136,48,50 1f408@150,92,32
dominate | domin + -ate:làm | làm ông chủ → chi phối, thống trị
= Một cây to che hết nắng, các cây nhỏ phải chịu.
~ L. dominari, from dominus master, lord
% _ 1f333@100,52,92 1f331@28,90,28 1f331@172,90,28
+ dominant

# civ | 16 | civ, cit | người dân | civ, cit | civis | Người dân cầm thẻ. | 1f9d1@66,62,54 1faaa@138,62,50
! Latin *civis* là người dân của một thành phố. *City* cùng họ.
civil | civ + -il:thuộc về | thuộc về người dân, không phải quân đội → dân sự
= Áo sơ mi, không phải quân phục.
~ L. civilis, from civis citizen
% 1f468@48,62,48 2705@48,102,22 1f482@148,60,52 274c@148,102,22
+ civilization | cách sống của người ở thành phố: có luật, có chữ viết
citizen | cit + -izen:người | người của thành phố → công dân
= Có quyền bầu cử, có nghĩa vụ đóng thuế.
~ OF. citeain, from cité city, from L. civis
% 1f3d9@66,56,66 1f9d1@136,66,46 1f5f3@172,80,34

# polit | 16 | polit, polic | thành phố, việc nước | polit, polic | polis | Tòa nhà chung giữa các ngôi nhà. | _ 1f3db@100,58,64 1f3e0@36,78,40 1f3e0@164,78,40
! Tiếng Hy Lạp *polis* là thành phố, cũng là một nước nhỏ. Việc chung của thành phố là chính trị.
political | polit + -ical:thuộc về | thuộc về việc của thành phố → (thuộc) chính trị
= Xây cầu hay xây trường trước? Đó là chuyện của cả thành phố.
~ from politic: L. politicus, Gr. politikos, from polis city
% 1f309@48,60,50 2753@100,60,30 1f3eb@152,60,50
+ politics
+ politician
policy | polic + -y | cách điều hành việc chung → chính sách
= Quy định của cửa hàng: đổi trả trong 7 ngày.
~ L. politia, Gr. politeia: government, from polis city
% 1f4dc@62,60,58 "7_ngày@142,56,28 1f504@142,88,30

# merc | 16 | merc, mark | hàng hóa, buôn bán | merc, mark | merx, mercari | Một cửa hàng. | 1f3ea@100,60,80
! Latin *merx*, *mercis* là hàng hóa. *Mercari* là buôn bán.
market | mark + -et | chỗ buôn bán → chợ, thị trường; tiếp thị
= Sáng sớm, rau cá bày hai bên đường.
~ L. mercatus: trade, market place, from merx, mercis wares
% 1f96c@36,72,40 1f41f@80,72,40 1f34a@124,72,40 1f5e3@168,60,40 |14,94,172,8,#a8623c
+ marketing
commercial | com-:cùng + merc + -ial:thuộc về | thuộc về việc cùng mua bán → (thuộc) thương mại
= Vẽ tranh để treo trong phòng thì không phải. Vẽ để bán thì là *commercial*.
~ from commerce: L. com together + merx, mercis merchandise
% 1f5bc@50,60,52 >80,60,106,60 1f4b5@146,60,52

# econ | 16 | econ | việc nhà | econ | oikos | Ngôi nhà và cuốn sổ chi tiêu. | 1f3e0@60,58,60 1f4d2@132,64,50
! Tiếng Hy Lạp *oikos* là nhà, *nomos* là quy tắc. Ghép lại là cách quản lý việc nhà.
economy | econ + -omy | cách quản việc nhà → nền kinh tế
= Tiền vào bao nhiêu, tiêu gì trước? Một nước cũng phải tính như một nhà.
~ Gr. oikonomia: oikos house + nomos rule, law
% 1f3e0@44,60,48 >74,60,100,60 1f3d9@142,58,64
+ economic
+ economics
+ economist

# mechan | 16 | mechan, machin | máy | mechan, machin | mechane | Các bánh răng khớp nhau. | 2699@72,62,56 2699@124,44,44
! Tiếng Hy Lạp *mechane* là cái máy, cách khéo để làm việc. Qua Latin thành *machina*.
mechanic | mechan + -ic:người | người lo về máy → thợ máy
= Tay dính dầu, nằm dưới gầm xe.
~ Gr. mechanikos, from mechane a machine
% 1f697@84,46,66 1f9d1-200d-1f527@84,96,40 1f527@156,66,46
+ mechanical
mechanism | mechan + -ism | cách các phần của máy làm việc cùng nhau → cơ cấu; cơ chế
= Xoay tay nắm, chốt cửa thụt vào.
~ from mechanic, Gr. mechane a machine
% 1f6aa@48,60,58 2699@112,52,40 2699@142,78,36 >172,60,190,60
machining | machin + -ing:việc làm đó | việc làm bằng máy → gia công cơ khí
= Phôi quay, dao cắt từng lớp mỏng.
~ from machine: L. machina, Gr. mechane
% t-lathe@100,60,92

# journ | 16 | journ | ngày | journ | diurnus | Tờ lịch của một ngày. | 1f4c5@100,60,76
! Latin *diurnus* là thuộc về một ngày. Tiếng Pháp *jour* là ngày, như trong *bonjour*.
journal | journ + -al:thuộc về | sổ ghi từng ngày → nhật ký; tạp chí chuyên ngành
= Mỗi ngày một trang.
~ F. journal, from L. diurnalis: belonging to the day, from dies day
% 1f4d3@66,60,58 1f4c5@136,60,48
journalist | journ + -alist:người | người viết báo ra hằng ngày → nhà báo
= Chuyện hôm nay phải có trên báo sáng mai.
~ F. journaliste, from journal
% 1f3a4@48,60,44 1f9d1@98,64,46 1f4f0@154,60,52
+ journalism

# liter | 16 | liter | chữ | liter | littera | Những con chữ. | "a@50,76,50 "b@100,76,50 "c@150,76,50
! Latin *littera* là chữ cái. *Letter* cùng họ.
literature | liter + -ature:sự | những thứ viết bằng chữ → văn học
= Thơ, truyện, kịch: tất cả đều làm từ chữ.
~ L. litteratura, from littera letter
% 1f4da@66,60,58 1fab6@140,56,54
+ literary
literally | liter + -ally:một cách | theo đúng từng chữ → theo nghĩa đen
= “Mưa như trút nước” thì không có ai trút cả. Hiểu đúng từng chữ là *literally*.
~ from literal: L. litteralis, from littera letter
% 1f327@60,56,56 1f4d6@142,58,54

# lumin | 16 | lumin, lustr | ánh sáng | lumin, lustr | lumen, lustrare | Ngọn đèn chiếu sáng. | 1f526@60,64,56 1f4a1@142,56,54
! Latin *lumen* là ánh sáng, *lustrare* là chiếu sáng. Cả hai cùng họ với *lux*.
illumination | il-:vào + lumin + -ation:việc | việc rọi sáng vào → sự chiếu sáng
= Bật đèn vòng dưới ống kính máy đo thì mép chi tiết mới hiện rõ.
~ L. illuminatio, from illuminare: in + lumen, luminis light
% 1f4a1@100,28,40 -80,50,40,104,4,#f1c84b -120,50,160,104,4,#f1c84b -100,54,100,104,4,#f1c84b |50,100,100,8,#8d89b8
illustrate | il-:vào + lustr + -ate:làm | rọi sáng vào cho rõ → minh họa
= Đọc mãi chưa hiểu. Có hình vẽ thì sáng ra.
~ L. illustrare: in + lustrare to make bright
% 1f4d6@56,62,54 1f5bc@130,62,54 1f4a1@172,28,28
+ illustration

# temp | 16 | tempor | thời gian | tempor | tempus, temporis | Đồng hồ cát chảy. | 23f3@100,60,76
! Latin *tempus*, *temporis* là thời gian. Đừng nhầm với *temperature*.
temporary | tempor + -ary:thuộc về | chỉ thuộc về một quãng thời gian → tạm thời
= Căn lều dựng cho ba ngày hội rồi dỡ.
~ L. temporarius, from tempus, temporis time
% _ 26fa@66,72,52 23f3@136,60,48
+ temporarily
contemporary | con-:cùng + tempor + -ary:thuộc về | cùng một thời → đương đại, cùng thời
= Hai họa sĩ sống cùng một thời, uống cà phê cùng quán.
~ con- together + L. temporarius, from tempus time
% 1f9d1-200d-1f3a8@50,62,48 1f9d1-200d-1f3a8@150,62,48 1f570@100,56,42

# summ | 16 | sum | cao nhất; tổng | sum | summus | Con số tổng trên cùng. | "2@50,96,24 "3@100,96,24 "5@150,96,24 "10@100,46,44,#2f8a63 >100,74,100,54
! Latin *summus* là cao nhất. Người La Mã cộng từ dưới lên và viết tổng ở trên cùng. *Summit* là đỉnh núi.
sum | sum | con số ở trên cùng → tổng; khoản tiền
= 2 + 3 + 5 = 10. Số 10 là *sum*.
~ L. summa, from summus highest
% "2+3+5@70,70,34 "=10@154,70,36,#2f8a63
summary | sum + -mary | phần gộp lại → bản tóm tắt
= Cuốn sách ba trăm trang, kể lại trong năm câu.
~ L. summarium, from summa sum
% 1f4da@54,60,56 >88,60,114,60 1f4c4@150,60,46
+ summarize

# imag | 16 | imag | hình | imag | imago | Hình trong gương. | 1f9d1@52,62,46 1fa9e@134,60,72 1f9d1@132,54,32
! Latin *imago* là hình giống như thật, cùng họ với *imitate* (bắt chước).
image | imag + -e | hình giống vật thật → hình ảnh
= Bạn và hình của bạn trong gương.
~ L. imago, from the root of imitari to imitate
% 1f5bc@66,60,58 1f4f7@142,60,54
imagination | imag + -ination:việc | việc tạo hình trong đầu → trí tưởng tượng
= Nhắm mắt, thấy con voi màu hồng.
~ L. imaginatio, from imago image
% 1f60c@50,72,48 1f4ad@126,48,82 1f418@126,40,38
imaginary | imag + -inary:thuộc về | chỉ là hình trong đầu → không có thật
= Người bạn mà chỉ đứa trẻ nhìn thấy.
~ L. imaginarius, from imago image
% 1f9d2@52,68,48 [100,20,70,86 1f47b@136,62,46

# viv | 17 | viv, vit | sống | viv, vit | vivere, vita | Mầm cây mọc trên đá. | 1faa8@100,86,60 1f331@100,46,48
! Latin *vivere* là sống, *vita* là sự sống.
survive | sur-:vượt qua + viv + -e | sống vượt qua → sống sót
= Cơn bão quét qua. Sáng ra, cái cây vẫn đứng.
~ F. survivre, L. supervivere: super over + vivere to live
% _ 1f32a@44,54,60 >80,60,106,60 1f334@148,64,68
+ survival
+ survivor
vital | vit + -al:thuộc về | thuộc về sự sống → cực kỳ quan trọng
= Tim ngừng là chết. Cái gì thiếu là hỏng hết thì gọi là *vital*.
~ L. vitalis, from vita life
% 1fac0@66,60,58 1f493@140,60,48
vitamin | vit + -amin | chất amin của sự sống → vitamin
= Năm 1912, người đặt tên tưởng chất này là *amine*. Sau biết không phải, nhưng tên thì giữ lại.
~ ety: L. vita life + amine; coined in 1912
% 1f34a@50,60,46 1f955@102,60,46 1f48a@154,60,42

# equ | 17 | equ | bằng nhau | equ | aequus | Cái cân thăng bằng. | t-equil@100,60,88
! Latin *aequus* là bằng, phẳng.
equal | equ + -al:có tính | bằng → bằng nhau
= Hai miếng bánh to như nhau, không ai tị.
~ L. aequalis, from aequus even, equal
% 1f370@44,60,48 "=@100,72,44 1f370@156,60,48
+ equally
adequate | ad-:tới + equ + -ate | tới mức bằng với cái cần → đủ
= Cần mười cái ghế, có đúng mười cái.
~ L. adaequare: ad to + aequare to make equal, aequus equal
% |40,40,40,64,#8fb1c9 |120,40,40,64,#2f8a63 -24,40,176,40,3,#d8412f 2705@140,20,26
+ adequately
equilibrium | equ + -ilibrium | cân (libra) bằng nhau → trạng thái cân bằng
= Hai đứa trẻ nặng bằng nhau ngồi bập bênh.
~ L. aequilibrium: aequus equal + libra balance
% |94,74,12,30,#8a5a2b -24,72,176,72,7,#a8623c 1f467@36,46,38 1f466@164,46,38

# medic | 17 | medic | chữa bệnh | medic | medicus | Bác sĩ khám bệnh. | 1f9d1-200d-2695@70,60,60 1fa7a@146,60,46
! Latin *medicus* là thầy thuốc. Khác *medi* (ở giữa).
medical | medic + -al:thuộc về | thuộc về chữa bệnh → (thuộc) y khoa
= Trường y, giấy khám bệnh, dụng cụ y tế.
~ LL. medicalis, from L. medicus: belonging to healing
% 1f3e5@60,58,58 1f489@132,60,46 1fa7b@172,60,30
medicine | medic + -ine | thứ để chữa bệnh → thuốc; y học
= Mỗi ngày hai viên sau khi ăn.
~ L. medicina, from medicus, from mederi to heal
% 1f48a@66,60,48 1f9f4@130,58,54
+ medication

# thes | 17 | thes, them | đặt xuống | thes, them | tithenai | Đặt viên gạch xuống. | _ 1f9f1@100,84,44<100,24 >150,30,150,80
! Tiếng Hy Lạp *thesis* là việc đặt xuống. Bạn đặt một ý lên bàn để bảo vệ nó.
thesis | thes + -is | điều được đặt ra → luận văn, luận điểm
= Bạn đặt ra một ý, rồi viết trăm trang để bảo vệ nó.
~ ety: Gr. thesis: a setting down, a placing; later a proposition
% 1f4d5@66,62,56 1f393@140,54,56
hypothesis | hypo-:bên dưới + thes + -is | điều đặt ở dưới làm nền để thử → giả thuyết
= “Nếu cây chết vì thiếu nắng…” Đặt câu này xuống trước, rồi làm thí nghiệm bên trên.
~ Gr. hypothesis: hypo under + thesis a placing
% |50,84,100,20,#8d89b8 "Nếu…@100,100,16,#ffffff 1f9ea@100,52,50
theme | them + -e | điều được đặt ra để nói → chủ đề
= Tiệc sinh nhật đặt chủ đề “biển”: cái gì cũng xanh.
~ L. thema, Gr. thema: something laid down
% 1f382@50,62,46 1f420@106,40,34 1f41a@106,84,32 1f30a@158,60,46

# theor | 17 | theor | ngắm nhìn | theor | theorein | Đôi mắt ngắm bầu trời. | 1f440@64,60,56 1f30c@142,60,58
! Tiếng Hy Lạp *theoros* là khán giả, người ngắm nhìn. *Theater* (nhà hát) cùng họ. Khác *thesis* (đặt ra).
theory | theor + -y | điều thấy được khi ngắm kỹ và nghĩ → lý thuyết
= Ngồi xem quả táo rơi, nghĩ mãi, rồi hiểu vì sao.
~ ety: Gr. theoria: a looking at, contemplation, from theorein to look at
% _ 1f333@136,56,76 1f34e@150,86,20<150,40 1f9d1@50,78,42 1f4ad@74,34,40
+ theoretical

# celebr | 17 | celebr | đông người tới, nổi tiếng | celebr | celeber | Đám đông tụ tập ăn mừng. | 1f389@44,50,48 1f465@100,72,50 1f389@156,50,48
! Latin *celeber* là nơi đông người tới, rồi thành “nổi tiếng”.
celebrate | celebr + -ate:làm | tụ họp đông → ăn mừng
= Bánh kem, nến, bạn bè đầy nhà.
~ L. celebrare: to frequent, to celebrate, from celeber famous
% 1f382@60,64,56 1f973@136,60,54
+ celebration
celebrity | celebr + -ity:sự | sự được nhiều người vây quanh → người nổi tiếng
= Vừa bước xuống xe đã có trăm người chụp hình.
~ L. celebritas, from celeber famous
% 1f929@100,64,54 1f4f8@36,60,40 1f4f8@164,60,40 2b50@100,20,26

# phan | 17 | pha, phe, phan | hiện ra | pha, phe, phan | phainein | Mặt trăng hiện dần. | 1f311@30,60,38 1f319@76,60,38 1f313@122,60,38 1f315@168,60,38
! Tiếng Hy Lạp *phainein* là làm cho hiện ra, cho thấy.
phase | pha + -se | một dáng hiện ra của mặt trăng → giai đoạn
= Trăng non, trăng khuyết, trăng tròn: mỗi dáng là một *phase*.
~ NL. phasis, Gr. phasis, from phainein to make appear
% 1f319@40,60,44 1f313@100,60,44 1f315@160,60,44
phenomenon | phe + -nomenon | điều hiện ra trước mắt → hiện tượng
= Cầu vồng hiện ra sau mưa. Số nhiều là *phenomena*.
~ Gr. phainomenon, from phainesthai to appear
% 1f327@40,40,42 1f308@122,60,80
emphasis | em-:trong + pha + -sis | cho thấy rõ ngay trong lời nói → sự nhấn mạnh
= “Tôi đã nói là NGÀY MAI!”
~ Gr. emphasis: en in + phainein to show
% "ngày@52,70,20 "MAI!@128,76,46,#d8412f
+ emphasize
fantasy | fan + -tasy | hình hiện ra trong đầu → điều tưởng tượng
= Bé cưỡi rồng bay qua mái nhà. Chữ ph ở đây viết thành f.
~ Gr. phantasia, from phainein to show; the same word as fancy
% 1f9d2@44,78,42 1f4ad@124,48,84 1f409@124,42,46

# techn | 17 | techn | tay nghề | techn | tekhne | Đôi tay khéo léo. | 1f932@66,64,54 1f3fa@138,58,56
! Tiếng Hy Lạp *tekhne* là tay nghề, sự khéo.
technical | techn + -ical:thuộc về | thuộc về tay nghề → (thuộc) kỹ thuật
= Bản vẽ này chỉ người trong nghề mới đọc được.
~ Gr. tekhnikos, from tekhne art, skill
% 1f4d0@60,60,52 1f9fe@138,60,50
technique | techn + -ique | cách làm khéo của người trong nghề → kỹ thuật, cách làm
= Cùng con dao, người đầu bếp thái mỏng tang.
~ F. technique, from Gr. tekhne art, skill
% 1f468-200d-1f373@52,62,54 1f52a@112,60,40 1f955@162,64,44
+ technician | người có tay nghề kỹ thuật

# terror | 17 | terr | làm khiếp sợ | terr | terrere | Khuôn mặt khiếp sợ. | 1f631@100,60,76
! Latin *terrere* là làm cho sợ. Khác *terra* (đất).
terror | terr + -or:sự | sự khiếp sợ → nỗi kinh hoàng
= Tiếng nổ giữa đêm, tim như ngừng đập.
~ L. terror, akin to terrere to frighten
% 1f311@40,30,30 1f4a5@66,72,48 1f631@144,62,54
+ terrorism
+ terrorist
terribly | terr + -ibly:một cách | một cách đáng sợ → vô cùng; tệ hại
= Ban đầu là “sợ lắm”. Giờ nói *terribly sorry* chỉ là “rất xin lỗi”.
~ from terrible: L. terribilis, from terrere to frighten
% 1f647@66,64,56 1f4ac@138,44,54

# cred | 17 | cred | tin | cred | credere | Hai người bắt tay tin nhau. | 1f91d@100,60,76
! Latin *credere* là tin.
credit | cred + -it | tin ai đó sẽ trả → tín dụng; công lao
= Quán quen cho bạn ăn trước, cuối tháng trả. Họ tin bạn.
~ L. creditum: a loan, from credere to trust, believe
% 1f4b3@66,60,54 1f91d@142,60,54
incredible | in-:không + cred + -ible:có thể | không thể tin được → khó tin
= Cá mà leo cây.
~ L. incredibilis: in not + credere to believe
% _ 1f333@72,60,74 1f41f@72,40,34 1f632@150,64,48
+ incredibly

# fall | 17 | fail | đánh lừa, hụt | fail | fallere | Bước hụt chân. | |0,70,70,50,#8a5a3a |130,70,70,50,#8a5a3a 1f938@100,60,40<60,40
! Latin *fallere* là đánh lừa, làm hụt. *False* (sai, giả) và *fault* (lỗi) cùng họ.
fail | fail | bị hụt → thất bại; trượt
= Nhảy qua hố mà hụt.
~ F. faillir, from L. fallere to deceive
% 1f4c4@62,60,52 "2/10@138,58,30,#d8412f 1f61e@138,90,34
+ failed
+ failure

# ident | 17 | ident | giống hệt, chính nó | ident | idem | Hai người sinh đôi. | 1f467@66,62,56 1f467@134,62,56
! Latin *idem* là “chính cái đó”, giống hệt.
identical | ident + -ical:có tính | giống hệt → giống hệt nhau
= Hai chị em sinh đôi, mẹ còn nhầm.
~ F. identique, from LL. identitas, L. idem the same
% 1f467@50,60,50 "=@100,72,40 1f467@150,60,50
identity | ident + -ity:sự | sự là chính mình → danh tính
= Mười năm trước, bây giờ, vẫn là người đó. Tấm thẻ căn cước nói điều ấy.
~ LL. identitas, from L. idem the same
% 1faaa@100,60,72
identify | ident + -ify:làm cho | thấy đúng là người đó → xác định, nhận diện
= Nhìn vân tay, biết đúng là ai.
~ F. identifier, from the source of identity: L. idem the same
% 1f50d@66,60,56 1f9d1@136,62,50

# pari | 17 | par | ngang nhau | par | par | Hai cột cao bằng nhau. | |60,40,30,64,#3b6fb6 |110,40,30,64,#c4483b -40,40,160,40,3,#8d89b8 _
! Latin *par* là ngang, bằng. *Pair* (một đôi) cùng họ. Khác *parare* (chuẩn bị).
compare | com-:cùng nhau + par + -e | đặt cạnh nhau xem có ngang không → so sánh
@ /kəmˈper/ | so sánh | Could you share your measurement method so that we can compare? | Ông có thể chia sẻ phương pháp đo của ông để chúng tôi so sánh không? | 0
= Hai đứa trẻ đứng sát lưng xem ai cao hơn.
~ L. comparare: com together + par equal
% _ 1f466@80,78,46 1f467@122,70,60 -60,40,150,40,3,#d8412f
+ comparison
+ comparative
+ comparator | máy so hình chi tiết với hình mẫu trên màn chiếu

# preci | 17 | preci, prais | giá | preci, prais | pretium | Cái nhãn giá. | 1f3f7@100,60,72
! Latin *pretium* là giá. *Price* cùng họ.
precious | preci + -ous:có tính | có giá cao → quý giá
= Nước giữa sa mạc quý hơn vàng.
~ L. pretiosus, from pretium price, worth
% 1f3dc@52,62,58 1f4a7@128,58,40 1f48e@170,60,34
appreciate | ap-:tới + preci + -ate:làm | định đúng giá → đánh giá cao, biết ơn
= Bạn thấy hết công sức người ta bỏ ra, và nói cảm ơn.
~ L. appretiare: ad to + pretium price
% 1f381@50,62,48 1f64f@106,60,48 2764@156,56,38
appraiser | ap-:tới + prais + -er:người | người định giá → người đo (trong Gage R&R)
= Trong GR&R, ba người cùng đo một chi tiết rồi nói ra giá trị của nó.
~ from appraise, from the source of appreciate: L. ad to + pretium price
% 1f9d1@30,46,34 1f469@30,94,34 >56,60,84,60 t-caliper@128,60,80

# sci | 17 | sci | biết | sci | scire | Cuốn sách và bộ não. | 1f4d6@66,66,56 1f9e0@140,56,52
! Latin *scire* là biết. *Scientia* là sự hiểu biết: *science*.
scientific | sci + -entific:làm ra | làm ra hiểu biết → (thuộc) khoa học
= Đo, ghi lại, làm lại lần nữa, rồi mới kết luận.
~ F. scientifique: L. scientia knowledge (from scire to know) + facere to make
% 1f52c@66,60,58 1f4dd@142,60,50
conscious | con-:cùng + sci + -ous:có tính | đang biết → tỉnh táo, có ý thức
= Bác sĩ hỏi: “Anh có biết mình đang ở đâu không?” Biết là đang tỉnh.
~ L. conscius: con- + scire to know
% 1f6cf@66,72,58 1f441@140,56,50
+ unconscious

# simil | 17 | simil, simul | giống | simil, simul | similis | Hai chiếc lá gần giống nhau. | 1f343@60,60,56 1f343@140,60,56
! Latin *similis* là giống. *Same* của tiếng Anh cùng họ xa.
similar | simil + -ar:có tính | giống → tương tự
@ /ˈsɪmələr/ | giống, tương tự | His curve looked very similar to the old one. | Đường cong của anh trông rất giống đường cong cũ. | 0
= Quả cam và quả quýt: gần giống nhau, không phải một.
~ F. similaire, from L. similis like
% 1f34a@60,60,58 1f34a@140,64,44
+ similarly
+ similarity
simulation | simul + -ation:việc | việc làm cho giống thật → sự mô phỏng
= Phi công tập trong buồng lái giả: hỏng máy cũng không ai bị sao.
~ L. simulatio, from simulare to make like, from similis like
% t-sim@100,60,92

# decor | 17 | decor, dec | đẹp, hợp | decor, dec | decus, decere | Hoa và nơ để trang trí. | 1f33c@50,62,56 1f380@112,60,48 1f490@164,64,48
! Latin *decus* là vẻ đẹp, *decere* là hợp, xứng.
decorate | decor + -ate:làm | làm cho đẹp → trang trí
= Treo đèn, dán giấy màu lên cây thông.
~ L. decorare, from decus ornament
% 1f332@50,62,62 >86,60,112,60 1f384@150,60,68
+ decoration
decent | dec + -ent:có tính | hợp, coi được → tử tế; kha khá
= Không sang, nhưng sạch, gọn, mặc đi đâu cũng được.
~ L. decens, from decere to be fitting
% 1f454@66,60,54 1f44c@138,60,48

# para | 17 | para | bên cạnh | para | para | Hai đường ray chạy cạnh nhau. | -20,40,180,40,6,#8d89b8 -20,80,180,80,6,#8d89b8
! Tiếng Hy Lạp *para* là bên cạnh. *Allos* là cái khác: *parallel* là “cái này cạnh cái kia”.
parallel | para + -llel | nằm cạnh nhau → song song
= Hai thanh ray đi cạnh nhau mãi mà không gặp.
~ ety: Gr. parallelos: para beside + allelois each other
% 1f6e4@66,60,64 t-para@144,60,72
+ parallelism
parallax | para + -llax | đổi đi vì nhìn từ bên cạnh → thị sai
= Đọc kim đồng hồ từ bên cạnh thì thấy lệch một vạch. Nhìn thẳng mới đúng.
~ ety: Gr. parallaxis change: para beside + allassein to change
% t-parallax@100,60,92

# histor | 17 | histor | kể lại điều đã biết | histor | historia | Người già kể chuyện. | 1f474@54,62,54 1f4dc@136,60,56
! Tiếng Hy Lạp *historia* là điều biết được nhờ tìm hỏi, rồi kể lại. *Story* cũng từ đây.
historic | histor + -ic:thuộc về | đáng được kể mãi → có tính lịch sử
= Ngày người đầu tiên bước lên Mặt Trăng.
~ L. historicus, Gr. historikos, from historia
% 1f469-200d-1f680@60,62,54 1f315@136,56,58
historical | histor + -ical:thuộc về | thuộc về chuyện đã qua → (thuộc) lịch sử
= Phim cổ trang, tài liệu cũ: chuyện ngày xưa, không nhất thiết phải quan trọng.
~ L. historicus, Gr. historikos, from historia
% 1f3ef@60,60,58 1f4dc@138,60,50
historian | histor + -ian:người | người tìm và kể lại chuyện xưa → nhà sử học
= Đọc thư cũ trong kho, ghép lại điều đã xảy ra.
~ F. historien, from L. historia
% 1f474@50,62,48 1f50d@100,60,40 1f4dc@152,60,50

# pur | 17 | pur | sạch | pur | purus | Giọt nước trong. | 1f4a7@100,60,72
! Latin *purus* là sạch.
pure | pur + -e | sạch, không lẫn gì → nguyên chất
= Nước cam vắt, không đường, không nước.
~ F. pur, from L. purus
% 1f34a@54,60,48 >82,60,106,60 1f4a7@144,60,48
+ purely
purge | pur + -ge:làm | làm cho sạch → loại bỏ hết
= Đổi màu nhựa: đẩy hết nhựa cũ ra khỏi nòng. Hàng nghi lỗi cũng bị gom ra hết như thế.
~ L. purgare: purus pure + agere to make, do
% 1f4e6@36,60,36 1f4e6@80,60,36 274c@80,60,24 >100,70,136,90 1f5d1@164,86,44
`);
