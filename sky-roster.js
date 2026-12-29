'use strict';
// Append only. The first ten IDs belong to the original rivals in every profile.
const SkyRoster=(()=>{
 const legacy=10;
 const rows=[
   ["Tạ Vân Sơ",0,"Thanh Phong Kiếm Đồng","Phong Ảnh","Phong Tức Quyết",7,0,"#2D6A4F","#1B263B","#95D5B2","#6FA8DC",7,1],
   ["Bạch Nghiên",0,"Sương Khê Bút Khách","Bạc Châm","Nguyệt Ảnh Châm",8,4,"#3A86FF","#2B2D42","#BDE0FE","#A4C2F4",6,0],
   ["Lục Trầm",0,"Trúc Ảnh Khinh Y","Nham Thuẫn","Thạch Giáp Thuật",3,2,"#52796F","#3D405B","#CAD2C5","#8E7CC3",2,5],
   ["Ninh Dao",1,"Xích Hỏa Minh Tâm","Liên Đăng","Thanh Liên Kiếm Vũ",1,3,"#9B2226","#1D1E2C","#FFB439","#76A5AF",5,2],
   ["Cố Tinh Hà",1,"Kim Đỉnh Luyện Đan Sư","Sa Vũ","Tinh Sa Linh Vũ",0,1,"#CA6702","#2F242C","#E9D8A6","#FFD966",9,4],
   ["Diệp Vô Ngân",1,"Phá Quân Thần Thương","Lá Chớm","Huyền Mộc Sinh",6,0,"#AE2012","#3A2E39","#F4D35E","#93C47D",1,6],
   ["Tô Hàn Giang",2,"Tinh Hà Dẫn Lộ Giả","Sương Kết","Băng Hà Trấn Hải",5,4,"#274C77","#14213D","#A3CEF1","#3D85C6",4,5],
   ["Kỷ Minh Châu",2,"Tử Tiêu Ngự Phong","Quang Phù","Kim Quang Phá Nhật",7,2,"#5E548E","#231942","#E0B1CB","#F1C232",0,7],
   ["Vệ Dạ Lan",2,"Lôi Trì Dạ Hành","Dạ Hành","U Minh Đăng",8,3,"#1D3557","#0B132B","#48CAE4","#674EA7",8,4],
   ["Mộ Dung Kha",3,"Huyền Giáp Trấn Sơn Hà","Sấm Động","Cửu Tiêu Lôi Ấn",2,1,"#1B1B1E","#4A4E69","#D4AF37","#CC0000",2,1],
   ["Phó Thanh Loan",3,"Huyết Nguyệt Đoạt Hồn","Phượng Ca","Phượng Vũ Thiên Âm",4,4,"#6A040F","#0D0D0D","#FFBA08","#E06666",6,8],
   ["Trình Vạn Sơn",3,"U Minh Thần Toán Tử","Vọng Sơn","Sơn Hà Quy Nguyên",3,2,"#0B3B2E","#1F2421","#52B788","#38761D",1,3],
   ["Liễu Thương Hải",4,"Băng Phách Tuyết Liên Tiên","Triều Âm","Vạn Hải Triều Sinh",0,1,"#E2ECE9","#CBD5E1","#8EDBFF","#134F5C",9,0],
   ["Đường Tuyết Tâm",4,"Bạch Y Vô Trần Khách","Ánh Trăng","Thái Âm Hàn Nguyệt",4,0,"#F8F9FA","#64748B","#FFC465","#D9EAD3",0,2],
   ["Hàn Tử Mặc",4,"Lưu Ly Tĩnh Tâm","Hắc Long","Mặc Long Hoành Không",9,3,"#DBEAFE","#94A3B8","#B3BFFF","#20124D",5,9],
   ["Thẩm Thiên Cơ",5,"Tử Vi Đế Tinh Quân","Toái Ấn","Hư Không Toái Giới",7,2,"#4A148C","#EDE9FE","#FACC15","#741B47",4,4],
   ["La Phù Sinh",5,"Nghiệp Hỏa Hồng Liên Tôn","Luân Ấn","Sinh Tử Luân Hồi",6,4,"#7F1D1D","#FEF2F2","#FFA1AF","#990000",2,6],
   ["Yến Quy Trần",5,"Thái Cổ Kiếm Chủ","Quy Tâm","Vạn Kiếp Quy Nhất",8,0,"#312E81","#E0E7FF","#34D399","#783F04",7,1],
   ["Tần Cửu Tiêu",6,"Hỗn Độn Khai Thiên Giả","Thiên Uy","Chư Thiên Vô Cực",1,3,"#0F172A","#F8FAFC","#FDE047","#513D5E",1,9],
   ["Lạc Tinh Quân",6,"Thái Sơ Vô Cực Tôn","Tinh Môn","Tinh Hải Khai Thiên",2,1,"#FFFBEB","#1E293B","#FFC465","#1155CC",5,2],
   ["Sở Vấn Đạo",6,"Vạn Kiếp Bất Diệt Quân","Thái Hư","Đạo Tận Thái Hư",9,2,"#18181B","#E4E4E7","#D0A2FA","#E9E0C2",9,3]
 ].map(([name,level,title,skill,art,path,stance,silk,tress,accent,strand,hair,item])=>
   ({name,level,title,skill,art,path,stance,silk,tress,accent,strand,hair,item}));
 const row=n=>rows[n-legacy];
 const path=n=>row(n)?.path??n;
 const stance=n=>row(n)?.stance??n;
 const validCount=n=>n===5||n===legacy||n===legacy+rows.length;
 return {rows,row,path,stance,validCount}
})();
