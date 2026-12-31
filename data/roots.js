/* Word roots (Vocabulary → Word roots; DECISIONS.md §198–200).
   EI.roots(parts of the path, prefixes, roots). A prefix: id | spellings | meaning | a word the learner knows: why | L + picture.
   In the roots text (one root = one block, blocks are divided by an empty line):
     # id | part of the path | root | meaning (Vietnamese) | its spellings | the Latin word | what the picture shows
     ! why the root means this      ? a question a learner asks | the answer      x a word that only looks related | why
     word | piece + piece | literal meaning → today's meaning      "re-:về" = a prefix or an ending with its meaning; a piece without ":" and without "-" at its edge is the root
     @ ipa | meaning | sentence | translation | level (0 easy, 2 later)      only for a word that is not in the site's word lists
     = a way to remember: one situation that leads from the literal meaning to today's meaning
     ~ what the dictionary says about its origin (Webster's 1913, GCIDE edition), shortened; “parts: …” when the word is newer than that dictionary
     % the picture (js in data/rootpics.js: EI.rootScene explains the signs); the orange arrow always shows the prefix or the direction of the root
     + a word of the word lists built on the word above | reason (may be empty)
     * a word that is not in the word lists | ipa | meaning | reason | sentence | translation | picture
   *…* inside a Vietnamese text marks English or Latin. The literal meaning must agree with the ~ line; the = line is our own way to remember it, not history. A word whose origin is not certain is left out. */
