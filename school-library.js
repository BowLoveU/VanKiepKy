'use strict';
// Original school manuals keep IDs 6–47. Each row adds the next three grades in that same order.
// [name, element, combat effect]. Hall rank determines the grade at the time of exchange.
const SchoolLibrary=(()=>{
 const scrolls=[
   [['Vân Bộ Hồi Phong',2,4],['Tùng Thanh Hộ Thể',1,1],['Cửu Tiêu Khai Vân',0,0]],
   [['Đăng Tâm Quy Tức',1,2],['Bến Cũ Trùng Ba',2,11],['Hà Đăng Chiếu Dạ',3,8]],
   [['Thiền Chung',4,1],['Tam Muội Hỏa',3,6],['Phật Đăng Phá Ám',0,3]],
   [['Tàng Tức Đao',0,0],['Vô Thanh Đoạt Huyết',2,5],['Nhất Tuyến Phong Hầu',0,8]],
   [['Mộc Tê Minh Tâm',1,1],['Nguyệt Khuyết',0,7],['Quảng Hàn Sinh Tức',2,5]],
   [['Thạch Tủy Kình',4,10],['Đồng Nhân Tam Chấn',0,6],['Khai Sơn Đại Ấn',4,3]],
   [['Kỳ Môn Hộ Bích',4,1],['Lưỡng Nghi Bộ',2,4],['Thiên Cơ Định Cục',0,8]],
   [['Lộc Hàm Chi',1,2],['Bạch Lộc Đạp Vân',2,4],['Linh Sơn Hồi Quang',3,7]],
   [['Mai Tâm Thứ',0,9],['Hồng Mai Ẩm Tuyết',2,5],['Vạn Đóa Khai Sơn',3,3]],
   [['Tàng Thư Dưỡng Khí',1,2],['Thủy Mặc Trùng Thư',2,11],['Phù Sinh Đảo Mộng',4,7]],
   [['Thính Hải',2,4],['Hồi Triều Giáp',4,1],['Vạn Lãng Triều Tông',2,3]],
   [['Liên Diệp Thuẫn',1,1],['Tịnh Thủy Liên Hoa',2,11],['Phạn Liên Tận Hỏa',3,8]],
   [['Diệm Tâm Quyền',3,10],['Dung Nham Chấn',4,6],['Phần Thiên Nhất Đao',3,0]],
   [['Hải Nguyệt Quyết',2,2],['Song Kính Liên Quang',0,4],['Kính Vỡ Trùng Viên',2,7]],
   [['Kình Bì Hộ Thân',4,1],['Cự Kình Xuất Thủy',2,9],['Kình Lạc Trấn Hải',4,0]],
   [['Tử San Hồi Mạch',1,2],['Châu Quang Điệp Ảnh',2,11],['Huyền Châu Tỏa Phách',0,8]],
   [['Vân Hỏa Liên Quyền',3,10],['Tàn Hỏa Phục Nhiên',3,7],['Địa Hỏa Tam Tuyệt',4,6]],
   [['Dạ Hải Tiềm Hành',2,4],['Hắc Phàm Hút Gió',1,5],['Tàn Nguyệt Truy Hồn',0,8]],
   [['Hải Lâu Ngự Phong',1,1],['Triều Tịch Tam Biến',2,6],['Thương Hải Hoành Lưu',2,7]],
   [['Hạc Dực',0,4],['Bạch Vũ Xuyên Vân',0,9],['Cửu Thiên Hạc Lệ',3,3]],
   [['Trảm Triều Thức',0,10],['Thủy Nhận Liên Hoàn',2,11],['Đoạn Hải Nhất Kiếm',0,0]],
   [['Trầm Sa Phục Kích',4,9],['Hải Uyên Thôn Tức',2,5],['Cô Chu Phá Lãng',1,7]],
   [['Du Long Hồi Tức',2,2],['Vân Ảnh Liên Chưởng',1,11],['Long Xuất Vân Hải',0,0]],
   [['Trúc Diệp Gia Thân',1,1],['Song Trúc Tùy Phong',2,4],['Khô Mộc Phùng Xuân',1,7]],
   [['Thiết Bích',4,1],['Đoạn Kim Tam Kích',0,6],['Huyền Thiết Khai Thiên',0,0]],
   [['Tinh Trần Phục Kích',0,9],['Tinh Hà Điệp Lãng',2,11],['Thất Tinh Đoạn Mệnh',3,8]],
   [['Hàn Sương Giáp',2,1],['Băng Lăng Truy Ảnh',0,4],['Vạn Lý Băng Phong',2,3]],
   [['Trấn Ải Quyền',4,10],['Thiết Kỵ Xung Quan',0,9],['Tử Thủ Cô Thành',3,7]],
   [['Ngọc Thanh Tụ Khí',1,2],['Tam Thanh Hóa Ấn',4,6],['Hư Không Phá Vọng',0,8]],
   [['Nguyệt Hoa Dưỡng Thần',2,2],['Ngân Câu Phá Dạ',0,9],['Minh Nguyệt Chiếu Hải',2,3]],
   [['Đào Chi Hồi Xuân',1,2],['Lạc Anh Điệp Chưởng',1,11],['Đào Hoa Kiếp',3,8]],
   [['Sa Mạc Kim Chung',4,1],['Cuồng Sa Tam Đoạn',4,6],['Hắc Nhật Tận Diệt',3,3]],
   [['Long Lân Bích',2,1],['Uyên Long Hấp Thủy',2,5],['Tiềm Long Xuất Uyên',0,0]],
   [['Băng Thạch Thủ',4,9],['Địa Mạch Liên Kình',4,11],['Khai Sơn Liệt Địa',3,3]],
   [['Phong Bộ',1,4],['Điện Quang Phá Trận',0,0],['Thiên Lôi Phạt Ác',3,8]],
   [['Bách Thảo Giáp',1,1],['Dây Leo Hấp Tủy',1,5],['Linh Chi Nghịch Mệnh',4,7]],
   [['Huyết Nhận',0,10],['Tàn Nguyệt Cuồng Tâm',3,7],['Xích Luân Tuyệt Mệnh',3,8]],
   [['Mặc Trúc Tẩm Sương',1,2],['Đan Sa Phá Phù',3,9],['Thiên Thư Tam Bút',0,6]],
   [['Kính Thủy Hồi Lưu',2,4],['Huyền Đê Trận',4,1],['Khai Cống Phá Quân',2,0]],
   [['Trúc Tâm Ngự Châm',0,10],['Vạn Diệp Tùy Hình',1,11],['Xuân Phong Tái Khởi',1,7]],
   [['Lô Hỏa Thuần Thanh',3,3],['Vân Thiết Hộ Kiếm',0,1],['Tam Luyện Thành Phong',0,6]],
   [['Dạ Đăng Dẫn Lộ',3,2],['Mộng Trạch Nhiếp Tức',2,5],['Thiên Đăng Phá Mộng',3,3]]
 ];
 const base=[2,12,5,35,12,7,36,32,30,25,17,11];
 const manuals=scrolls.flatMap(row=>row.map(([name,element,kind])=>[name,element,kind,base[kind]]));
 // A lineage teaches both an active technique and a manual eligible for primary or secondary cultivation.
 const lineageStart=48+manuals.length;
 const branches=[
   [['Thanh Vân Ngự Kiếm',0,10],['Phong Tàng Kiếm Khí',1,0],['Hồi Lan Song Nhận',2,4],['Kiếm Hải Vô Nhai',0,3]],
   [['Xuân Linh Tâm Pháp',1,2],['Dược Vân Hộ Thể',4,1],['Hoán Huyết Thuật',3,5],['Cửu Chuyển Khô Vinh',1,7]],
   [['Tinh La Thạch Trận',4,1],['Di Tinh Hoán Đẩu',2,11],['Nguyệt Ảnh Truy Hồn',0,8],['Tam Tinh Tụ Đỉnh',3,6]]
 ];
 for(const row of branches)for(const [name,element,kind] of row)manuals.push([name,element,kind,base[kind]]);
 const lineage=(branch,grade)=>({id:lineageStart+branch*4+grade,grade,cost:6*(grade+1)});
 function list(first){
   return [Orders.bookFee,96,152,240].map((cost,grade)=>({
     id:grade?48+(first-6)*3+grade-1:first,cost,grade,rank:grade+1
   }))
 }
 // Bind each later volume to its school's original seal. Marks on the rim indicate the volume.
 function emblem(id){
   if(id<lineageStart)return {source:6+Math.floor((id-48)/3),grade:1+(id-48)%3};
   const n=id-lineageStart;
   return {source:[0,2,3][Math.floor(n/4)],grade:n%4}
 }
 return {manuals,list,lineage,emblem}
})();
