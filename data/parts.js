/* Word parts in English (Vocabulary → Word roots → English parts; DECISIONS.md §201): two English words joined, small parts in front, endings.
   EI.wordParts(pictures of the pieces, groups). One group = one block, blocks are divided by an empty line:
     # id | part of the path (6 joined words, 7 in front, 8 endings) | name | what the part means | picture (signs of EI.rootScene)
     ! a note for the group
     word | piece:meaning + piece:meaning | what the pieces say → today's meaning | why, only where the pieces do not explain it (may be missing)
   A piece without ":" is the part the group is about. Every word is in the word lists; its sound, sentence and picture come from there.
   A word whose origin the dictionaries call uncertain, or that cannot be taken apart, is left out (cloth, enhance, lazy, necessary, necessity, worry). */
EI.wordParts(`
head=1f9d1 quarters=1f3e2 ache=1f915 line=1f58a hand=270b shake=1f91d lap=1fa91 top=2b06 fish=1f41f bone=1f9b4 brain=1f9e0 storm=26c8 night=1f319 mare=1f47b work=1f6e0 place=1f4cd shop=1f3ea station=1f6a9 piece=1f9e9 force=1f4aa around=1f504 net=1f578 frame=1f5bc art=1f3a8 fire=1f525 time=23f0 life=1f331 down=2b07 full=1f95b while=23f3 day=2600 days=1f4c5 stop=1f6d1 watch=231a air=1f4a8 out=27a1 guide=1f9ed dead=1f480 off=274c craft=2708 flow=1f30a land=1f3de earth=1f30d quake=1f4a5 green=1f33f house=1f3e0 country=1f33e side=2194 high=2b06 way=1f6e3 wild=1f98c seas=1f30a over=2934 under=2b07 ground=1f7eb back=1f519 world=1f30f wide=2194 home=1f3e0 town=1f3d8 hold=270a base=1f7eb cup=2615 board=1fab5 key=1f511 dash=1f4a6 on=1f51b spot=1f4cd light=1f4a1 door=1f6aa doors=1f6aa come=1f6b6 put=1f91a stand=1f9cd fit=1f9f3 lay=1f4e5 read=1f4d6 run=1f3c3 in=1f4e5 box=1f4e6 sight=1f440 all=1f4af wear=1f455 go=1f6b6 take=1f932 up=2b06 stairs=o-stairs load=1f4e6 break=1f4a5 site=1f3d7 kick=1f9b5 business=1f4bc man=1f468 woman=1f469 person=1f9d1 chair=1fa91 new=1f195 fight=1f94a stake=1f4b0 ice=1f9ca soft=1f9f8 ware=1f4e6 pass=1f6aa word=1f520 web=1f310 cam=1f4f7 smart=1f9e0 phone=1f4f1 spread=2194 sheet=1f4c4 check=2705 list=1f4dd chart=1f4ca snap=1f4f8 shot=1f4f8 leaf=1f343 feed=1f963 health=2764 care=1f917 style=1f453 make=1f528 away=1f44b old=1f474 fashion=1f457 ball=26bd basket=1f9fa mile=1f6e3 stone=1faa8 broad=2194 cast=1f3a3 cent=1f4af what=2753 when=23f0 where=1f4cd who=1f9d1 body=1f9cd right=2705 one=n-1 more=2795 less=2796 near=1f91d
`, `
# e-head | 6 | head, hand… | bộ phận cơ thể | 1f9e0@52,56,44 270b@148,56,44 "+@100,66,30
! Tiếng Anh thích ghép hai từ ngắn thành một. Từ đứng sau cho biết đó là cái gì, từ đứng trước nói rõ thêm: *headache* là một cơn đau (*ache*), đau ở đầu (*head*).
headache | head:đầu + ache:cơn đau | cơn đau ở đầu → đau đầu
headline | head:đầu + line:dòng chữ | dòng chữ ở đầu trang → tiêu đề báo
headquarters | head:đứng đầu + quarters:chỗ ở, chỗ đóng quân | chỗ của người đứng đầu → trụ sở chính | *Head* cũng là “người đứng đầu”. Ban đầu đây là nơi ở của người chỉ huy quân đội.
handshake | hand:bàn tay + shake:lắc | lắc tay nhau → cái bắt tay
laptop | lap:đùi (khi ngồi) + top:mặt trên | đặt trên đùi → máy tính xách tay | *Desktop* là máy đặt trên mặt bàn. Máy này nhỏ, đặt lên đùi được.
fishbone | fish:cá + bone:xương | xương cá → biểu đồ xương cá | Biểu đồ tìm nguyên nhân có một trục dài và nhiều nhánh, nhìn như bộ xương cá.
brainstorm | brain:bộ não + storm:cơn bão | cơn bão trong đầu → động não | Ý tưởng tới dồn dập như mưa bão.
nightmare | night:đêm + mare:con ma đè (tiếng cổ) | con ma đè lúc đêm → ác mộng | *Mare* ở đây không phải con ngựa cái. Người xưa tin có một con ma ngồi lên ngực người ngủ.

# e-work | 6 | work | công việc, làm; vật làm ra | 1f6e0@100,60,62
! *Work* đứng sau là “thứ được làm ra”: *artwork*, *framework*. *Work* đứng trước là “để làm việc”: *workplace*, *workshop*.
workplace | work + place:nơi | nơi làm việc → nơi làm việc
workshop | work + shop:gian nhà làm nghề | gian nhà để làm nghề → xưởng; buổi học thực hành | *Shop* xưa là chỗ thợ vừa làm vừa bán. Buổi học mà ai cũng bắt tay vào làm cũng gọi là *workshop*.
workstation | work + station:chỗ đứng | chỗ đứng làm việc → chỗ làm việc
workpiece | work + piece:mảnh, chi tiết | chi tiết đang được làm → phôi, chi tiết gia công
workforce | work + force:lực lượng | lực lượng làm việc → lực lượng lao động
workaround | work + around:vòng quanh | làm bằng cách đi vòng → cách xử lý tạm thời | Đường chính bị chặn thì đi vòng: chưa sửa được lỗi, nhưng việc vẫn chạy.
network | net:tấm lưới + work | thứ đan thành lưới → mạng lưới
networking | network:mạng lưới + -ing:việc làm đó | việc đan mạng lưới quen biết → xây dựng quan hệ nghề nghiệp
framework | frame:khung + work | thứ làm thành khung → khung kết cấu; khung quy định
artwork | art:nghệ thuật + work | thứ làm ra bằng nghệ thuật → tác phẩm nghệ thuật
firework | fire:lửa + work | thứ làm từ lửa → pháo hoa

# e-time | 6 | time, day… | thời gian | 23f0@100,60,62
! Các từ chỉ thời gian hay ghép: *life + time* là khoảng thời gian của một đời.
timeline | time:thời gian + line:đường kẻ | đường kẻ thời gian → tiến độ, lịch trình
lifetime | life:cuộc đời + time:thời gian | thời gian của một đời → cả đời
downtime | down:xuống, ngừng + time:thời gian | thời gian máy nằm xuống → thời gian dừng máy | Máy *up* là đang chạy, máy *down* là đang hỏng.
full-time | full:đầy đủ + time:thời gian | đủ thời gian → toàn thời gian
sometime | some:nào đó + time:lúc | một lúc nào đó → vào một lúc nào đó | Khác *sometimes* (có s): “đôi khi”.
meanwhile | mean:ở giữa + while:một lúc | trong lúc ở giữa → trong khi đó | *Mean* ở đây là “ở giữa”, như *mean value* (giá trị trung bình).
nowadays | now:bây giờ + a-:trong + days:những ngày | trong những ngày bây giờ → ngày nay
overnight | over:qua + night:đêm | qua một đêm → qua đêm; chỉ sau một đêm
everyday | every:mỗi + day:ngày | mỗi ngày đều có → thường ngày | Viết liền là tính từ đứng trước danh từ: *everyday life*. Viết rời *every day* là “mỗi ngày”.
long-term | long:dài + term:kỳ hạn | kỳ hạn dài → dài hạn
short-term | short:ngắn + term:kỳ hạn | kỳ hạn ngắn → ngắn hạn
stopwatch | stop:dừng + watch:đồng hồ | đồng hồ bấm dừng được → đồng hồ bấm giờ

# e-line | 6 | line | đường kẻ, dây, tuyến | -30,60,170,60,6,#3b6fb6 1f58a@170,44,30
! *Line* đầu tiên là sợi dây, rồi thành đường kẻ, dòng chữ và tuyến đường.
airline | air:không trung + line | tuyến đường trên không → hãng hàng không
outline | out:bên ngoài + line | đường kẻ mép ngoài → đường viền; dàn ý | Vẽ mép ngoài trước, chi tiết để sau. Dàn ý cũng vậy: khung trước, nội dung sau.
guideline | guide:dẫn đường + line | đường kẻ để đi theo → hướng dẫn, nguyên tắc
deadline | dead:chết + line | vạch chết → hạn chót | Nghĩa “hạn chót” có từ báo chí Mỹ khoảng năm 1919: giờ cuối cùng để nộp bài cho nhà in. Có thể nó mượn từ vạch trong trại tù thời Nội chiến Mỹ: tù nhân bước qua thì bị bắn.
offline | off:ngắt ra + line | ngắt khỏi đường dây → ngoại tuyến

# e-land | 6 | air, land, sea… | trời, đất, biển | 1f3de@100,58,66
aircraft | air:không trung + craft:phương tiện, tàu | tàu đi trên không → máy bay
airflow | air:không khí + flow:dòng chảy | dòng không khí → luồng không khí
landscape | land:đất + -scape:hình dạng | hình dạng của vùng đất → phong cảnh | Mượn từ tiếng Hà Lan *landschap*. Phần sau cùng gốc với đuôi *-ship*.
earthquake | earth:đất + quake:rung | đất rung → động đất
greenhouse | green:cây xanh + house:nhà | nhà cho cây xanh → nhà kính
countryside | country:vùng quê + side:phía | phía vùng quê → vùng nông thôn
highway | high:cao, chính + way:đường | đường chính → đường cao tốc, quốc lộ | *High* ở đây là “quan trọng nhất”, không phải đường trên cao.
wildlife | wild:hoang dã + life:sự sống | sự sống hoang dã → động thực vật hoang dã
overseas | over:bên kia + seas:biển | bên kia biển → ở nước ngoài
underground | under:dưới + ground:mặt đất | dưới mặt đất → ngầm
background | back:phía sau + ground:nền | cái nền ở phía sau → phông nền; xuất thân | Nền của bức tranh là thứ ở sau. “Nền” của một người là gia đình, học vấn, kinh nghiệm.
worldwide | world:thế giới + wide:rộng | rộng bằng thế giới → trên toàn thế giới

# e-home | 6 | home, house, board | nhà; tấm ván | 1f3e0@60,58,50 1f6aa@144,58,44
hometown | home:nhà + town:thị trấn | thị trấn có nhà mình → quê nhà
household | house:nhà + hold:giữ | những người cùng giữ một nhà → hộ gia đình
basement | base:phần đáy + -ment | phần đáy của nhà → tầng hầm
cupboard | cup:cái tách + board:tấm ván | tấm ván đặt tách → cái tủ | Ban đầu chỉ là tấm ván để bày tách, chưa có cửa. Chữ p không đọc: /ˈkʌbərd/.
keyboard | key:phím + board:tấm bảng | tấm bảng có phím → bàn phím
dashboard | dash:bắn tung tóe + board:tấm ván | tấm ván chắn bùn → bảng điều khiển, bảng số liệu | Trên xe ngựa, tấm ván này chắn bùn do ngựa hất lên. Ở ô tô, chỗ đó thành nơi gắn đồng hồ.
onboarding | on:lên trên + board:sàn tàu + -ing:việc làm đó | đưa người lên tàu → giúp nhân viên mới hòa nhập | *On board* là đã ở trên tàu. Người mới “lên tàu” cùng công ty.

# e-light | 6 | light | ánh sáng | 1f4a1@100,58,62
backlight | back:phía sau + light | ánh sáng từ phía sau → đèn nền
spotlight | spot:một điểm + light | ánh sáng chiếu vào một điểm → sự chú ý; làm nổi bật | Trên sân khấu, đèn chiếu vào ai thì mọi người nhìn người đó.
highlight | high:cao, mạnh + light | chỗ sáng nhất → điểm nổi bật nhất | Trong bức tranh, chỗ sáng nhất là chỗ mắt nhìn tới đầu tiên.

# e-out | 6 | out | ra ngoài | 1f6aa@70,60,50 >100,60,160,60
outside | out + side:phía | phía ngoài → bên ngoài
outdoor | out + door:cửa | ngoài cửa → ngoài trời
outdoors | out + doors:cửa | ra khỏi cửa → ở ngoài trời
outcome | out + come:đến | điều đi ra sau cùng → kết quả
output | out + put:đặt | thứ đưa ra → đầu ra, sản lượng
outstanding | out + stand:đứng + -ing:đang | đứng nhô hẳn ra → nổi bật, xuất sắc | Trong một hàng người, ai đứng nhô ra thì bạn thấy ngay.
outfit | out + fit:trang bị | trang bị đầy đủ để đi → bộ trang phục | *Fit out* là sắm đủ đồ cho một chuyến đi.
layout | lay:đặt nằm + out | bày hết ra → cách bố trí; đo toàn bộ kích thước | *Full layout* là đo mọi kích thước trên bản vẽ, không bỏ cái nào.
readout | read:đọc + out | đọc to ra → bản báo cáo nhanh kết quả
runout | run:chạy + out | chạy lệch ra → độ đảo | Khi quay, mặt chi tiết chạy ra chạy vào thay vì đứng yên. Đo khoảng lệch đó là đo *runout*.

# e-in | 6 | in | vào trong | 1f4e6@136,64,54 >36,56,108,56
inside | in + side:phía | phía trong → bên trong
indoor | in + door:cửa | trong cửa → trong nhà
indoors | in + doors:cửa | vào trong cửa → ở trong nhà
inbox | in + box:hộp | hộp nhận đồ vào → hộp thư đến
income | in + come:đến | tiền đi vào → thu nhập
input | in + put:đặt | thứ đặt vào → đầu vào; ý kiến đóng góp
insight | in + sight:cái nhìn | cái nhìn vào bên trong → hiểu biết sâu
within | with:phía + in | ở phía trong → trong vòng | *Within two days*: ở bên trong khoảng hai ngày, không vượt ra.

# e-over | 6 | over | bên trên, vượt qua, khắp | 1f3d4@100,70,60 >50,40,150,40
overall | over + all:tất cả | trùm lên tất cả → tổng thể
overcome | over + come:đến | tới được bên kia → vượt qua, khắc phục
moreover | more:thêm + over | thêm lên trên → hơn nữa

# e-under | 6 | under | bên dưới | -50,42,150,42,10,#8d89b8 1f447@100,82,44
underwear | under + wear:đồ mặc | đồ mặc bên dưới → đồ lót
undergo | under + go:đi | đi bên dưới → trải qua | Như đi dưới một cơn mưa: phải chịu nó cho tới khi hết. *Undergo surgery*: trải qua ca mổ.
undertake | under + take:cầm lấy | nhận lấy phần nặng bên dưới → đảm nhận | Đứng dưới vật nặng và nâng nó lên: nhận việc về mình.

# e-up | 6 | up, down | lên, xuống | >64,96,64,26 >136,26,136,96
upstairs | up:lên + stairs:cầu thang | lên cầu thang → ở tầng trên
upwards | up:lên + -wards:về hướng | về hướng lên → hướng lên trên
upon | up:lên + on:trên | lên trên → trên, dựa vào
downstairs | down:xuống + stairs:cầu thang | xuống cầu thang → ở tầng dưới
downwards | down:xuống + -wards:về hướng | về hướng xuống → hướng xuống
downtown | down:xuống + town:thành phố | phía dưới của thành phố → trung tâm thành phố | Nhà ở nằm trên chỗ cao, khu cảng và chợ ở dưới thấp. Vào trung tâm là đi xuống.
download | down:xuống + load:chất hàng | chất hàng xuống → tải xuống
breakdown | break:vỡ + down:xuống | chia nhỏ ra → phân tích chi tiết | *Break down the cost*: bẻ tổng chi phí thành từng khoản nhỏ.

# e-on | 6 | on, off | đang, tại; rời đi | 1f4a1@100,58,50 "on@50,100,16 "off@150,100,16
ongoing | on:tiếp + go:đi + -ing:đang | đang đi tiếp → đang tiếp diễn
onsite | on:tại + site:địa điểm | tại địa điểm → tại chỗ
kickoff | kick:đá + off:rời đi | cú đá đầu trận → buổi họp khởi động | Trận bóng bắt đầu bằng một cú đá. Dự án bắt đầu bằng một buổi họp.

# e-some | 6 | some, any, every… | nào đó, bất kỳ, mọi | 2753@100,58,56
! Bốn từ đứng đầu: *some* nào đó, *any* bất kỳ, *every* mọi, *no* không. Bốn từ đứng sau: *where* nơi, *body* người, *way* cách, *how* thế nào.
somewhere | some:nào đó + where:nơi | một nơi nào đó → ở đâu đó
somehow | some:nào đó + how:cách | bằng cách nào đó → bằng cách nào đó
somewhat | some:một ít + what:cái gì | một ít gì đó → hơi, phần nào
anybody | any:bất kỳ + body:người | bất kỳ người nào → bất kỳ ai | *Body* là “thân thể”, ở đây chỉ một người.
anywhere | any:bất kỳ + where:nơi | bất kỳ nơi nào → bất cứ đâu
anyway | any:bất kỳ + way:cách | cách nào cũng vậy → dù sao
any more | any:chút nào + more:thêm | thêm chút nào → không … nữa
everywhere | every:mọi + where:nơi | mọi nơi → khắp nơi
nowhere | no:không + where:nơi | không nơi nào → không ở đâu cả
elsewhere | else:khác + where:nơi | nơi khác → ở nơi khác

# e-ever | 6 | ever | lúc nào cũng, bất kể | 267e@100,58,60
! *Ever* sau từ để hỏi nghĩa là “bất kể”: *what* cái gì → *whatever* bất kể cái gì.
whatever | what:cái gì + ever | bất kể cái gì → bất cứ điều gì
whenever | when:khi nào + ever | bất kể khi nào → bất cứ khi nào, mỗi khi
wherever | where:ở đâu + ever | bất kể ở đâu → bất cứ nơi đâu
whoever | who:ai + ever | bất kể ai → bất cứ ai
forever | for:trong + ever | trong mọi lúc → mãi mãi

# e-all | 6 | all | tất cả | 2b50@60,58,34 2b50@100,58,34 2b50@140,58,34
! Khi ghép vào từ khác, *all* mất một chữ l: *almost*, *although*, *altogether*.
all right | all + right:đúng | tất cả đều đúng → ổn, được
almost | al:tất cả + most:phần lớn nhất | phần lớn nhất của tất cả → gần như
although | al:tất cả, dù + though:mặc dù | cho dù tất cả → mặc dù
altogether | al:tất cả + together:cùng nhau | tất cả gộp lại → tổng cộng; hoàn toàn
alone | al:hoàn toàn + one:một | chỉ có một → một mình

# e-link | 6 | -fore, -wise, -more… | từ nối câu | 1f517@100,58,58
! Đây là các từ nối câu trong bài viết. Tách ra thì chúng dễ hơn nhiều.
therefore | there:điều đó + fore:vì (for) | vì điều đó → vì vậy
furthermore | further:xa hơn + more:thêm | đi xa thêm nữa → ngoài ra
nevertheless | never:không hề + the:chừng ấy + less:kém đi | không vì thế mà kém đi → tuy nhiên | *It rained. Nevertheless, we went.* Mưa cũng không làm ý định kém đi chút nào.
otherwise | other:khác + -wise:cách | theo cách khác → nếu không thì
likewise | like:giống + -wise:cách | theo cách giống vậy → tương tự
whereas | where:ở chỗ + as:như | còn ở chỗ kia thì → trong khi (đối lập)
throughout | through:xuyên qua + out:hết ra | xuyên qua cho tới hết → khắp, suốt
alongside | along:dọc theo + side:bên | dọc bên cạnh → bên cạnh, cùng với
nearby | near:gần + by:bên cạnh | gần bên cạnh → gần đó

# e-man | 6 | -man, -person, -er | người làm việc đó | 1f468-200d-1f4bc@100,58,62
businessman | business:kinh doanh + man:người | người kinh doanh → doanh nhân
chairman | chair:cái ghế + man:người | người ngồi ghế chủ tọa → chủ tịch
spokesman | spoke:nói (speak) + -s-:của + man:người | người nói thay → người phát ngôn
spokeswoman | spoke:nói (speak) + -s-:của + woman:phụ nữ | người phụ nữ nói thay → nữ phát ngôn viên
spokesperson | spoke:nói (speak) + -s-:của + person:người | người nói thay → người phát ngôn
newcomer | new:mới + come:đến + -er:người | người mới đến → người mới đến
firefighter | fire:lửa + fight:đánh nhau + -er:người | người đánh nhau với lửa → lính cứu hỏa
stakeholder | stake:tiền góp, phần lợi + hold:giữ + -er:người | người giữ một phần lợi → bên liên quan | Ai được hay mất vì dự án thì người đó là *stakeholder*.
placeholder | place:chỗ + hold:giữ + -er:vật | vật giữ chỗ → chỗ giữ chỗ, ô cần điền
icebreaker | ice:băng + break:phá vỡ + -er:vật | tàu phá băng → câu mở lời | Buổi gặp đầu tiên thường “lạnh”. Một câu vui phá lớp băng đó.
coworker | co-:cùng + work:làm việc + -er:người | người cùng làm việc → đồng nghiệp

# e-soft | 6 | software, webcam… | máy tính và giấy tờ | 1f4bb@100,58,62
software | soft:mềm + ware:hàng, đồ | đồ mềm → phần mềm | Máy móc cứng, sờ được là *hardware*. Chương trình không sờ được là *software*.
password | pass:đi qua + word:từ | từ để được đi qua → mật khẩu | Lính gác hỏi, nói đúng từ thì được đi qua.
webcam | web:mạng + cam:máy quay (camera) | máy quay cho mạng → camera máy tính
smartphone | smart:thông minh + phone:điện thoại | điện thoại thông minh → điện thoại thông minh
spreadsheet | spread:trải rộng + sheet:tờ giấy | tờ giấy trải rộng → bảng tính | Kế toán ngày xưa dùng tờ giấy khổ lớn trải qua hai trang sổ.
checklist | check:kiểm tra + list:danh sách | danh sách để kiểm tra → danh sách kiểm tra
flowchart | flow:dòng chảy + chart:biểu đồ | biểu đồ dòng chảy → lưu đồ, sơ đồ quy trình
snapshot | snap:tách một cái + shot:phát chụp | bấm tách một cái → ảnh chụp nhanh
leaflet | leaf:lá, tờ + -let:nhỏ | tờ nhỏ → tờ rơi
feedback | feed:đưa vào + back:trở lại | đưa trở lại → phản hồi
microphone | micro-:nhỏ + phone:âm thanh | thu được âm thanh nhỏ → micrô

# e-care | 6 | -care, -style, -ball… | đời sống | 1f3c0@60,58,42 2764@140,58,42
healthcare | health:sức khỏe + care:chăm sóc | chăm sóc sức khỏe → y tế
lifestyle | life:cuộc sống + style:kiểu | kiểu sống → lối sống
make-up | make:làm + up:thành | làm thành → thành phần; đồ trang điểm | *Make up a team* là làm thành một đội, nên *make-up* là các phần tạo nên nó. Trang điểm là “làm” cho khuôn mặt đủ nét.
takeaway | take:cầm + away:đi | thứ cầm mang đi → ý chính cần nhớ | Đồ ăn mang về cũng là *takeaway*. Sau buổi họp, bạn “mang về” ý chính.
old-fashioned | old:cũ + fashion:kiểu + -ed:có | có kiểu cũ → lỗi thời
baseball | base:chốt + ball:bóng | bóng có các chốt để chạy → bóng chày
basketball | basket:cái rổ + ball:bóng | bóng ném vào rổ → bóng rổ
welcome | wel:niềm vui (will) + come:đến | người đến làm mình vui → sự chào đón
milestone | mile:dặm + stone:hòn đá | hòn đá ghi số dặm → mốc quan trọng | Dọc đường ngày xưa, mỗi dặm có một hòn đá cho biết đã đi được bao xa.
broadcast | broad:rộng + cast:ném | ném rộng ra → phát sóng | Người nông dân vung tay rải hạt khắp ruộng. Đài phát tin ra khắp nơi.
broadcaster | broadcast:phát sóng + -er:người, nơi | nơi phát sóng → đài phát thanh, truyền hình
forecast | fore-:trước + cast:ném, tính | tính trước → dự báo
widespread | wide:rộng + spread:lan ra | lan ra rộng → phổ biến rộng rãi
per cent | per:trong mỗi + cent:một trăm | trong mỗi một trăm → phần trăm
percentage | per:trong mỗi + cent:một trăm + -age:mức | mức trong mỗi một trăm → tỷ lệ phần trăm

# e-un | 7 | un-, in-, dis-, mis- | không; ngược lại; nhầm | 274c@100,58,58
! *Un-* đứng trước tính từ là “không”. Đứng trước động từ là “làm ngược lại”: *fold* gấp, *unfold* mở ra. *Mis-* là “nhầm”.
unhappy | un-:không + happy:vui | không vui → buồn
unfair | un-:không + fair:công bằng | không công bằng → không công bằng
unknown | un-:không + known:được biết | không ai biết → chưa biết
unnecessary | un-:không + necessary:cần thiết | không cần thiết → không cần thiết
unlike | un-:không + like:giống | không giống → khác với
unlikely | un-:không + likely:có khả năng | không có khả năng → khó xảy ra
unfold | un-:ngược lại + fold:gấp | mở cái đã gấp → mở ra; diễn ra | Một câu chuyện *unfolds* như tờ giấy gấp được mở dần, mỗi lần thấy thêm một chút.
unmute | un-:ngược lại + mute:tắt tiếng | bỏ tắt tiếng → bật lại tiếng
unless | on:ở mức + less:ít hơn | ở mức ít hơn thế → trừ khi | Chữ un- ở đây không phải “không”. Nó vốn là *on less* viết liền.
dislike | dis-:không + like:thích | không thích → không thích
dishonest | dis-:không + honest:trung thực | không trung thực → không trung thực
inevitable | in-:không + evit:tránh + -able:có thể | không thể tránh → không tránh khỏi
inevitably | in-:không + evit:tránh + -ably:một cách có thể | một cách không thể tránh → chắc chắn xảy ra
mistake | mis-:nhầm + take:cầm | cầm nhầm → nhầm lẫn

# e-re | 7 | re-, counter-, sub-… | phần nhỏ đứng trước | 1f504@100,58,56
! Mấy phần này thấy trong rất nhiều từ: *re-* lại, *counter-* đối lại, *sub-* ở dưới, *multi-* nhiều.
replace | re-:lại + place:đặt | đặt cái khác vào chỗ đó → thay thế
rework | re-:lại + work:làm | làm lại → sửa lại
recall | re-:trở lại + call:gọi | gọi trở lại → nhớ lại
remind | re-:lại + mind:tâm trí | đưa lại vào tâm trí → nhắc nhở
recap | re-:lại + cap:đầu mục | nhắc lại các đầu mục → tóm tắt lại | Viết gọn của *recapitulate*. *Cap* là “đầu”, như trong *captain*.
countermeasure | counter-:đối lại + measure:biện pháp | biện pháp đối lại → đối sách
counterpart | counter-:đối diện + part:phần | phần đối diện với mình → người giữ vai trò tương ứng | Bạn làm QE bên này, người làm QE bên khách hàng là *counterpart* của bạn.
subgroup | sub-:ở dưới + group:nhóm | nhóm ở dưới → nhóm con
multitask | multi-:nhiều + task:việc | nhiều việc → làm nhiều việc cùng lúc
withdraw | with-:ngược lại, ra xa + draw:kéo | kéo ngược về → rút ra, rút lui | *With* ngày xưa nghĩa là “chống lại”. Nghĩa “cùng với” có sau.
behave | be-:hẳn + have:giữ | giữ mình → cư xử | *Behave yourself*: giữ mình cho đúng mực.

# e-a | 7 | a- | ở trong trạng thái, ở phía | 1f634@100,58,58
! Chữ *a-* này vốn là *on* (ở, trên) nói nhanh: *on sleep* thành *asleep*. Từ kiểu này đứng sau be: *He is asleep*, không nói *an asleep man*.
asleep | a- + sleep:giấc ngủ | ở trong giấc ngủ → đang ngủ
alive | a- + live:sự sống | ở trong sự sống → còn sống
ahead | a- + head:đầu | ở phía đầu → phía trước
aside | a- + side:bên | ở một bên → sang một bên
abroad | a- + broad:rộng | ra nơi rộng → ở nước ngoài | Ra khỏi nhà, tới nơi rộng lớn hơn. Lâu dần chỉ còn nghĩa ra nước ngoài.
along | a-:dọc, đối mặt + long:dài | theo chiều dài → dọc theo
apart | a-:về phía + part:phần | về một phần riêng → cách xa, riêng ra
ashamed | a- + shame:sự xấu hổ + -ed:bị | bị xấu hổ → xấu hổ
arise | a-:ra, lên + rise:mọc lên | mọc lên → nảy sinh | Chữ a- trong *arise* không phải *on* mà là một phần cổ nghĩa là “ra”.
aware | a-:hẳn + ware:cảnh giác | cảnh giác → nhận biết được | *Ware* cùng gốc với *beware* (coi chừng) và *warn* (cảnh báo).

# e-er | 8 | -er, -or | người hoặc vật làm việc đó | 1f468-200d-1f3eb@62,58,46 1f5a8@140,58,46
! Thêm *-er* vào động từ là ra người làm việc đó, hoặc cái máy làm việc đó: *printer* là thợ in, cũng là máy in.
leader | lead:dẫn đầu + -er | người dẫn đầu → người lãnh đạo
leadership | leader:người lãnh đạo + -ship:vai trò | vai trò người lãnh đạo → sự lãnh đạo
listener | listen:nghe + -er | người nghe → người nghe
speaker | speak:nói + -er | người hoặc vật nói → người nói; cái loa
runner | run:chạy + -er | người chạy → vận động viên chạy
winner | win:thắng + -er | người thắng → người chiến thắng
painter | paint:vẽ, sơn + -er | người vẽ, người sơn → họa sĩ; thợ sơn
printer | print:in + -er | người in, máy in → máy in; thợ in
cooker | cook:nấu + -er | vật để nấu → bếp nấu | Người nấu ăn là *a cook*. *Cooker* là cái bếp.
owner | own:sở hữu + -er | người sở hữu → chủ sở hữu
ownership | owner:chủ sở hữu + -ship:quyền | quyền của chủ → quyền sở hữu
trainer | train:huấn luyện + -er | người huấn luyện → huấn luyện viên
traveler | travel:đi xa + -er | người đi xa → lữ khách
traveller | travel:đi xa + -er | người đi xa → du khách | Cách viết của tiếng Anh Anh, có hai chữ l.
researcher | research:nghiên cứu + -er | người nghiên cứu → nhà nghiên cứu
dealer | deal:mua bán + -er | người mua bán → đại lý, người buôn bán
miner | mine:mỏ + -er | người làm ở mỏ → thợ mỏ
seeker | seek:tìm + -er | người tìm → người tìm kiếm
settler | settle:ổn định chỗ ở + -er | người đến ở hẳn → người đến định cư
sailor | sail:đi thuyền buồm + -or | người đi thuyền buồm → thủy thủ
locker | lock:khóa + -er | thứ khóa được → tủ cá nhân có khóa
marker | mark:đánh dấu + -er | vật để đánh dấu → bút dạ
poster | post:dán lên + -er | thứ được dán lên → áp phích
binder | bind:buộc, đóng tập + -er | vật giữ giấy thành tập → bìa còng
filler | fill:lấp đầy + -er | thứ lấp chỗ trống → từ đệm | *Um*, *uh*, *you know*: lấp khoảng trống khi chưa nghĩ ra.
slider | slide:trượt + -er | phần trượt → thân trượt của thước cặp
modifier | modify:điều chỉnh + -er | thứ điều chỉnh → ký hiệu bổ trợ | Trong GD&T, Ⓜ điều chỉnh cách hiểu dung sai.
prayer | pray:cầu nguyện + -er | việc cầu nguyện → lời cầu nguyện | Từ này đặc biệt: chỉ lời cầu, không chỉ người. Đuôi -er ở đây đến từ tiếng Pháp.
outer | out:ngoài + -er | ở ngoài hơn → phía ngoài | Đuôi -er ở đây là “hơn”, như trong *taller*.

# e-ist | 8 | -ist, -ant, -ee, -ism | người làm nghề đó | 1f9d1-200d-2695@100,58,60
! *-ist* là người theo một nghề hoặc một niềm tin. *-ee* là người nhận việc đó: *trainer* dạy, *trainee* được dạy.
dentist | dent:răng + -ist:người | người làm về răng → nha sĩ
therapist | therapy:trị liệu + -ist:người | người trị liệu → nhà trị liệu
consultant | consult:hỏi ý kiến + -ant:người | người được hỏi ý kiến → chuyên gia tư vấn
trainee | train:huấn luyện + -ee:người được | người được huấn luyện → người học việc
racist | race:chủng tộc + -ist:người tin vào | tin rằng chủng tộc này hơn chủng tộc kia → phân biệt chủng tộc
racism | race:chủng tộc + -ism:tư tưởng | tư tưởng coi chủng tộc này hơn chủng tộc kia → sự phân biệt chủng tộc

# e-ing | 8 | -ing | việc làm đó | 1f3ca@62,58,46 1f3a3@140,58,46
! Thêm *-ing* vào động từ là ra tên của việc: *fish* câu cá, *fishing* việc câu cá.
learning | learn:học + -ing | việc học → việc học
teaching | teach:dạy + -ing | việc dạy → nghề dạy
training | train:huấn luyện + -ing | việc huấn luyện → sự đào tạo
thinking | think:nghĩ + -ing | việc nghĩ → suy nghĩ, tư duy
understanding | understand:hiểu + -ing | việc hiểu → sự hiểu biết | *Understand* = *under* + *stand*, nhưng nghĩa “đứng dưới” không giải thích được “hiểu”. Đừng cố ghép.
hearing | hear:nghe + -ing | việc nghe → thính giác; phiên điều trần | Ở phiên điều trần, người ta ngồi nghe từng bên nói.
running | run:chạy + -ing | việc chạy → môn chạy bộ
racing | race:đua + -ing | việc đua → môn đua
sailing | sail:đi thuyền buồm + -ing | việc đi thuyền buồm → môn chèo thuyền buồm
skiing | ski:trượt tuyết + -ing | việc trượt tuyết → môn trượt tuyết
singing | sing:hát + -ing | việc hát → tiếng hát
fishing | fish:câu cá + -ing | việc câu cá → nghề đánh cá
hunting | hunt:săn + -ing | việc săn → việc săn bắn
farming | farm:làm ruộng + -ing | việc làm ruộng → nghề nông
driving | drive:lái xe + -ing | việc lái xe → việc lái xe
parking | park:đỗ xe + -ing | việc đỗ xe → chỗ đỗ xe
smoking | smoke:hút thuốc + -ing | việc hút thuốc → việc hút thuốc
gaming | game:trò chơi + -ing | việc chơi trò chơi → chơi game
washing | wash:giặt, rửa + -ing | việc giặt → việc giặt; quần áo giặt
breathing | breathe:thở + -ing | việc thở → sự thở
nursing | nurse:chăm người bệnh + -ing | việc chăm người bệnh → nghề điều dưỡng
planning | plan:lên kế hoạch + -ing | việc lên kế hoạch → việc lập kế hoạch
advertising | advertise:quảng cáo + -ing | việc quảng cáo → ngành quảng cáo
trading | trade:buôn bán + -ing | việc buôn bán → việc buôn bán
fighting | fight:đánh nhau + -ing | việc đánh nhau → giao tranh
shooting | shoot:bắn + -ing | việc bắn → việc bắn
bombing | bomb:bom + -ing | việc ném bom → vụ đánh bom
killing | kill:giết + -ing | việc giết → sự giết chóc
suffering | suffer:chịu đau + -ing | việc chịu đau → nỗi đau khổ

# e-ing2 | 8 | -ing (2) | thứ có được từ việc đó | 1f5bc@100,58,60
! Đôi khi *-ing* không chỉ việc mà chỉ kết quả của việc: *draw* vẽ, *a drawing* là một bức vẽ.
drawing | draw:vẽ + -ing | thứ vẽ ra → bức vẽ; bản vẽ
ending | end:kết thúc + -ing | phần kết thúc → đoạn kết
opening | open:mở + -ing | lúc mở ra → lễ khai trương; cơ hội
landing | land:chạm đất + -ing | lúc chạm đất → sự hạ cánh
warning | warn:báo nguy hiểm + -ing | lời báo nguy hiểm → lời cảnh báo
finding | find:tìm thấy + -ing | điều tìm thấy → kết quả nghiên cứu
findings | find:tìm thấy + -ings:những thứ | những điều tìm thấy → các phát hiện, kết quả
booking | book:ghi vào sổ + -ing | việc ghi tên vào sổ → sự đặt chỗ; thẻ phạt | *Book* là quyển sổ. Đặt chỗ thì được ghi tên. Trọng tài ghi tên cầu thủ phạm lỗi cũng gọi là *booking*.
saving | save:để dành + -ing | khoản để dành → tiền tiết kiệm
living | live:sống + -ing | cách để sống → kế sinh nhai
clothing | clothe:mặc đồ cho + -ing | đồ để mặc → quần áo
housing | house:cho chỗ ở + -ing | chỗ để ở → nhà ở
following | follow:đi theo + -ing | cái đi theo sau → tiếp theo; người hâm mộ
surrounding | surround:bao quanh + -ing | cái bao quanh → xung quanh

# e-ing3 | 8 | -ing (3) | việc ở xưởng, ở máy | 1f3ed@100,58,60
! Các từ này bạn gặp hằng ngày ở xưởng và phòng đo. Động từ là thao tác, thêm *-ing* là tên công đoạn.
testing | test:thử + -ing | việc thử → sự kiểm tra, thử nghiệm
scanning | scan:quét + -ing | việc quét → quét (đo quét)
milling | mill:phay, nghiền + -ing | việc phay → phay
stamping | stamp:dập + -ing | việc dập → dập kim loại
tooling | tool:dụng cụ + -ing | bộ dụng cụ → khuôn mẫu, dụng cụ sản xuất
parting | part:tách + -ing | chỗ tách ra → đường phân khuôn | *Parting line* là đường hai nửa khuôn tách khỏi nhau.
cooling | cool:làm nguội + -ing | việc làm nguội → hệ thống làm mát
heating | heat:làm nóng + -ing | việc làm nóng → hệ thống sưởi
warming | warm:ấm lên + -ing | việc ấm lên → sự nóng lên
lighting | light:chiếu sáng + -ing | việc chiếu sáng → hệ thống chiếu sáng
printing | print:in + -ing | việc in → nghề in
making | make:làm ra + -ing | việc làm ra → quá trình làm ra
packaging | package:gói + -ing | thứ để gói → bao bì
screening | screen:cái sàng + -ing | việc sàng → sàng lọc, kiểm tra | *Screen* cũng là tấm lưới sàng. Cho mọi thứ qua lưới để giữ lại cái cần xem kỹ.
timing | time:canh giờ + -ing | việc canh giờ → sự canh thời điểm
folding | fold:gấp + -ing | gấp lại được → gấp được
matching | match:khớp + -ing | khớp với nhau → khớp nhau
working | work:làm việc + -ing | khi làm việc → (thuộc về) làm việc
flying | fly:bay + -ing | đang bay → đang bay
leading | lead:dẫn đầu + -ing | đang dẫn đầu → hàng đầu
missing | miss:thiếu + -ing | đang thiếu → bị mất, bị thiếu
willing | will:ý muốn + -ing | đang có ý muốn → sẵn lòng
sporting | sport:thể thao + -ing | về thể thao → (thuộc) thể thao

# e-ing4 | 8 | -ing (4) | làm người ta thấy như vậy | 1f631@100,58,58
! Tính từ *-ing* tả thứ gây ra cảm giác. *A shocking story* gây sốc. Người bị sốc là *shocked*, xem nhóm *-ed*.
amusing | amuse:làm vui + -ing | làm người ta vui → buồn cười, thú vị
annoying | annoy:làm bực + -ing | làm người ta bực → gây khó chịu
astonishing | astonish:làm kinh ngạc + -ing | làm người ta kinh ngạc → đáng kinh ngạc
challenging | challenge:thách thức + -ing | thách thức người ta → đầy thử thách
charming | charm:làm mê + -ing | làm người ta mê → duyên dáng
embarrassing | embarrass:làm ngượng + -ing | làm người ta ngượng → gây ngượng
entertaining | entertain:giải trí cho + -ing | làm người ta giải trí → thú vị
fascinating | fascinate:cuốn hút + -ing | cuốn hút người ta → cực kỳ hấp dẫn
frightening | frighten:làm sợ + -ing | làm người ta sợ → đáng sợ
relaxing | relax:thư giãn + -ing | làm người ta thư giãn → dễ chịu
shocking | shock:làm sốc + -ing | làm người ta sốc → gây sốc
stunning | stun:làm choáng + -ing | làm người ta choáng → đẹp choáng ngợp

# e-ed | 8 | -ed | bị, được, đã | 1f633@100,58,58
! Tính từ *-ed* tả người nhận cảm giác, hoặc vật đã được làm như vậy.
amazed | amaze:làm kinh ngạc + -ed | bị làm kinh ngạc → kinh ngạc
annoyed | annoy:làm bực + -ed | bị làm bực → bực mình
embarrassed | embarrass:làm ngượng + -ed | bị làm ngượng → ngượng
frightened | frighten:làm sợ + -ed | bị làm sợ → sợ hãi
scared | scare:dọa + -ed | bị dọa → sợ
shocked | shock:làm sốc + -ed | bị sốc → bàng hoàng
worried | worry:lo + -ed | đang có nỗi lo → lo lắng
delighted | delight:làm vui sướng + -ed | được làm vui sướng → rất vui mừng
relaxed | relax:thư giãn + -ed | đã thư giãn → thoải mái
closed | close:đóng + -ed | đã đóng → đóng cửa
connected | connect:nối + -ed | được nối → có liên quan
crowded | crowd:đám đông + -ed | có đám đông → đông đúc
colored | color:màu + -ed | có màu → có màu
curved | curve:đường cong + -ed | có đường cong → cong
shaped | shape:hình dạng + -ed | có hình dạng → có hình (gì đó)
skilled | skill:kỹ năng + -ed | có kỹ năng → lành nghề
talented | talent:tài năng + -ed | có tài năng → tài năng
armed | arm:vũ khí + -ed | có vũ khí → có vũ trang | *Arms* ngoài nghĩa “cánh tay” còn là “vũ khí”, hai từ khác gốc.
based | base:nền, chân đế + -ed | đặt trên một nền → dựa trên
balanced | balance:cân bằng + -ed | đã được cân → cân bằng
fixed | fix:gắn chặt + -ed | đã gắn chặt → cố định
limited | limit:giới hạn + -ed | bị giới hạn → có hạn
engaged | engage:hứa, ràng buộc + -ed | đã hứa với nhau → đã đính hôn
divorced | divorce:ly hôn + -ed | đã ly hôn → đã ly hôn
retired | retire:rút về + -ed | đã rút về → đã nghỉ hưu

# e-ly | 8 | -ly | một cách | 1f422@100,58,58
! Thêm *-ly* vào tính từ là ra cách làm: *slow* chậm, *slowly* một cách chậm. *Happy* bỏ y thêm i: *happily*.
slowly | slow:chậm + -ly | một cách chậm → chậm rãi
quietly | quiet:yên lặng + -ly | một cách yên lặng → lặng lẽ
loudly | loud:to tiếng + -ly | một cách to tiếng → ồn ào, to
easily | easy:dễ + -ly | một cách dễ → dễ dàng
happily | happy:vui + -ly | một cách vui → vui vẻ
sadly | sad:buồn + -ly | một cách buồn → buồn bã
badly | bad:tệ + -ly | một cách tệ → tệ, nghiêm trọng
carefully | careful:cẩn thận + -ly | một cách cẩn thận → cẩn thận
differently | different:khác + -ly | một cách khác → theo cách khác
suddenly | sudden:bất ngờ + -ly | một cách bất ngờ → đột nhiên
freely | free:tự do + -ly | một cách tự do → tự do
openly | open:mở + -ly | một cách mở → công khai
closely | close:gần + -ly | một cách gần → sát, kỹ lưỡng
strongly | strong:mạnh + -ly | một cách mạnh → mạnh mẽ
rapidly | rapid:nhanh + -ly | một cách nhanh → nhanh chóng
steadily | steady:đều + -ly | một cách đều → đều đặn
seriously | serious:nghiêm trọng + -ly | một cách nghiêm trọng → nghiêm túc; nghiêm trọng
severely | severe:nặng nề + -ly | một cách nặng nề → nghiêm trọng
sincerely | sincere:chân thành + -ly | một cách chân thành → trân trọng (cuối thư)
deliberately | deliberate:có tính toán + -ly | một cách có tính toán → cố ý
desperately | desperate:tuyệt vọng + -ly | một cách tuyệt vọng → cực kỳ (cần)
thoroughly | thorough:kỹ + -ly | một cách kỹ → kỹ lưỡng
consistently | consistent:trước sau như một + -ly | trước sau như một → nhất quán, ổn định
efficiently | efficient:hiệu quả + -ly | một cách hiệu quả → hiệu quả
automatically | automatic:tự động + -ally | một cách tự động → tự động | Từ kết thúc bằng -ic thì thêm *-ally*, đọc nhanh thành “-li”.
emotionally | emotional:thuộc cảm xúc + -ly | về cảm xúc → về mặt cảm xúc
extensively | extensive:rộng + -ly | một cách rộng → rộng rãi, kỹ lưỡng
dramatically | dramatic:như kịch + -ally | mạnh như trên sân khấu → đột ngột và mạnh
remarkably | remarkable:đáng chú ý + -ly | một cách đáng chú ý → đáng kinh ngạc

# e-ly2 | 8 | -ly (2) | bao nhiêu, bao lâu | 1f4c5@62,58,44 1f4ca@140,58,44
! Nhóm này trả lời “nhiều cỡ nào” hoặc “lúc nào”. Vài từ đi xa nghĩa gốc: *hard* là chăm, nhưng *hardly* là “hầu như không”.
daily | day:ngày + -ly:mỗi | mỗi ngày → hằng ngày
weekly | week:tuần + -ly:mỗi | mỗi tuần → hằng tuần
monthly | month:tháng + -ly:mỗi | mỗi tháng → hằng tháng
annually | annual:của một năm + -ly | theo từng năm → hằng năm
recently | recent:gần đây + -ly | trong thời gian gần đây → gần đây
lately | late:muộn, gần đây + -ly | trong lúc mới đây → gần đây | *Late* là “muộn”. *Lately* không phải “một cách muộn”.
newly | new:mới + -ly | vừa mới → mới (vừa)
shortly | short:ngắn + -ly | sau một lúc ngắn → ngay, chẳng bao lâu
formerly | former:trước kia + -ly | vào lúc trước kia → trước đây
frequently | frequent:hay xảy ra + -ly | một cách hay xảy ra → thường xuyên
occasionally | occasional:thỉnh thoảng + -ly | theo từng dịp → thỉnh thoảng
rarely | rare:hiếm + -ly | một cách hiếm → hiếm khi
permanently | permanent:mãi mãi + -ly | một cách mãi mãi → vĩnh viễn
ultimately | ultimate:cuối cùng + -ly | ở điểm cuối cùng → rốt cuộc
firstly | first:đầu tiên + -ly | ở chỗ đầu tiên → thứ nhất
nearly | near:gần + -ly | ở mức gần → gần như
hardly | hard:khó, vất vả + -ly | khó lắm mới được → hầu như không | *I hardly slept*: khó lắm mới ngủ được, tức là gần như không ngủ.
barely | bare:trơ trọi + -ly | trơ trọi, không dư gì → vừa đủ, hầu như không
fully | full:đầy + -ly | một cách đầy → đầy đủ, hoàn toàn
totally | total:tổng, toàn bộ + -ly | toàn bộ → hoàn toàn
truly | true:thật + -ly | một cách thật → thực sự
highly | high:cao + -ly | ở mức cao → rất
deeply | deep:sâu + -ly | ở mức sâu → sâu sắc
greatly | great:lớn + -ly | ở mức lớn → rất nhiều
heavily | heavy:nặng + -ly | ở mức nặng → nhiều, nặng nề
slightly | slight:nhỏ + -ly | ở mức nhỏ → hơi, một chút
fairly | fair:vừa phải, công bằng + -ly | ở mức vừa phải → khá
roughly | rough:thô + -ly | một cách thô → khoảng, xấp xỉ | Mặt thô thì chưa gọt kỹ. Con số *roughly* là con số chưa gọt kỹ.
approximately | approximate:gần đúng + -ly | một cách gần đúng → khoảng, xấp xỉ
largely | large:lớn + -ly | phần lớn → chủ yếu
mainly | main:chính + -ly | phần chính → chủ yếu
mostly | most:nhiều nhất + -ly | phần nhiều nhất → phần lớn
broadly | broad:rộng + -ly | nhìn rộng → nói chung
widely | wide:rộng + -ly | một cách rộng → rộng rãi
basically | basic:cơ bản + -ally | về phần cơ bản → về cơ bản
considerably | considerable:đáng kể + -ly | một cách đáng kể → đáng kể
sufficiently | sufficient:đủ + -ly | một cách đủ → đủ
necessarily | necessary:cần thiết + -ly | một cách cần thiết → nhất thiết
hopefully | hopeful:đầy hy vọng + -ly | với đầy hy vọng → hy vọng là

# e-ly3 | 8 | -ly (3) | có vẻ, giống như | 1f60a@100,58,58
! Đuôi *-ly* cũng tạo ra tính từ khi đứng sau danh từ: *friend* → *friendly*. Đừng nhầm chúng với trạng từ.
lively | live:sống + -ly | đầy sức sống → sôi nổi
lovely | love:yêu + -ly | đáng yêu → đẹp, dễ thương
lonely | lone:một mình (alone) + -ly | ở một mình → cô đơn
deadly | dead:chết + -ly | gây ra cái chết → chết người
elderly | elder:lớn tuổi hơn + -ly | thuộc lớp lớn tuổi → cao tuổi
likely | like:giống + -ly | giống như sẽ xảy ra → có khả năng

# e-y | 8 | -y, -ry | có nhiều thứ đó; nghề, việc | 1f327@100,58,60
! Thêm *-y* vào danh từ là “có nhiều thứ đó”: *noise* tiếng ồn, *noisy* ồn ào. *-ry* là nghề hoặc việc.
noisy | noise:tiếng ồn + -y:có nhiều | có nhiều tiếng ồn → ồn ào
lucky | luck:vận may + -y:có | có vận may → may mắn
risky | risk:rủi ro + -y:có nhiều | có nhiều rủi ro → mạo hiểm
sticky | stick:dính + -y:hay | hay dính → dính
wealthy | wealth:của cải + -y:có nhiều | có nhiều của cải → giàu có
guilty | guilt:tội + -y:có | có tội → có tội; cảm thấy có lỗi
heavy | heave:nhấc lên một cách nặng nhọc + -y:hay, phải | phải gắng sức mới nhấc lên → nặng
steady | stead:chỗ đứng + -y:có | có chỗ đứng chắc → ổn định, đều đặn
tidy | tide:thời gian, đúng lúc + -y:có | đúng lúc → gọn gàng | *Tide* xưa nghĩa là “thời điểm” (thủy triều lên đúng giờ). Từ “đúng lúc, đúng chỗ” thành “gọn gàng”.
honesty | honest:trung thực + -y:tính | tính trung thực → sự trung thực
entry | enter:đi vào + -y:việc | việc đi vào → sự đi vào; bài dự thi
poverty | pover:nghèo (poor) + -ty:sự | sự nghèo → sự nghèo đói
frequency | frequent:hay xảy ra + -cy:mức | mức hay xảy ra → tần suất
chemistry | chemist:nhà hóa học + -ry:nghề | nghề của nhà hóa học → hóa học
poetry | poet:nhà thơ + -ry:việc | việc của nhà thơ → thơ ca
robbery | rob:cướp + -ery:việc | việc cướp → vụ cướp

# e-ness | 8 | -ness | sự, tính, độ | 1f311@100,58,58
! *-ness* đứng sau tính từ, biến nó thành danh từ: *happy* vui, *happiness* niềm vui.
happiness | happy:hạnh phúc + -ness | sự hạnh phúc → niềm hạnh phúc
darkness | dark:tối + -ness | sự tối → bóng tối
illness | ill:ốm + -ness | sự ốm → bệnh
weakness | weak:yếu + -ness | chỗ yếu → điểm yếu
fitness | fit:khỏe + -ness | sự khỏe → thể lực
goodness | good:tốt + -ness | sự tốt → sự tốt lành
awareness | aware:nhận biết + -ness | sự nhận biết → nhận thức
flatness | flat:phẳng + -ness | độ phẳng → độ phẳng

# e-ful | 8 | -ful, -less | đầy; không có | 1f95b@62,58,46 1fad9@140,58,46
! Hai đuôi ngược nhau. *-ful* là “đầy” (*full* bớt một chữ l), *-less* là “không có”.
careful | care:sự cẩn thận + -ful:đầy | đầy sự cẩn thận → cẩn thận
careless | care:sự cẩn thận + -less:không có | không có sự cẩn thận → bất cẩn
helpful | help:sự giúp đỡ + -ful:đầy | đầy sự giúp đỡ → có ích; hay giúp
harmful | harm:sự hại + -ful:đầy | đầy sự hại → có hại
cheerful | cheer:sự vui + -ful:đầy | đầy sự vui → vui vẻ
colorful | color:màu sắc + -ful:đầy | đầy màu sắc → nhiều màu
peaceful | peace:hòa bình + -ful:đầy | đầy hòa bình → hòa bình, ôn hòa
homeless | home:nhà + -less:không có | không có nhà → vô gia cư

# e-able | 8 | -able | có thể, đáng | 1f44d@100,58,58
! *-able* là “có thể”. Đọc ngược từ sau ra trước: *affordable* = có thể + mua nổi.
affordable | afford:mua nổi + -able | có thể mua nổi → vừa túi tiền
enjoyable | enjoy:thích thú + -able | có thể làm mình thích thú → thú vị
remarkable | remark:nhận xét + -able | đáng để nhận xét → đáng chú ý
considerable | consider:cân nhắc + -able | đáng để cân nhắc → đáng kể
sustainable | sustain:giữ vững + -able | có thể giữ vững → bền vững
traceability | trace:lần theo dấu + -ability:khả năng | khả năng lần theo dấu → tính truy xuất nguồn gốc

# e-ion | 8 | -ion, -ation | việc, sự, kết quả | 1f517@100,58,58
! Đuôi *-ion* biến động từ thành danh từ. Trọng âm luôn nằm ngay trước nó: *conneCtion*, *inviTAtion*.
connection | connect:nối + -ion | sự nối → sự kết nối
discussion | discuss:thảo luận + -ion | việc thảo luận → cuộc thảo luận
combination | combine:kết hợp + -ation | việc kết hợp → sự kết hợp
invitation | invite:mời + -ation | việc mời → lời mời
examination | examine:xem xét kỹ + -ation | việc xem xét kỹ → sự kiểm tra; kỳ thi
exploration | explore:khám phá + -ation | việc khám phá → sự khám phá
installation | install:lắp đặt + -ation | việc lắp đặt → sự lắp đặt
consideration | consider:cân nhắc + -ation | việc cân nhắc → sự cân nhắc
interpretation | interpret:giải nghĩa + -ation | việc giải nghĩa → cách hiểu
limitation | limit:giới hạn + -ation | chỗ bị giới hạn → hạn chế
investigation | investigate:điều tra + -ion | việc điều tra → cuộc điều tra
calibration | calibrate:hiệu chuẩn + -ion | việc hiệu chuẩn → sự hiệu chuẩn
iteration | iterate:lặp lại + -ion | việc lặp lại → vòng lặp
pollution | pollute:làm bẩn + -ion | việc làm bẩn → sự ô nhiễm
expansion | expand:mở rộng + -sion | việc mở rộng → sự mở rộng | *Expand* bỏ chữ d trước *-sion*, giống *extend* → *extension*.

# e-ment | 8 | -ment | việc; kết quả của việc | 1f4b5@100,58,58
! *-ment* cũng biến động từ thành danh từ. Không có quy tắc chọn *-ion* hay *-ment*, nên nhớ theo cặp.
payment | pay:trả tiền + -ment | việc trả tiền → sự thanh toán
improvement | improve:cải thiện + -ment | việc cải thiện → sự cải tiến
development | develop:phát triển + -ment | việc phát triển → sự phát triển
arrangement | arrange:sắp xếp + -ment | việc sắp xếp → sự sắp xếp, thỏa thuận
equipment | equip:trang bị + -ment | đồ được trang bị → thiết bị
government | govern:cai quản + -ment | bộ máy cai quản → chính phủ
retirement | retire:nghỉ hưu + -ment | việc nghỉ hưu → sự nghỉ hưu
alignment | align:xếp thẳng hàng + -ment | việc xếp thẳng hàng → căn chỉnh; hệ tọa độ chi tiết | Trên CMM, *alignment* là đặt trục tọa độ thẳng theo các chuẩn của chi tiết.
placement | place:đặt vào chỗ + -ment | việc đặt vào chỗ → sự sắp xếp chỗ; thực tập

# e-al | 8 | -al, -ive, -ance | thuộc về; việc, sự | 2708@100,58,58
! *-al* thường tạo tính từ “thuộc về”. Vài từ lại là danh từ chỉ việc: *arrive* → *arrival*.
arrival | arrive:đến + -al:việc | việc đến → sự đến nơi
entrance | enter:đi vào + -ance:chỗ, việc | chỗ đi vào → lối vào
performance | perform:trình diễn, thực hiện + -ance:việc | việc trình diễn → màn trình diễn; hiệu suất
practical | practice:thực hành + -al:thuộc về | thuộc về thực hành → thực tế
chemical | chemic:hóa học + -al:thuộc về | thuộc về hóa học → hóa chất
digital | digit:ngón tay, chữ số + -al:thuộc về | thuộc về chữ số → kỹ thuật số | Latin *digitus* là ngón tay. Người ta đếm bằng ngón tay, nên *digit* thành chữ số.
optical | optic:mắt, nhìn + -al:thuộc về | thuộc về việc nhìn → quang học
external | extern:bên ngoài + -al:thuộc về | thuộc về bên ngoài → bên ngoài
virtual | virtue:sức, giá trị + -al:thuộc về | có giá trị như thật → ảo; gần như hoàn toàn | Không phải vật thật nhưng dùng được như thật: *virtual meeting*.
alternative | alternate:luân phiên + -ive:có tính | cái thay phiên được → lựa chọn khác

# e-ic | 8 | -ic, -ics, -ous | có tính chất đó | 1f3a8@100,58,58
artistic | artist:nghệ sĩ + -ic:có tính | có tính nghệ sĩ → (thuộc) nghệ thuật
realistic | realist:người nhìn sự thật + -ic:có tính | nhìn đúng sự thật → thực tế
optimistic | optimist:người lạc quan + -ic:có tính | có tính người lạc quan → lạc quan
enthusiastic | enthusiast:người mê say + -ic:có tính | có tính người mê say → nhiệt tình
dramatic | drama:kịch + -tic:có tính | như trong kịch → kịch tính; đột ngột và lớn
automatic | automat:tự chuyển động + -ic:có tính | có tính tự chuyển động → tự động
mathematics | mathemat:điều học được + -ics:môn học | môn của những điều học được → toán học
humorous | humor:sự hài hước + -ous:có | có sự hài hước → hài hước
poisonous | poison:chất độc + -ous:có | có chất độc → có độc

# e-en | 8 | -en | làm cho; bằng chất liệu; đã bị | 1f528@62,58,42 1fab5@140,58,46
! Một đuôi, ba việc. *Tighten* làm cho chặt. *Wooden* bằng gỗ. *Broken* đã bị vỡ.
tighten | tight:chặt + -en:làm cho | làm cho chặt → siết chặt
strengthen | strength:sức mạnh + -en:làm cho | làm cho có sức mạnh → củng cố
frighten | fright:nỗi sợ + -en:làm cho | làm cho có nỗi sợ → làm sợ hãi
fasten | fast:chắc chắn + -en:làm cho | làm cho chắc → thắt, cài chặt | *Fast* xưa là “chắc, đứng yên”. *Fast asleep* là ngủ say. Chữ t trong *fasten* không đọc.
wooden | wood:gỗ + -en:bằng | bằng gỗ → bằng gỗ
golden | gold:vàng + -en:bằng | bằng vàng → vàng óng
broken | broke:vỡ (break) + -en:đã bị | đã bị vỡ → bị hỏng, bị gãy
spoken | spoke:nói (speak) + -en:được | được nói ra → (thuộc) lời nói
written | write:viết + -en:được | được viết ra → bằng văn bản

# e-th | 8 | -th, -t | độ, sự | 1f4cf@100,58,60
! Một đuôi rất cổ của tiếng Anh. Nguyên âm bên trong thường đổi: *long* → *length*, *strong* → *strength*, *deep* → *depth*.
length | long:dài + -th | độ dài → chiều dài
depth | deep:sâu + -th | độ sâu → độ sâu
strength | strong:mạnh + -th | độ mạnh → sức mạnh
height | high:cao + -t | độ cao → chiều cao
weight | weigh:cân + -t | số cân được → cân nặng
growth | grow:lớn lên + -th | sự lớn lên → sự tăng trưởng
truth | true:thật + -th | sự thật → sự thật
wealth | weal:sự sung túc (well) + -th | sự sung túc → sự giàu có
death | dead:chết + -th | sự chết → cái chết
theft | thief:kẻ trộm + -t | việc của kẻ trộm → vụ trộm
thought | think:nghĩ + -t | điều nghĩ ra → ý nghĩ
speech | speak:nói + -ch | điều nói ra → bài phát biểu
laughter | laugh:cười + -ter | tiếng của việc cười → tiếng cười

# e-ship | 8 | -ship, -hood, -dom | tình trạng, vai trò, thời kỳ | 1f91d@100,58,58
friendship | friend:bạn + -ship:tình trạng | tình trạng là bạn → tình bạn
membership | member:thành viên + -ship:tư cách | tư cách thành viên → tư cách thành viên
internship | intern:thực tập sinh + -ship:giai đoạn | giai đoạn làm thực tập sinh → kỳ thực tập
childhood | child:trẻ con + -hood:thời kỳ | thời còn là trẻ con → thời thơ ấu
neighborhood | neighbor:hàng xóm + -hood:khu, cộng đồng | khu của những người hàng xóm → khu phố
freedom | free:tự do + -dom:tình trạng | tình trạng tự do → sự tự do
wisdom | wise:khôn ngoan + -dom:tính | tính khôn ngoan → sự khôn ngoan
knowledge | know:biết + -ledge:sự | sự biết → kiến thức
acknowledge | ac-:nhận + knowledge:sự biết | cho biết là mình đã biết → thừa nhận; xác nhận đã nhận | *Please acknowledge this email*: hãy cho tôi biết bạn đã nhận.

# e-ity | 8 | -ity, -age, -ize | tính, độ, mức; làm thành | 1f321@100,58,58
reality | real:thật + -ity:tính, điều | điều có thật → thực tế
humidity | humid:ẩm + -ity:độ | độ ẩm → độ ẩm
linearity | linear:theo đường thẳng + -ity:độ | độ theo đường thẳng → độ tuyến tính
perpendicularity | perpendicular:vuông góc + -ity:độ | độ vuông góc → độ vuông góc
shortage | short:thiếu + -age:mức | mức thiếu → sự thiếu hụt
shrinkage | shrink:co lại + -age:mức | mức co lại → độ co ngót
warpage | warp:cong vênh + -age:mức | mức cong vênh → độ cong vênh
teenage | teen:từ 13 đến 19 + age:tuổi | tuổi từ thirteen đến nineteen → (thuộc) tuổi thiếu niên | Từ này là ghép với *age* (tuổi), không phải đuôi *-age*.
realize | real:thật + -ize:làm thành | thấy nó thành thật trong đầu → nhận ra
randomize | random:ngẫu nhiên + -ize:làm thành | làm thành ngẫu nhiên → xáo trộn ngẫu nhiên

# e-ward | 8 | -ward, -ern | về hướng; ở phía | 1f9ed@100,58,60
! *-ward* chỉ hướng. *-ern* đi sau tên bốn phương: *north* → *northern*.
forward | for:phía trước (fore) + -ward:về hướng | về hướng trước → về phía trước
backwards | back:phía sau + -wards:về hướng | về hướng sau → lùi, ngược lại
towards | to:tới + -wards:về hướng | về hướng tới đó → về phía
afterwards | after:sau + -wards:về hướng | về phía sau đó → sau đó
northern | north:phía bắc + -ern:ở | ở phía bắc → (ở) phía bắc
southern | south:phía nam + -ern:ở | ở phía nam → (ở) phía nam
eastern | east:phía đông + -ern:ở | ở phía đông → (ở) phía đông
western | west:phía tây + -ern:ở | ở phía tây → (ở) phía tây
`);
