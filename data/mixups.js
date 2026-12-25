/* Words that Vietnamese learners mix up (Vocabulary → Mix-ups; DECISIONS.md §71). One group per block:
   # word · word …            (the title)
   ! the difference in one or two Vietnamese sentences
   word, form, form | when to use it (Vietnamese) | example | Vietnamese
   A last cell “-” means: do not look for this word in the stories (it has other uses that would confuse).
   x a wrong sentence | the right sentence      (optional)
   The forms are used to find the word in the learner's own stories. The examples get a recorded voice (tools/audio-items.js). */
EI.mixups(`
# say · tell · speak · talk
! Đều là “nói”. Tell cần có người nghe ngay sau nó; say thì không.
say, says, said | nói ra điều gì; muốn thêm người nghe thì dùng to: say something to me | She said that the parts were ready. | Cô ấy nói các chi tiết đã xong.
tell, tells, told | nói cho ai biết: tell + người | He told me the truth. | Anh ấy nói cho tôi sự thật.
speak, speaks, spoke, spoken | nói một thứ tiếng; nói chuyện trang trọng | My boss speaks three languages. | Sếp tôi nói được ba thứ tiếng.
talk, talks, talked, talking | nói chuyện qua lại: talk to / with ai, about điều gì | We talked about the new drawing. | Chúng tôi nói chuyện về bản vẽ mới.
x He said me the answer. | He told me the answer.

# do · make
! Do là làm một việc; make là tạo ra một thứ hoặc một kết quả.
do, does, did, done | làm việc, bài tập, bổn phận: do your homework, do a job, do a test | I did the test twice. | Tôi làm phép thử hai lần.
make, makes, made, making | tạo ra: make a cake, make a plan, make a decision, make a mistake | Everybody makes mistakes. | Ai cũng mắc lỗi.
x I did a mistake. | I made a mistake.

# look · see · watch
! See là thấy (không cần cố). Look at là hướng mắt vào. Watch là theo dõi thứ đang chuyển động.
see, sees, saw, seen | nhìn thấy | I saw a small crack in the part. | Tôi thấy một vết nứt nhỏ trên chi tiết.
look at, looks at, looked at, looking at | nhìn vào, luôn có at trước vật | Look at this picture. | Hãy nhìn bức hình này.
watch, watches, watched, watching | xem, theo dõi: phim, trận đấu, người đang làm việc | We watched the game together. | Chúng tôi cùng xem trận đấu.

# hear · listen
! Hear là nghe thấy. Listen to là chú ý lắng nghe, và luôn có to trước thứ được nghe.
hear, hears, heard | âm thanh tới tai bạn | I heard a strange noise. | Tôi nghe thấy một tiếng động lạ.
listen to, listens to, listened to, listening to | chủ động nghe | She listens to a story every evening. | Tối nào cô ấy cũng nghe một câu chuyện.
x I like listening music. | I like listening to music.

# borrow · lend · rent
! Borrow là đi mượn; lend là cho mượn. Cùng một việc, nhìn từ hai phía.
borrow, borrows, borrowed | mượn của ai: borrow from | Can I borrow your pen? | Cho tôi mượn cây bút được không?
lend, lends, lent | cho ai mượn: lend + người + vật | He lent me his car. | Anh ấy cho tôi mượn xe.
rent, rents, rented | thuê hoặc cho thuê, có trả tiền | They rent a small room near the factory. | Họ thuê một phòng nhỏ gần nhà máy.
x Can you borrow me some money? | Can you lend me some money?

# bring · take
! Bring là mang tới chỗ người nói; take là mang đi chỗ khác.
bring, brings, brought | mang lại đây | Please bring your laptop to my desk. | Nhờ anh mang máy tính tới bàn tôi.
take, takes, took, taken | mang đi | Take an umbrella with you. | Hãy mang ô theo.

# learn · study
! Learn là học được, có kết quả. Study là ngồi học, đọc sách, theo học.
learn, learns, learned, learning | biết thêm một điều hoặc một kỹ năng | I learned to swim last year. | Năm ngoái tôi học bơi được rồi.
study, studies, studied, studying | học bài, học một ngành | She studied all night for the exam. | Cô ấy học suốt đêm để thi.

# work · job
! Work không đếm được. Job đếm được: a job, two jobs.
work, works, worked, working | công việc nói chung; nơi làm việc: at work | I have a lot of work today. | Hôm nay tôi có nhiều việc.
job, jobs | một công việc, một vị trí | He found a new job in Hanoi. | Anh ấy tìm được một công việc mới ở Hà Nội.
x I have many works today. | I have a lot of work today.

# trip · travel · journey
! Travel thường là động từ. Muốn đếm “một chuyến đi” thì dùng trip.
trip, trips | một chuyến đi rồi về | We had a short trip to Da Nang. | Chúng tôi có một chuyến đi ngắn tới Đà Nẵng.
travel, travels, traveled, traveling | đi lại, đi du lịch | She travels for work every month. | Tháng nào cô ấy cũng đi công tác.
journey, journeys | chặng đường, thường dài | The journey took three days. | Chặng đường mất ba ngày.
x We had a nice travel. | We had a nice trip.

# fun · funny
! Fun là vui, thú vị. Funny là làm người ta cười, hoặc hơi lạ.
fun | hoạt động vui | The game was fun. | Trò chơi rất vui. | -
funny | buồn cười | He told a funny story. | Anh ấy kể một chuyện buồn cười.

# many · much · a lot of
! Many đi với danh từ đếm được; much với danh từ không đếm được. A lot of dùng được cho cả hai.
many | many + số nhiều | How many samples do you need? | Anh cần bao nhiêu mẫu?
much | much + không đếm được, hay dùng trong câu hỏi và câu phủ định | We don’t have much time. | Chúng ta không có nhiều thời gian. | -
a lot of | dùng trong câu khẳng định | There is a lot of water on the floor. | Có nhiều nước trên sàn.

# few · a few · little · a little
! Có a là “một ít, vẫn có”. Không có a là “ít quá, gần như không”.
a few | vài, với danh từ đếm được | I have a few questions. | Tôi có vài câu hỏi.
few | rất ít, gần như không có | Few people know this story. | Rất ít người biết chuyện này. | -
a little | một ít, với danh từ không đếm được | Add a little oil. | Thêm một ít dầu. | -
little | rất ít | We have little time left. | Chúng ta còn rất ít thời gian. | -

# so · such
! So đứng trước tính từ; such đứng trước cụm có danh từ.
so | so + tính từ | The box was so heavy. | Cái hộp nặng quá. | -
such | such + (a) + tính từ + danh từ | It was such a heavy box. | Đó là một cái hộp nặng quá chừng. | -

# too · very
! Very là “rất”. Too là “quá mức”, nên có vấn đề.
very | rất, chưa chắc là xấu | The part is very small. | Chi tiết rất nhỏ.
too | quá, vượt mức cần | The hole is too small for the pin. | Cái lỗ quá nhỏ so với chốt. | -

# for · since · during
! For + khoảng thời gian; since + mốc bắt đầu; during + tên sự việc.
for | bao lâu | I have worked here for five years. | Tôi làm ở đây được năm năm. | -
since | từ lúc nào | I have worked here since 2021. | Tôi làm ở đây từ năm 2021. | -
during | trong lúc diễn ra việc gì | The phone rang during the meeting. | Điện thoại reo trong cuộc họp.
x I have lived here since three years. | I have lived here for three years.

# by · until
! By là hạn chót. Until là kéo dài tới lúc đó.
by | muộn nhất là | Please send the report by Friday. | Vui lòng gửi báo cáo muộn nhất là thứ Sáu. | -
until | cho tới khi | The shop is open until nine. | Cửa hàng mở tới chín giờ.
x Please finish it until Monday. | Please finish it by Monday.

# ago · before
! Ago tính từ bây giờ. Before tính từ một thời điểm trong quá khứ.
ago | cách đây | She called ten minutes ago. | Cô ấy gọi cách đây mười phút.
before | trước đó | I had met him two years before. | Tôi đã gặp anh ấy từ hai năm trước đó. | -

# still · yet · already
! Still: vẫn còn. Yet: chưa, hoặc “đã … chưa?”. Already: đã rồi, sớm hơn mong đợi.
still | vẫn tiếp diễn, đứng giữa câu | It is still raining. | Trời vẫn đang mưa.
yet | cuối câu phủ định và câu hỏi | The mold is not ready yet. | Khuôn chưa xong. | -
already | đã xong rồi | We have already checked it. | Chúng tôi đã kiểm tra rồi.

# also · too · either
! Câu khẳng định dùng also hoặc too; câu phủ định dùng either.
also | đứng giữa câu | He also speaks Chinese. | Anh ấy cũng nói được tiếng Trung.
too | đứng cuối câu | I like it, too. | Tôi cũng thích nó. | -
either | cuối câu phủ định | I don’t like it either. | Tôi cũng không thích nó. | -
x I don’t know, too. | I don’t know either.

# alone · lonely
! Alone là một mình, chỉ là sự thật. Lonely là cô đơn, là cảm giác buồn.
alone | một mình | He lives alone and likes it. | Anh ấy sống một mình và thích thế.
lonely | cô đơn | She felt lonely in the new city. | Cô ấy thấy cô đơn ở thành phố mới.

# remember · remind
! Remember là tự nhớ. Remind là nhắc người khác nhớ.
remember, remembers, remembered | nhớ | I remember his name. | Tôi nhớ tên anh ấy.
remind, reminds, reminded | nhắc ai: remind + người | Please remind me tomorrow. | Mai nhớ nhắc tôi nhé.
x Please remember me to call him. | Please remind me to call him.

# rise · raise
! Rise là tự tăng, không có tân ngữ. Raise là nâng một thứ lên.
rise, rises, rose, risen | tự lên | The temperature rose quickly. | Nhiệt độ tăng nhanh. | -
raise, raises, raised | nâng, tăng một thứ | They raised the temperature by five degrees. | Họ tăng nhiệt độ thêm năm độ.

# lie · lay
! Lie là nằm; lay là đặt xuống. Rắc rối ở chỗ quá khứ của lie cũng viết là lay.
lie, lies, lying | nằm (quá khứ: lay) | The book is lying on the table. | Quyển sách đang nằm trên bàn. | -
lay, lays, laid | đặt nằm xuống (quá khứ: laid) | Lay the part on a clean cloth. | Đặt chi tiết lên một tấm vải sạch. | -

# win · beat
! Win một trận, một giải. Beat một người, một đội.
win, wins, won, winning | thắng cái gì | Our team won the game. | Đội tôi thắng trận.
beat, beats, beaten | thắng ai | We beat them two to one. | Chúng tôi thắng họ hai một. | -

# affect · effect
! Affect là động từ. Effect là danh từ.
affect, affects, affected | ảnh hưởng tới | Heat affects the size of the part. | Nhiệt ảnh hưởng tới kích thước chi tiết.
effect, effects | ảnh hưởng, tác dụng: an effect on | Heat has an effect on the size. | Nhiệt có ảnh hưởng tới kích thước.

# advice · advise
! Advice (đuôi đọc /s/) là danh từ không đếm được. Advise (đuôi đọc /z/) là động từ.
advice | lời khuyên | He gave me good advice. | Anh ấy cho tôi lời khuyên hay.
advise, advises, advised | khuyên | I advise you to wait. | Tôi khuyên anh nên chờ.
x She gave me many advices. | She gave me a lot of advice.

# price · cost
! Price là giá bán ghi trên hàng. Cost là chi phí phải bỏ ra; cost cũng là động từ.
price, prices | giá bán | The price is too high. | Giá cao quá.
cost, costs | chi phí; tốn | The new mold cost a lot of money. | Khuôn mới tốn nhiều tiền.

# house · home
! House là căn nhà. Home là nơi mình thuộc về. Go home không có to.
house, houses | căn nhà | They built a house by the river. | Họ xây một căn nhà cạnh sông.
home, homes | nhà mình, tổ ấm | I got home at eight. | Tôi về tới nhà lúc tám giờ.
x I go to home at six. | I go home at six.

# quiet · quite
! Viết gần giống nhau. Quiet hai âm tiết, là yên tĩnh. Quite một âm tiết, là khá.
quiet | yên tĩnh | The office is quiet today. | Hôm nay văn phòng yên tĩnh.
quite | khá, tương đối | The test was quite easy. | Bài thử khá dễ.

# lose · miss · loose
! Lose là làm mất. Miss là lỡ, hoặc nhớ ai. Loose là lỏng.
lose, loses, lost, losing | làm mất; thua | I lost my key. | Tôi làm mất chìa khóa.
miss, misses, missed | lỡ xe, lỡ dịp; nhớ | He missed the last bus. | Anh ấy lỡ chuyến xe buýt cuối. | -
loose | lỏng, đọc đuôi /s/ | One screw is loose. | Có một con ốc bị lỏng.

# hard · hardly
! Hardly không phải là “một cách chăm chỉ”. Nó nghĩa là “hầu như không”.
hard | chăm, mạnh, cứng, khó | They work hard. | Họ làm việc chăm chỉ. | -
hardly | hầu như không | I can hardly hear you. | Tôi hầu như không nghe thấy anh.
x He works hardly every day. | He works hard every day.

# late · lately
! Late là muộn. Lately là gần đây.
late | muộn | The bus came late. | Xe buýt tới muộn. | -
lately | dạo này, đi với hiện tại hoàn thành | Have you seen him lately? | Dạo này anh có gặp anh ấy không?

# interested · interesting
! Đuôi -ed: người cảm thấy. Đuôi -ing: vật gây ra cảm giác. Cũng thế với bored/boring, tired/tiring, surprised/surprising.
interested | người thấy hứng thú: interested in | I am interested in history. | Tôi hứng thú với lịch sử.
interesting | thú vị | This book is interesting. | Quyển sách này thú vị.
x I am very boring in this meeting. | I am very bored in this meeting.

# person · people
! Một người là person; hai người trở lên là people. People đã là số nhiều, không thêm s.
person | một người | One person can do this job. | Một người làm được việc này.
people | nhiều người, động từ số nhiều | Many people work here. | Nhiều người làm việc ở đây.
x There are five person in my team. | There are five people in my team.

# another · other · others
! Another + số ít. Other + số nhiều. Others đứng một mình, không có danh từ theo sau.
another | một cái nữa, một cái khác | Can I have another sample? | Cho tôi thêm một mẫu được không?
other | những … khác | The other parts are fine. | Các chi tiết khác thì ổn.
others | những người khác, những cái khác | Some agreed, and others did not. | Vài người đồng ý, những người khác thì không.

# each · every
! Nghĩa gần như nhau, đều đi với danh từ số ít. Each nhìn từng cái một; every nhìn cả nhóm.
each | từng cái, dùng được cho hai cái | Each cavity has a number. | Mỗi lòng khuôn có một số.
every | mọi, từ ba trở lên; every day | Every student got a book. | Học sinh nào cũng nhận được một quyển sách.
x Every parts were checked. | Every part was checked.

# between · among
! Between là giữa hai, hoặc giữa những thứ tách rời. Among là ở trong một nhóm.
between | giữa hai bên: between A and B | The factory is between the river and the road. | Nhà máy nằm giữa sông và đường.
among | giữa nhiều người, nhiều vật | She sat among her friends. | Cô ấy ngồi giữa các bạn.

# arrive · reach · get to
! Arrive cần at (nơi nhỏ) hoặc in (thành phố, nước). Reach đi thẳng với nơi chốn. Get to là cách nói thường ngày.
arrive, arrives, arrived | tới: arrive at / in | We arrived at the airport early. | Chúng tôi tới sân bay sớm.
reach, reaches, reached | tới được, không có to | They reached the village at night. | Họ tới ngôi làng lúc đêm.
get to, gets to, got to | tới | How do I get to your office? | Tới văn phòng anh đi thế nào?
x We arrived to Hanoi at noon. | We arrived in Hanoi at noon.

# find · find out · look for
! Look for là đang tìm. Find là tìm thấy. Find out là tìm ra thông tin.
look for, looks for, looked for, looking for | đi tìm, chưa thấy | I am looking for my glasses. | Tôi đang tìm kính.
find, finds, found | tìm thấy | I found them under the desk. | Tôi tìm thấy nó dưới bàn.
find out, finds out, found out | biết được, tìm ra sự thật | We found out why the part broke. | Chúng tôi tìm ra vì sao chi tiết bị gãy.

# hope · wish
! Hope là mong điều có thể xảy ra. Wish là ước điều trái với thực tế, nên động từ sau lùi về quá khứ.
hope, hopes, hoped | hy vọng | I hope you are well. | Mong anh khỏe.
wish, wishes, wished | ước | I wish I had more time. | Ước gì tôi có nhiều thời gian hơn.

# check · control · test
! “Kiểm tra” thường là check. Control là điều khiển, kiểm soát, không phải kiểm tra.
check, checks, checked | xem có đúng không | Please check the size again. | Vui lòng kiểm tra lại kích thước.
control, controls, controlled | điều khiển, giữ trong giới hạn | This computer controls the machine. | Máy tính này điều khiển cái máy.
test, tests, tested | thử xem có hoạt động không | They tested the lamp for a week. | Họ thử cái đèn trong một tuần.
x I will control the report tomorrow. | I will check the report tomorrow.

# mistake · error · fault · defect
! Mistake là lỗi do người làm. Error trang trọng hơn, hay dùng cho máy và số liệu. Defect là lỗi trên sản phẩm.
mistake, mistakes | việc làm sai: make a mistake, by mistake | I sent the file by mistake. | Tôi gửi nhầm tệp.
error, errors | sai số, lỗi hệ thống | There is an error in the data. | Có một lỗi trong dữ liệu.
fault, faults | lỗi thuộc về ai; hỏng hóc trong máy | It was not your fault. | Đó không phải lỗi của anh.
defect, defects | khuyết tật của sản phẩm | We found a defect on two parts. | Chúng tôi thấy khuyết tật trên hai chi tiết.

# accurate · precise
! Trong đo lường: accurate là gần giá trị thật; precise là các lần đo gần nhau. Có thể precise mà không accurate.
accurate | đúng, gần giá trị thật | Is this scale accurate? | Cái cân này có đúng không?
precise | sít sao, lặp lại tốt; nói cụ thể | The results are precise, but they are all too high. | Các kết quả rất sát nhau, nhưng đều cao hơn thật.

# fix · repair · replace
! Fix là cách nói thường ngày. Repair trang trọng hơn. Replace là thay cái mới, không phải sửa.
fix, fixes, fixed | sửa; giải quyết | Can you fix this problem today? | Hôm nay anh giải quyết được vấn đề này không?
repair, repairs, repaired | sửa đồ hỏng | They repaired the bridge last year. | Năm ngoái họ sửa cây cầu.
replace, replaces, replaced | thay thế | We replaced the old pin. | Chúng tôi thay cái chốt cũ.

# high · tall
! Tall cho người, cây, tòa nhà: thứ cao mà hẹp. High cho núi, tường, giá, số, và vị trí ở trên cao.
high, higher, highest | cao so với mặt đất; mức cao | The shelf is too high for me. | Cái kệ cao quá so với tôi.
tall, taller, tallest | cao, tính từ chân tới đầu | My brother is very tall. | Anh tôi rất cao.

# used to · be used to
! Used to + động từ: ngày trước thường làm, nay không. Be used to + danh từ hoặc V-ing: đã quen.
used to | đã từng | I used to smoke. | Trước đây tôi có hút thuốc. | -
am used to, is used to, are used to, was used to, were used to | quen với | She is used to the noise. | Cô ấy quen với tiếng ồn rồi. | -
x I am used to get up early. | I am used to getting up early.
`);