EI.roots(`
1 | Động tác nhìn thấy được | Sáu gốc dễ hình dung nhất. Bắt đầu ở đây.
2 | Làm và chuyển động | Xây, kéo, chuyển động, đến, đánh dấu, căng.
3 | Gửi, cầm, đặt, mang | Những việc của bàn tay.
4 | Đi, quay, đứng, đóng | Vị trí và hướng đi.
5 | Những gốc trông giống nhau | Hai gốc “cid” và hai gốc “cur” viết giống nhau nhưng nghĩa khác. Học sau cùng.
`, `
re | re- | quay về, lùi lại, làm lại | return: quay trở về | L1f3e0
ex | ex- e- ef- es- | ra ngoài | exit: lối đi ra | Lo-exit
in | in- im- | vào trong, lên trên | in the box: ở trong hộp | L1f4e5
no | in- un- non- | không | incorrect: không đúng | L274c
sub | sub- sup- suf- suc- sus- su- sou- | ở dưới, từ dưới lên | subway: đường tàu nằm dưới mặt đất | L1f687
trans | trans- | sang bên kia | translate: chuyển sang tiếng khác | L1f309
pro | pro- pur- por- | ra phía trước | progress: tiến lên phía trước | L23e9
per | per- | xuyên qua, trọn vẹn | permanent: ở lại suốt, vĩnh viễn | L1f309
ad | ad- ac- af- ap- as- at- a- | tới, về phía | add: đặt thêm vào | L2795
de | de- | xuống, rời ra | decrease: giảm xuống | L2b07
con | con- com- co- | cùng nhau; gom hết lại nên cũng là “hẳn” | connect: nối lại với nhau | L1f517
intro | intro- | vào bên trong | intro: đoạn dẫn vào một bài hát | L1f6aa
ob | ob- op- of- oc- o- | ngay trước mặt, chặn lại | obstacle: vật đứng chắn trước mặt | L1f6a7
inter | inter- enter- | ở giữa, lẫn nhau | international: giữa các nước với nhau | L1f91d
super | super- sur- | ở trên | superman: người ở trên mức người thường | L1f9b8
dis | dis- dif- di- | ra xa, ra nhiều phía | distance: khoảng cách giữa hai thứ đứng xa nhau | L2194
ab | abs- ab- | rời khỏi | absent: vắng mặt, đang ở chỗ khác | L1f6b6
pre | pre- | trước | preview: xem trước | L1f51c
post | post- | sau | p.m. = post meridiem: sau buổi trưa | L1f307
ante | ante- an- | trước | a.m. = ante meridiem: trước buổi trưa | L1f305
auto | auto- | tự mình | automatic: tự động | L1f916
manu | manu- main- mani- | bàn tay | manual: làm bằng tay | L270b
uni | uni- | một | unit: một đơn vị | Ln-1
contro | contro- contra- | ngược lại | contrast: trái ngược nhau | L1f500
se | se- | tách khỏi, không có | separate: tách riêng ra | L2702
tele | tele- | ở xa | telephone: nói chuyện từ xa | L1f4de
ver | ver- | thật | very: ban đầu nghĩa là “thật” | L2705
satis | satis- | đủ | satisfied: thấy đủ, hài lòng | L1f60c
bene | bene- | tốt | beneficial: có lợi | L1f44d
anni | anni- | năm | annual: hằng năm | L1f4c5
semi | semi- | một nửa | semifinal: trận bán kết | L1f313
infra | infra- | bên dưới | infrared: hồng ngoại, dải nằm dưới màu đỏ | L2b07
certi | certi- | chắc chắn | certain: chắc chắn | L2714
parti | parti- | phần | part: một phần | L1f9e9
pesti | pesti- | sâu bọ gây hại | pest: con vật gây hại | L1f41b
plat | plat- | phẳng | plate: cái đĩa phẳng | L1f37d
ju | ju- | luật | just: đúng luật, công bằng | L2696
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
specimen | spec + -imen:vật | vật đưa ra để nhìn → mẫu vật
@ /ˈspesɪmən/ | mẫu vật, mẫu thử | We cut the specimen and looked at it under a microscope. | Chúng tôi cắt mẫu thử và xem nó dưới kính hiển vi. | 2
= Người ta lấy ra một miếng nhỏ để nhìn kỹ dưới kính hiển vi. Miếng đó là mẫu vật.
~ L. specimen, from specere: to look, behold
% 1f52c@70,62,72 1f9eb@142,80,40 >142,26,142,56
despite | de-:xuống + spit(e) | nhìn xuống, coi thường → bất chấp, mặc dù
= Trời mưa nhưng bạn nhìn xuống cơn mưa, coi nó không đáng gì, và vẫn đi. Bất chấp mưa: *despite the rain*.
~ L. despicere: to look down upon
% 1f327@100,32,54 _ 1f6b6@100,82,42<60,82 >126,82,170,82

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
mobile | mob + -ile:dễ | dễ di chuyển → di động
= Điện thoại bàn bị buộc vào dây. Điện thoại di động thì đi đâu cũng mang theo được.
~ L. mobilis, from movere: to move
% _ 1f6b6@70,76,48 1f4f1@110,58,30 1f4f6@150,44,34 >118,90,172,90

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
commit | com-:cùng, hẳn + mit | giao hẳn vào tay ai → cam kết; phạm (lỗi)
= Bạn giao hẳn một việc cho ai, hoặc giao hẳn thời gian của mình cho một việc, không rút lại nữa: cam kết. Nghĩa “phạm tội, phạm lỗi” đã có từ tiếng Latin.
~ L. committere: to connect, to entrust
% 1f91d@100,62,72 >34,30,72,50 >166,30,128,50
+ commitment
+ commission | việc được gửi gắm, giao phó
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
occupy | oc-:trùm lên + cup(y) | cầm lấy chỗ → chiếm
= Bạn đặt túi lên ghế, người khác không ngồi được nữa. Giữ lấy chỗ là chiếm chỗ.
~ L. occupare: ob over + a word akin to capere, to take
% 1fa91@76,64,64 1f392@80,48,34<80,14 1f6ab@158,60,44
participate | parti-:phần + cip + -ate | cầm lấy một phần → tham gia
= Cái bánh chia thành nhiều phần, bạn cầm lấy một phần. Nhận một phần việc với mọi người là tham gia.
~ L. participare: pars a part + capere to take
% 1f355@60,62,56 1f64b@150,64,60 >116,48,88,54
+ participant | người cầm một phần

# tain | 3 | tain, ten | giữ | tain, ten, tin | tenere | Một người giữ chặt sợi dây dắt chó.
! Latin *tenere* nghĩa là giữ, nắm chặt. *Tenant* là người giữ nhà (người thuê).
? Captain, certain cũng có tain? | Không cùng gốc, chỉ có đuôi viết giống. *Captain* từ gốc nghĩa là “đầu”: người đứng đầu. *Curtain* (rèm) cũng không liên quan.
contain | con-:cùng nhau + tain | giữ chung bên trong → chứa
= Cái lọ giữ tất cả viên kẹo ở cùng một chỗ, không rơi ra ngoài. Giữ bên trong là chứa.
~ L. continere: con together + tenere to hold
% 1fad9@100,60,88 1f36c@90,74,20 1f36c@110,80,20 1f36c@100,60,20
+ container
+ content | thứ được giữ bên trong: nội dung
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

# fer | 3 | fer | mang, đưa | fer | ferre | Hai người cùng khiêng một chiếc giỏ.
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
certificate | certi-:chắc chắn + fic + -ate | thứ làm cho chắc chắn → giấy chứng nhận
= Nói miệng thì chưa chắc. Có tờ giấy đóng dấu thì ai cũng tin: nó làm cho điều đó thành chắc chắn.
~ LL. certificare: to make certain
% 1f4dc@92,58,76 1f3c5@144,84,42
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
judge | ju-:luật + dg(e) | người nói luật → thẩm phán; đánh giá
= Ai đúng ai sai thì nghe người nói luật. Từ nghĩa đó, *judge* còn là đánh giá.
~ L. judex: jus law + dicare to say, pronounce
% 1f469-200d-2696@66,62,66 2696@142,62,56
`);
