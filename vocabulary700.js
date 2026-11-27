// Each block follows one supplied image, rows 1–50. Existing phrase IDs remain unchanged.
const VOCABULARY_PAGES = [
`heavy-duty|adj.|mạnh mẽ, bền bỉ
subtotal|n.|tổng phụ, tạm tính
appropriate|adj.|phù hợp, thích hợp
latest|adj.|mới nhất, gần đây
establish|v.|thành lập, thiết lập
adolescent|n.|thanh thiếu niên
serve|v.|phục vụ, cung cấp
refreshment|n.|đồ ăn nhẹ, thức uống
expire|v.|hết hạn, kết thúc
renew|v.|gia hạn, kéo dài
qualify|v.|có đủ điều kiện, đủ khả năng
reflect|v.|phản ánh, thể hiện
patronage|n.|sự ủng hộ (mua hàng)
label|v.|dán nhãn, phân loại
ensure|v.|đảm bảo, chắc chắn
aquarium|n.|thủy cung, bể cá
value|n.|giá trị
expertise|n.|kiến thức chuyên môn
optimal|adj.|tối ưu, tốt nhất
inhabitant|n.|động vật cư trú, cư dân
measure|v.|đo lường
accurate|adj.|chính xác
instruction|n.|hướng dẫn, chỉ thị
dip|v.|nhúng, hạ xuống
lid|n.|nắp
spotless|adj.|không vết bẩn, sạch sẽ
patented|adj.|được cấp bằng sáng chế
grease|n.|dầu mỡ
grime|n.|vết bẩn, bụi bẩn
dissolve|v.|hòa tan, phân hủy
cookware|n.|dụng cụ nấu ăn
sparkling|adj.|lấp lánh
transit|n.|giao thông, vận chuyển
facilitate|v.|tạo điều kiện, làm cho dễ dàng
operate|v.|vận hành, hoạt động
apply|v.|áp dụng, nộp đơn
delivery|n.|hàng giao, sự giao hàng
sincerely|adv.|chân thành
crate|n.|thùng gỗ, chiếc hộp
adjust|v.|điều chỉnh, thích nghi
duty|n.|nhiệm vụ, nghĩa vụ
assure|v.|cam đoan, đảm bảo
compensate|v.|bồi thường, đền bù
inconvenience|n.|sự bất tiện
oversight|n.|sơ suất, bỏ sót
complimentary|adj.|miễn phí, khen ngợi
resolution|n.|giải pháp, quyết định
reveal|v.|tiết lộ, bộc lộ
state-of-the-art|adj.|hiện đại nhất
congestion|n.|tắc nghẽn giao thông`,
`exhibition|n.|triển lãm, cuộc trưng bày
current|adj.|hiện tại, đang diễn ra
aspect|n.|khía cạnh, diện mạo
approve|v.|phê duyệt, tán thành
beautification|n.|sự làm đẹp, trang trí
unanimous|adj.|nhất trí, đồng lòng
vote|v.|bỏ phiếu
landscaping|n.|việc làm đẹp cảnh quan
renovation|n.|sự cải tạo, sửa chữa
dock|n.|bến tàu, cầu cảng
berth|n.|bến neo đậu, chỗ đỗ tàu
cuisine|n.|ẩm thực, món ăn
redecorate|v.|trang trí lại, sửa sang lại
highlight|n.|điểm nổi bật, phần quan trọng nhất
regional|adj.|thuộc khu vực, địa phương
muralist|n.|họa sĩ vẽ tranh tường
reside|v.|cư trú, sinh sống
province|n.|tỉnh, địa phương
spokesperson|n.|người phát ngôn
urban|adj.|thuộc đô thị, thành thị
condition|n.|điều kiện, hoàn cảnh
showcase|v.|trưng bày, phô diễn
honor|n.|vinh dự, danh dự
feature|v.|có đặc điểm là, nổi bật với
reasonable|adj.|hợp lý, vừa phải
fork out|phr.|chi tiền, bấm bụng trả tiền
destination|n.|điểm đến, nơi tới
fleet|n.|đội xe, đội tàu, đội bay
allowance|n.|hạn mức, lượng cho phép
free of charge|phr.|miễn phí
affordable|adj.|giá cả phải chăng
inquiry|n.|câu hỏi, thắc mắc
celebrate|v.|ăn mừng, kỷ niệm
anniversary|n.|ngày kỷ niệm
confirm|v.|xác nhận, khẳng định
explore|v.|khám phá, khảo sát
anxious|adj.|nôn nóng, khao khát
raffle|n.|buổi rút thăm may mắn
underscore|v.|nhấn mạnh, gạch chân
questionnaire|n.|bảng câu hỏi khảo sát
overwhelmingly|adv.|một cách áp đảo, vô cùng
portrait|n.|chân dung, ảnh chân dung
adjacent|adj.|liền kề, kế bên
dormitory|n.|ký túc xá
tow|v.|kéo, cẩu (xe)
dean|n.|trưởng khoa, hiệu trưởng
fluorescent|n.|đèn huỳnh quang
guarantee|v.|đảm bảo, bảo hành
fixture|n.|đồ đạc cố định, thiết bị lắp đặt
fragile|adj.|dễ vỡ, mỏng manh`,
`housekeeping|n.|công việc dọn dẹp, quản lý nhà cửa
residential|adj.|thuộc khu dân cư, nhà ở
biweekly|adj.|hai tuần một lần
dust|v.|phủ bụi, quét bụi
disinfect|v.|khử trùng, sát trùng
upholstery|n.|bọc ghế, vải bọc (sofa)
clutter|n.|đồ đạc lộn xộn, sự bừa bộn
household|adj.|thuộc gia đình, hộ gia đình
courteous|adj.|lịch sự, nhã nhặn
gear|n.|thiết bị, dụng cụ
headquarters|n.|trụ sở chính
interact|v.|tương tác, giao tiếp
unruly|adj.|bướng bỉnh, khó kiểm soát
accommodation|n.|chỗ ở, sự thích nghi
arrangement|n.|sự sắp xếp, kế hoạch
rejection|n.|sự từ chối, sự loại bỏ
completion|n.|sự hoàn thành
cobblestone|n.|đá cuội
fountain|n.|đài phun nước, nguồn
revitalize|v.|tái tạo, làm sống lại
thriving|adj.|phát triển thịnh vượng
eatery|n.|quán ăn, nhà hàng
obey|v.|tuân thủ, nghe lời
designated|adj.|được chỉ định, được bổ nhiệm
pit|n.|hố, cái lỗ
bundle|n.|bó, gói, bưu kiện
put out|phr.|dập lửa
unwanted|adj.|không mong muốn
fire extinguisher|phr.|bình chữa cháy
cooperate|v.|hợp tác, phối hợp
destructive|adj.|mang tính phá hủy, tàn phá
browse|v.|xem qua, duyệt (web, sách)
simplify|v.|đơn giản hóa
accidentally|adv.|vô tình, tình cờ
analysis|n.|kết quả phân tích, sự phân tích
incorporate|v.|tích hợp, sáp nhập
marble|n.|đá cẩm thạch
stock|n.; v.|hàng tồn kho; tích trữ, cung cấp
import|v.|nhập khẩu
domestically|adv.|trong nước, nội địa
disturbance|n.|sự xáo trộn, sự làm phiền
proprietor|n.|chủ sở hữu, người quản lý
follow suit|phr.|làm theo, bắt chước
press conference|phr.|buổi họp báo
reach|v.|đạt tới, tiếp cận
convince|v.|thuyết phục
iconic|adj.|mang tính biểu tượng
selective|adj.|có chọn lọc, kỹ tính
address|v.|giải quyết, xử lý (vấn đề)
approach|n.|phương pháp, cách tiếp cận`,
`wary|adj.|cảnh giác, thận trọng
backlog|n.|lượng việc tồn đọng, hàng tồn
eliminate|v.|loại bỏ, xóa bỏ
ongoing|adj.|đang diễn ra, tiếp diễn
ramp|n.|lối vào, đường dốc
malfunctioning|adj.|bị lỗi, hoạt động sai
shrub|n.|bụi cây, cây bụi
infrastructure|n.|cơ sở hạ tầng
halt|v.|tạm dừng, dừng lại
extensive|adj.|diện rộng, rộng lớn
negotiation|n.|sự đàm phán, thương lượng
allot|v.|phân bổ, giao cho
headliner|n.|ngôi sao chính, nhân vật nổi tiếng
acclaimed|adj.|được hoan nghênh, đánh giá cao
eclectic|adj.|đa dạng, chiết trung
an assortment of|phr.|nhiều loại, sự kết hợp đa dạng
rear|n.; adj.|phía sau; thuộc phía sau
boisterous|adj.|ồn ào, náo nhiệt
economical|adj.|tiết kiệm, kinh tế
on behalf of|phr.|thay mặt cho
encounter|v.|bắt gặp, chạm trán
excursion|n.|chuyến tham quan, dã ngoại
availability|n.|sự có sẵn, tình trạng còn hàng
rare|adj.|hiếm, hiếm có
manor|n.|dinh thự, trang trại
regrettably|adv.|thật đáng tiếc, đáng buồn là
inventory|n.|hàng tồn kho, danh mục hàng hóa
memorabilia|n.|kỷ vật, đồ lưu niệm
commemorative|adj.|để kỷ niệm (nhân vật, sự kiện)
assemble|v.|tập hợp, thu thập
span|v.|bao gồm, bao quát (một phạm vi rộng hoặc nhiều thứ)
slightly|adv.|hơi, một chút
majority|n.|phần lớn, đa số
reoccur|v.|tái diễn, xảy ra lại
on a daily basis|phr.|hằng ngày
consistent|adj.|nhất quán, đồng bộ
payroll|n.|bảng lương, danh sách trả lương
installation|n.|sự lắp đặt, thiết bị
entrust|v.|giao phó, ủy thác
precious|adj.|quý giá, đắt giá
possession|n.|tài sản, vật sở hữu
individual|n.; adj.|cá nhân; riêng lẻ
custom-made|adj.|may đo, làm theo yêu cầu
temperature|n.|nhiệt độ
determine|v.|xác định, quyết định
certificate|n.|chứng chỉ, giấy chứng nhận
moisture|n.|độ ẩm, hơi ẩm
donate|v.|quyên góp, hiến tặng
eligible|adj.|đủ điều kiện, đủ tiêu chuẩn
dimension|n.|kích thước, quy mô`,
`on the right foot|phr.|thuận lợi, đúng hướng
nutritious|adj.|bổ dưỡng, giàu dinh dưỡng
artificial|adj.|nhân tạo
additive|n.|chất phụ gia
promising|adj.|đầy hứa hẹn, triển vọng
candidate|n.|ứng viên, ứng cử viên
fit|n.; v.|người hoặc vật phù hợp; phù hợp
vacancy|n.|vị trí trống, khoảng trống
qualified|adj.|đủ năng lực, đủ trình độ
accountant|n.|kế toán viên
suitable|adj.|phù hợp, thích hợp
stir up|phr.|khuấy động, kích thích
patience|n.|sự kiên nhẫn, nhẫn nại
inaccessible|adj.|không thể truy cập, khó tiếp cận
finalized|adj.|được hoàn tất, đã chốt
costume|n.|trang phục, hóa trang
retreat|n.; v.|kỳ nghỉ dưỡng; rút lui
aspiring|adj.|khao khát, có chí hướng
craft|n.|kỹ nghệ, thủ công
established|adj.|có uy tín, đã định hình
opportunity|n.|cơ hội
contribute|v.|đóng góp, cống hiến
potential|adj.|có tiềm năng, tiềm năng
overcrowding|n.|tình trạng quá tải, đông đúc
go into effect|phr.|có hiệu lực, đi vào áp dụng
enlarge|v.|mở rộng, phóng to
in real time|phr.|theo thời gian thực, ngay lập tức
accordingly|adv.|theo đó, phù hợp
worrying|adj.|đáng lo ngại, lo lắng
noticeable|adj.|đáng chú ý, rõ rệt
long-term|adj.|dài hạn, lâu dài
at risk of|phr.|có nguy cơ, gặp rủi ro
revitalization|n.|sự hồi phục, tái thiết
meanwhile|adv.|trong khi đó, cùng lúc đó
relatively|adv.|tương đối, khá là
underserved|adj.|chưa được phục vụ đầy đủ
optimistic|adj.|lạc quan
appointment|n.|cuộc hẹn, sự bổ nhiệm
unsuccessful|adj.|thất bại, không thành công
fill out|phr.|điền (vào mẫu), hoàn thành
suspect|v.|nghi ngờ, nghi đoán
figure out|phr.|tìm ra, hiểu ra
costly|adj.|tốn kém, đắt đỏ
implement|v.|thực hiện, thi hành
temporarily|adv.|tạm thời
outdated|adj.|lỗi thời, hết hạn
bid|n.|sự đấu thầu, giá dạm bán
collaborate|v.|hợp tác, phối hợp
productivity|n.|năng suất, hiệu suất
work environment|phr.|môi trường làm việc`,
`compact|adj.|nhỏ gọn, tiện lợi
applicable|adj.|có thể áp dụng, tương ứng
intersect|v.|cắt nhau, giao nhau
acquaintance|n.|người quen, sự quen biết
usable|adj.|có thể sử dụng
corporate|adj.|thuộc doanh nghiệp, công ty
entity|n.|thực thể, tổ chức
worn|adj.|sờn, cũ, mòn
functional|adj.|thuộc về chức năng, thực dụng
bookshelf|n.|kệ sách, giá sách
mark|v.|đánh dấu, biểu thị
occupation|n.|nghề nghiệp, sự chiếm giữ
accurately|adv.|một cách chính xác
comprehension|n.|sự hiểu biết, khả năng nhận thức
capacity|n.|sức chứa, khả năng, công suất
attention|n.|sự chú ý, sự quan tâm
deserve|v.|xứng đáng
legal|adj.|hợp pháp, thuộc pháp lý
professional|n.|chuyên gia, người chuyên nghiệp
ahead of time|phr.|trước, sớm hơn dự định
first-ever|adj.|đầu tiên từ trước đến nay
mandatory|adj.|bắt buộc
manufacturer|n.|nhà sản xuất, công ty chế tạo
industry|n.|ngành công nghiệp, lĩnh vực
invaluable|adj.|vô giá, rất hữu ích
show off|phr.|khoe khoang, phô trương
preregistration|n.|sự đăng ký trước
vendor|n.|người bán hàng, nhà cung cấp
upcoming|adj.|sắp tới, sắp diễn ra
organizer|n.|ban tổ chức, người tổ chức
demonstrate|v.|chứng minh, biểu thị, minh họa
delighted|adj.|vui mừng, hài lòng
committee|n.|ủy ban
feasibility|n.|tính khả thi, độ hợp lý
conclude|v.|kết luận, kết thúc
alike|adv.|đều, tương tự
pedestrian|n.|người đi bộ
surge|v.|tăng mạnh, dâng trào
restriction|n.|sự hạn chế, quy định
solicit|v.|kêu gọi, thu hút, xin (ý kiến)
closely|adv.|chặt chẽ, kỹ lưỡng
foresee|v.|dự đoán, nhìn thấy trước
merchandise|n.|hàng hóa, sản phẩm
smoothly|adv.|trôi chảy, thuận lợi
privilege|n.|đặc quyền, ưu ái
invalid|adj.|không có hiệu lực, vô hiệu
replacement|n.|sự thay thế, vật thay thế
admittance|n.|sự vào cửa, quyền tham gia
present|v.|trình bày, trao tặng
unload|v.|dỡ hàng, xuống hàng`,
`getaway|n.|chuyến đi chơi, kỳ nghỉ
foliage|n.|tán lá, lá cây
glorious|adj.|lộng lẫy, tuyệt đẹp
tastefully|adv.|trang nhã, có thẩm mỹ
scrumptious|adj.|cực kỳ ngon, ngon lành
cottage|n.|nhà tranh, biệt thự nhỏ
overlook|v.|nhìn ra, bỏ qua, sơ suất
expenditure|n.|chi phí, sự tiêu dùng
efficiency|n.|hiệu suất, hiệu quả
adopt|v.|áp dụng, nhận làm con nuôi
paperless|adj.|không dùng giấy, điện tử
indicate|v.|chỉ ra, cho thấy
alternatively|adv.|hoặc là, thay vào đó
accommodate|v.|cung cấp chỗ ở, đáp ứng
suspension|n.|sự tạm đình chỉ, sự hoãn
concern|n.|mối quan ngại, sự lo lắng
grocery|n.|cửa hàng tạp hóa, hàng tạp hóa
register|n.; v.|máy tính tiền; đăng ký
transaction|n.|giao dịch, sự mua bán
goods|n.|hàng hóa, sản phẩm
on purpose|phr.|cố ý, cố tình
automatically|adv.|một cách tự động
fiddle with|phr.|táy máy, nghịch (cái gì)
storage|n.|kho lưu trữ, sự bảo quản
laundry|n.|việc giặt giũ, quần áo giặt
state|v.|nêu rõ, phát biểu
establishment|n.|cơ sở, tổ chức
garment|n.|quần áo, trang phục
renewable|adj.|có thể gia hạn, tái tạo được
bistro|n.|quán ăn nhỏ, nhà hàng nhỏ
traditional|adj.|truyền thống
retire|v.|nghỉ hưu, về hưu
culinary|adj.|thuộc về ẩm thực
reflect|v.|phản ánh, thể hiện
premises|n.|khuôn viên, cơ sở
exclude|v.|loại trừ, loại bỏ
add-ons|n.|phần bổ sung, tính năng thêm
treatment|n.|sự điều trị, sự xử lý
reimburse|v.|hoàn tiền, bồi hoàn
enhancement|n.|sự nâng cao, sự tăng cường
technician|n.|kỹ thuật viên
set up|phr.|thiết lập, chuẩn bị
publicity|n.|sự chú ý của truyền thông
relief|n.|sự nhẹ nhõm, sự an tâm
foreword|n.|lời nói đầu, lời giới thiệu
wander off|phr.|đi lang thang, tản bộ xa
woefully|adv.|một cách đáng buồn, thảm hại
picturesque|adj.|đẹp như tranh vẽ, sống động
marvel|v.|kinh ngạc, thán phục
scramble|v.|chật vật di chuyển, leo trèo`,
`densely|adv.|dày đặc, đông đúc
vantage point|phr.|vị trí thuận lợi, góc nhìn
medication|n.|thuốc, dược phẩm
cell|n.|tế bào
tissue|n.|mô (sinh học)
modify|v.|sửa đổi, thay đổi
seek out|phr.|tìm kiếm, tìm ra
alleviate|v.|làm giảm, làm dịu
symptom|n.|triệu chứng, dấu hiệu
treatable|adj.|có thể điều trị, có thể xử lý
illness|n.|căn bệnh, bệnh tật
initial|adj.|ban đầu, đầu tiên
afflicted with|phr.|bị ảnh hưởng bởi, chịu đựng
preliminary|adj.|sơ bộ, dự bị
release|v.|phát hành, công bố
exposition|n.|triển lãm, hội chợ
around the corner|phr.|ngay gần đây, sắp xảy ra
esteemed|adj.|đáng kính, được kính trọng
primary|adj.|chính, ban đầu
distinguished|adj.|xuất sắc, nổi tiếng
distribute|v.|phân phát, phân phối
socialize|v.|giao lưu, hòa nhập
attendee|n.|người tham dự
notable|adj.|đáng chú ý, quan trọng
enrollment|n.|sự đăng ký, sự nhập học
virtual|adj.|ảo, gần như
urge|v.|yêu cầu, thúc giục
evaluate|v.|đánh giá, thẩm định
query|n.|thắc mắc, câu hỏi
vehicle|n.|xe cộ, phương tiện
commence|v.|bắt đầu, khởi công
departure|n.|sự khởi hành, chuyến bay hoặc xe
performance|n.|hiệu suất, thành quả
actual|adj.|thực tế, thực sự
complaint|n.|sự phàn nàn, khiếu nại
interpreter|n.|thông dịch viên, người biểu diễn
foremost|adj.|hàng đầu, quan trọng nhất
genetic|adj.|thuộc di truyền, gen
fluently|adv.|một cách trôi chảy, lưu khoát
employ|v.|sử dụng, tuyển dụng
background|n.|kiến thức nền, lý lịch, kinh nghiệm
practically|adv.|hầu như, trên thực tế
famed|adj.|nổi tiếng, lừng danh
influence|v.; n.|ảnh hưởng; sự ảnh hưởng
countless|adj.|vô số, không đếm xuể
accompany|v.|đi cùng, đồng hành
memorable|adj.|đáng nhớ, ấn tượng
soak|v.|ngâm, làm ngấm
gaze|v.|nhìn chăm chú, ngắm
homey|adj.|thoải mái, ấm cúng như ở nhà`,
`boast|v.|tự hào, sở hữu (đặc điểm nổi bật)
neighborhood|n.|khu hàng xóm, khu vực lân cận
unbeatable|adj.|không thể đánh bại, tốt nhất
rich|adj.|phong phú, giàu có
architecture|n.|kiến trúc, kiến trúc thượng tầng
admire|v.|ngưỡng mộ, khâm phục
exquisite|adj.|tinh xảo, tuyệt đẹp
avenue|n.|đại lộ, đường lớn
visionary|n.|người có tầm nhìn xa trông rộng
catacomb|n.|hầm mộ
spectacular|adj.|ngoạn mục, tráng lệ
observe|v.|tuân thủ, quan sát
attire|n.|trang phục, quần áo
belonging|n.|đồ dùng cá nhân, tài sản
practice|v.|thực hành, rèn luyện
be respectful of|phr.|tôn trọng
appreciate|v.|trân trọng, đánh giá cao
excellence|n.|sự xuất sắc, sự ưu tú
quantify|v.|định lượng, đo lường
at no charge|phr.|miễn phí
in response to|phr.|để đáp lại, nhằm phản hồi
perimeter|n.|chu vi, ranh giới xung quanh
sprinkler|n.|vòi phun nước
reinforce|v.|củng cố, tăng cường
separate|v.|tách rời, phân loại
faded|adj.|phai màu, mờ nhạt
budget|n.|ngân sách, chi phí
go over|phr.|xem xét, kiểm tra kỹ
sign up for|phr.|đăng ký (khóa học, dịch vụ)
take advantage of|phr.|tận dụng, lợi dụng cơ hội
banquet|n.|tiệc lớn, yến tiệc
overseas|adj.; adv.|nước ngoài; ra nước ngoài
on short notice|phr.|báo gấp, không báo trước nhiều
division|n.|bộ phận, phòng ban
devote|v.|cống hiến, tận tụy
primarily|adv.|chủ yếu, chính
well-crafted|adj.|được chế tác khéo léo, tỉ mỉ
oversee|v.|giám sát, quản lý
acquire|v.|có được, thu được
niche|n.|thị trường ngách, vị trí thích hợp
neglect|v.|bỏ mặc, xao nhãng
thought-provoking|adj.|gợi nhiều suy nghĩ, kích thích tư duy
essential|adj.|thiết yếu, cần thiết
institute|n.|học viện, viện nghiên cứu
prestigious|adj.|danh giá, có uy tín
existing|adj.|hiện có, đang tồn tại
administrator|n.|người quản lý, quản trị viên
alluring|adj.|quyến rũ, lôi cuốn
competitive|adj.|có tính cạnh tranh
right|n.|bản quyền, quyền lợi`,
`revenue|n.|doanh thu
figure|n.|con số, nhân vật
reluctant|adj.|miễn cưỡng, ngần ngừ
arise|v.|phát sinh, nảy sinh
significant|adj.|đáng kể, quan trọng
contribution|n.|sự đóng góp, tiền quyên góp
earn|v.|kiếm được, thu được
redeemable|adj.|có thể đổi (tiền, quà)
notification|n.|thông báo, sự báo tin
issue|v.; n.|phát hành; vấn đề
be aware of|phr.|nhận thức được, biết
hand out|phr.|phát, phân phát
flyer|n.|tờ rơi
latecomer|n.|người đến muộn
empty|adj.|trống rỗng, bỏ trống
coalition|n.|liên minh, sự hợp tác
charitable|adj.|từ thiện, bao dung
residence|n.|nhà ở, nơi cư trú
run|v.|vận hành, quản lý
gain|v.|đạt được, gia tăng
financial|adj.|thuộc tài chính
innovator|n.|nhà đổi mới, người đi đầu
underway|adj.|đang diễn ra, đang thực hiện
entrepreneur|n.|doanh nhân, nhà khởi nghiệp
fine-tune|v.|tinh chỉnh, điều chỉnh nhỏ
respectively|adv.|lần lượt, tương ứng
take part in|phr.|tham gia
mentor|n.|người cố vấn
partner with|phr.|hợp tác với
accomplished|adj.|tài năng, đạt nhiều thành tựu
entrant|n.|người tham gia (cuộc thi)
awards ceremony|phr.|lễ trao giải
affiliation|n.|sự gia nhập, tổ chức liên kết
struggle|n.|sự đấu tranh, nỗ lực
standoff|n.|sự bế tắc, đối đầu
invade|v.|xâm lược, xâm nhập
prosecution|n.|sự truy tố, khởi tố
attorney|n.|luật sư, người đại diện
corrupt|adj.|tham nhũng, suy đồi
landlord|n.|chủ nhà, chủ đất
face off against|phr.|đối đầu với
brief|adj.|ngắn gọn, tóm tắt
push back|phr.|lùi lại, trì hoãn
thankfully|adv.|may mắn thay, thật may
strand|v.|mắc kẹt, bị cô lập
wilderness|n.|vùng hoang dã, thiên nhiên
turnout|n.|số lượng người tham dự hoặc bỏ phiếu
exceed|v.|vượt quá, hơn
anticipate|v.|dự đoán, kỳ vọng
stimulating|adj.|kích thích, đầy hứng khởi`,
`tryout|n.|bài kiểm tra năng lực
conductor|n.|nhạc trưởng, người hướng dẫn
ensemble|n.|nhóm nhạc, đoàn biểu diễn
exclusively|adv.|độc quyền, chỉ dành riêng
desire|n.; v.|mong muốn, khao khát
expose|v.|tiếp xúc, bộc lộ
unfamiliar|adj.|xa lạ, không quen thuộc
diversify|v.|đa dạng hóa
expire|v.|hết hạn, kết thúc
mandate|v.|chỉ thị, yêu cầu
resign|v.|từ chức, xin nghỉ việc
successor|n.|người kế nhiệm, người thay thế
transfer|v.|chuyển đổi, chuyển công tác
commercial|n.; adj.|quảng cáo; thuộc thương mại
interruption|n.|sự gián đoạn, sự ngắt lời
discontinue|v.|ngừng sản xuất, ngưng hoạt động
host|v.|chủ trì, tổ chức
appealing|adj.|lôi cuốn, hấp dẫn
engaging|adj.|hấp dẫn, thu hút
vast|adj.|bao la, rộng lớn
entertainment|n.|sự giải trí, trò giải trí
on a budget|phr.|tiết kiệm, có ngân sách hạn chế
brand-new|adj.|hoàn toàn mới, mới tinh
downside|n.|nhược điểm, sự suy giảm
in advance|phr.|trước, làm trước
venue|n.|địa điểm tổ chức
challenging|adj.|đầy thách thức, khó khăn
collaborative|adj.|hợp tác, chung sức
strive|v.|nỗ lực, phấn đấu
prospective|adj.|tiềm năng, tương lai
colleague|n.|đồng nghiệp
plantation|n.|đồn điền, trang trại lớn
export|v.|xuất khẩu
diplomat|n.|nhà ngoại giao
purposefully|adv.|cố ý, có mục đích
cultivate|v.|canh tác, phát triển
discerning|adj.|tinh tế, có nhãn quan
representative|n.|người đại diện
sample|v.|dùng thử, nếm thử
point-of-sale|adj.|tại điểm bán hàng, thuộc cửa hàng
demand|n.|nhu cầu, yêu cầu
dedicated|adj.|tận tụy, hết lòng
workforce|n.|lực lượng lao động, nhân sự
take a look|phr.|xem qua, nhìn qua
manual|adj.|thủ công, bằng tay
component|n.|thành phần, yếu tố
anxiety|n.|sự lo âu, mối bận tâm
spacious|adj.|rộng rãi, thoáng đãng
decoration|n.|đồ trang trí, sự trang trí
streamer|n.|dây trang trí, dải dây tua rua`,
`beverage|n.|đồ uống, thức uống
recipe|n.|công thức nấu ăn, phương pháp
purchase|n.; v.|món hàng mua; mua
contemporary|adj.|hiện đại, cùng thời
appearance|n.|diện mạo, vẻ ngoài
custom|adj.; n.|tùy chỉnh, theo yêu cầu; phong tục
imaginable|adj.|có thể tưởng tượng được
consultation|n.|sự tư vấn, sự tham vấn
quote|n.; v.|bảng báo giá; trích dẫn
get in touch|phr.|liên lạc, giữ liên lạc
normally|adv.|thông thường, như bình thường
specification|n.|thông số kỹ thuật, yêu cầu kỹ thuật
overall|adv.; adj.|nhìn chung; toàn bộ, tổng thể
rough|adj.|đại quát, thô sơ
draft|n.|bản thảo, bản nháp
introduction|n.|sự giới thiệu, phần mở đầu
bring along|phr.|mang theo, dẫn theo
preference|n.|sự ưa thích, sở thích
renowned|adj.|nổi tiếng, lừng danh
extravagant|adj.|xa hoa, lãng phí
lavish|adj.|sang trọng, phong phú
stunning|adj.|tuyệt đẹp, kinh ngạc
be in high demand|phr.|có nhu cầu cao, rất đắt hàng
former|n.; adj.|cái trước; cựu, trước đây
thousands of|phr.|hàng ngàn, rất nhiều
point out|phr.|chỉ ra, đề cập
attract|v.|thu hút, lôi cuốn
supporter|n.|người ủng hộ, người cổ vũ
language|n.|ngôn ngữ, tiếng nói
subtitle|n.|phụ đề, tiêu đề phụ
athlete|n.|vận động viên
ups and downs|phr.|thăng trầm, biến cố
inspiration|n.|nguồn cảm hứng, sự khích lệ
wealth|n.|sự giàu có, của cải
recommend|v.|giới thiệu, đề xuất
make for|phr.|đi về phía; góp phần tạo nên
discomfort|n.|sự khó chịu, sự bất tiện
dishwasher|n.|máy rửa bát
collect|v.|thu thập, quyên góp
scrub|v.|chà xát, tẩy rửa
leak|v.|rò rỉ, rỉ ra
sterilize|v.|tiệt trùng, khử trùng
worth every penny|phr.|đáng giá từng xu, hoàn toàn xứng đáng
rack|n.|giá đỡ, kệ
inspect|v.|kiểm tra, thanh tra
flaw|n.|lỗi, khuyết điểm
flat|n.; adj.|căn hộ; bằng phẳng
furnish|v.|trang bị đồ đạc, cung cấp
stop by|phr.|ghé qua, tạt qua
disinfection|n.|sự khử trùng, sự diệt khuẩn`,
`come with|phr.|đi kèm với, có sẵn
in the order|phr.|theo thứ tự
antique|n.|đồ cổ
dealer|n.|đại lý, người bán
reserve|v.|giữ, bảo lưu
refuse|v.|từ chối
rental|n.|sự cho thuê, tiền thuê
aforementioned|adj.|nói trên, đã đề cập trước đó
convene|v.|triệu tập, họp lại
official|adj.|chính thức, công khai
remark|n.|phát biểu, nhận xét
comprehensive|adj.|toàn diện, bao quát
around the clock|phr.|suốt ngày đêm, 24/7
inoperative|adj.|không hoạt động, hỏng
block off|phr.|phong tỏa, rào chắn
access|v.; n.|truy cập, sử dụng; sự tiếp cận
on foot|phr.|đi bộ
delay|n.|sự trì hoãn, chậm trễ
promotional|adj.|khuyến mãi, quảng cáo
retail|adj.|bán lẻ
branch|n.|chi nhánh
practical|adj.|thực tế, thực dụng
prior to|phr.|trước khi
counsel|v.|tư vấn, khuyên bảo
accomplish|v.|hoàn thành, đạt được
jump-start|v.|khởi động, kích hoạt
project|v.|dự đoán, lên kế hoạch
expand|v.|phát triển, mở rộng
decade|n.|thập kỷ (10 năm)
intensive|adj.|chuyên sâu, triệt để
refine|v.|cải tiến, trau chuốt
feasible|adj.|khả thi, hợp lý
capital|n.|vốn, tài sản
ground|n.|sân vườn, khu đất quanh nhà
entryway|n.|lối vào, hành lang vào
vet|v.|thẩm định, kiểm tra kỹ
opt to|phr.|lựa chọn làm gì
lot|n.|khu đất, lô đất
evergreen|n.|cây thường xanh
anticipated|adj.|được kỳ vọng, dự kiến
deposit|v.|nộp tiền, gửi tiền
penalty charge|phr.|phí phạt trả chậm
enclosed|adj.|được gửi kèm, được bao quanh
outstanding|adj.|chưa thanh toán, còn tồn đọng
terminate|v.|chấm dứt, kết thúc
dissatisfied|adj.|không hài lòng, bất mãn
break down|phr.|bị hỏng (máy móc)
equipment|n.|thiết bị, dụng cụ
dash|n.|sự lao tới, cuộc chạy nước rút
referee|n.|trọng tài, người giới thiệu`,
`commemorate|v.|kỷ niệm, tưởng nhớ
choir|n.|dàn hợp xướng, ca đoàn
handle|v.|xử lý, giải quyết
must-see|n.|nơi hoặc điều nhất định phải xem
in charge of|phr.|phụ trách, chịu trách nhiệm
on track|phr.|đi đúng hướng, tiến triển thuận lợi
grooming|n.|việc chải chuốt, diện mạo
need|n.; v.|nhu cầu; cần
tenant|n.|người thuê nhà, người ở trọ
therapist|n.|nhà trị liệu, chuyên gia trị liệu
fit in|phr.|phù hợp, hòa nhập
independently|adv.|độc lập, riêng biệt
communal|adj.|công cộng, dùng chung
receptionist|n.|nhân viên lễ tân
adequate|adj.|đầy đủ, thỏa đáng
spot|n.|địa điểm, vị trí
escort|v.|hộ tống, đi cùng
at once|phr.|cùng lúc, ngay lập tức
department|n.|bộ phận, phòng ban
doubt|v.|nghi ngờ, không chắc chắn
deal with|phr.|giải quyết, xử lý
clarify|v.|làm rõ, giải thích rõ
retrieve|v.|lấy lại, thu hồi
currently|adv.|hiện tại, bây giờ
rate|v.; n.|đánh giá; tỷ lệ, mức giá
high-end|adj.|cao cấp, đắt tiền
itinerary|n.|lịch trình chuyến đi
indulge|v.|xả hơi, đắm chìm trong
fulfilling|adj.|mang lại cảm giác thỏa mãn, thành tựu
highly|adv.|rất, cực kỳ
unwind|v.|thư giãn, nghỉ ngơi
decent|adj.|tươm tất, khá tốt
alternative|n.|phương án thay thế
exotic|adj.|độc lạ, từ nước ngoài
minor|adj.|nhỏ, không đáng kể
insurance|n.|bảo hiểm, tiền bảo hiểm
signature|n.|chữ ký, nét đặc trưng
crosswalk|n.|vạch sang đường cho người đi bộ
injured|adj.|bị thương
taillight|n.|đèn hậu (xe hơi)
omission|n.|sự bỏ sót, sự sơ suất
assessment|n.|sự đánh giá, thẩm định
afterwards|adv.|sau đó, về sau
entrance|n.|lối vào, sự đi vào
monetize|v.|kiếm tiền từ, tiền tệ hóa
sustain|v.|duy trì, chống chịu
moderate|v.|điều tiết, làm chủ trì
ballroom|n.|phòng khiêu vũ lớn, hội trường
passenger|n.|hành khách
on board|phr.|trên tàu hoặc máy bay, đã lên xe`
];
const NEW_VOCABULARY = VOCABULARY_PAGES.flatMap((page,p)=>page.split('\n').map((line,r)=>{const [en,pos,vi]=line.split('|');return {id:361+p*50+r,en,vi,pos,deck:'vocabulary700',page:p+1,row:r+1,sourceNumber:p*50+r+1};}));
WORDS.forEach(w=>{w.deck='phrases360';w.sourceNumber=w.id;});
WORDS.push(...NEW_VOCABULARY);
const VOCABULARY_CORRECTIONS = [
{page:3,row:1,original:'adj. thuộc công việc gia đình',reason:'housekeeping là danh từ: công việc dọn dẹp/quản lý nhà cửa.'},
{page:4,row:42,original:'n. tài sản, vật sở hữu',reason:'individual: cá nhân, riêng lẻ; nghĩa trong ảnh lặp nhầm dòng possession.'},
{page:8,row:26,original:'adj. ảo, thực sự',reason:'virtual: ảo, gần như; thực sự tương ứng với actual.'},
{page:10,row:1,original:'n. doanh thu, lợi nhuận',reason:'revenue: doanh thu; profit mới là lợi nhuận.'},
{page:11,row:3,original:'adv. độc quyền, chỉ dành riêng',reason:'ensemble: nhóm nhạc/đoàn biểu diễn; ảnh bị lệch nghĩa các dòng 3–6.'},
{page:11,row:4,original:'n. mong muốn, khao khát',reason:'exclusively: trạng từ, độc quyền/chỉ dành riêng.'},
{page:11,row:5,original:'v. tiếp xúc, bộc lộ',reason:'desire: mong muốn/khao khát.'},
{page:11,row:6,original:'n. sự đóng góp, tiền quyên góp',reason:'expose: tiếp xúc/bộc lộ.'},
{page:12,row:36,original:'make for — bù đắp, đền bù',reason:'make for: đi về phía/góp phần tạo nên; bù đắp, đền bù tương ứng với make up for.'}
];
for(const correction of VOCABULARY_CORRECTIONS){const id=360+(correction.page-1)*50+correction.row;NOTES[id]=`Đã hiệu chỉnh so với ảnh: ${correction.reason} Ảnh ghi: ${correction.original}`;}

// Keep every source position, while study cards contain each English/meaning pair once.
const SOURCE_WORDS=WORDS.map(w=>({...w}));
const SOURCE_BY_ID=new Map(SOURCE_WORDS.map(w=>[w.id,w]));
const duplicateKey=w=>[w.en,w.vi].map(s=>s.normalize('NFC').toLowerCase().replace(/[’‘]/g,"'").replace(/[.,;!?]/g,' ').replace(/\s+/g,' ').trim()).join('|');
const UNIQUE_PAIRS=new Map(),CANONICAL_ID=new Map();
for(const source of SOURCE_WORDS){const key=duplicateKey(source);let entry=UNIQUE_PAIRS.get(key);if(!entry){entry={...source,sources:[],decks:[],aliasIds:[]};UNIQUE_PAIRS.set(key,entry);}entry.sources.push(source);if(!entry.decks.includes(source.deck))entry.decks.push(source.deck);entry.aliasIds.push(source.id);CANONICAL_ID.set(source.id,entry.id);}
WORDS.splice(0,WORDS.length,...UNIQUE_PAIRS.values());
const DUPLICATE_GROUPS=WORDS.filter(w=>w.sources.length>1);
