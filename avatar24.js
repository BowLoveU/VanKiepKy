'use strict';
// Equipment, pose and gender share one avatar across the game and clothing preview.
const Avatar24=(()=>{
 const gold='#f1cd80',ink='#161826';
 const colors=['#8ee2bb','#99ccff','#eb9bff','#ffb552','#ffe890'];
 const palette={22:'#91c5bc',23:'#af8458',24:'#47b6ae',25:'#ff6544',26:'#658bdd',27:'#efbb5c',83:'#deb977',84:'#b7acff'};
 const pets={
  // Bạch Lộc
  28: {box:[-46,-46,88], art:`
   <path fill="#bacbbb" d="M-23 9L-21 22-30 35-35 35-28 20-30 8M17 13L16 24 27 36H21L9 25 11 13"/>
   <path fill="#f1efdc" d="M27 3Q32 0 37-5Q39 5 30 8L26 15 24 24 33 34 29 37 18 28 16 18Q1 23-12 16L-17 26-21 35-27 36-23 23-24 14Q-29 7-29-3L-37-3-41-7-33-14Q-30-21-21-18L-15-11Q-17 0-7 4Q8-2 27 3Z"/>
   <path fill="#d0d6c7" stroke="none" d="M-33-3Q-24-8-22-15Q-21-3-16 5Q-12 15 11 15L16 18Q1 23-12 16L-17 26-20 26-20 17Q-29 10-29-3Z"/>
   <path fill="#d9caa3" d="M-23-16Q-21-26-11-24Q-12-17-23-16Z"/>
   <path fill="none" stroke="#d5ad65" stroke-width="2.6" d="M-29-17Q-34-25-34-31L-40-35M-34-28L-39-29M-25-18Q-23-27-15-33L-12-41M-19-29L-20-36M-15-33L-7-36"/>
   <path fill="#fffbed" stroke="none" d="M-24 0Q-17 9-10 9Q-18 12-23 9M-6 6Q10 2 24 6Q6 6 0 10Z"/>
   <circle cx="-31" cy="-12" r="1.8" fill="#292b34" stroke="none"/><path d="M-39-7H-36" stroke="#585051"/>
   <path d="M3 10h1m5 2h1m5-2h1" stroke="#bc985e"/>
  `},
  // Hỏa Hồ
  29: {box:[-44,-44,88], art:`
   <path fill="#852b2c" d="M-3 24Q21 28 25 12Q29 0 37-5Q42 7 39 19Q35 40 6 36L-10 33Z"/>
   <path fill="#de5028" d="M6 23Q17 12 10 2Q-4-13 12-25Q21-30 19-39Q35-30 27-14Q24-9 30 1Q41 24 17 32Z"/>
   <path fill="#ffb75f" stroke="none" d="M13-5Q5-17 17-24Q24-30 20-37Q33-27 25-15Q22-9 27-2Q19-8 14-1Z"/>
   <path fill="#f47a37" d="M-22 4Q-5-7 6 4Q10 8 12 16Q9 27-2 32H-27Q-30 28-22 26L-15 20"/>
   <path fill="#ce4928" d="M-34-4L-39-29-23-19-11-20 0-29-1-7Q3 5-14 13L-23 11-32 9-40 2Z"/>
   <path fill="#ffdc9b" d="M-37 0Q-26-2-15 3L-4-1Q-4 8-16 15L-26 10-32 8-40 2Z" stroke="none"/>
   <path fill="#ff9760" stroke="none" d="M-35-24L-27-17-33-13ZM-5-23L-7-13-14-16Z"/>
   <path d="M-30-5l5 2m8 1 5-3m6 17q6 4 2 11" fill="none" stroke="#722b30" stroke-width="2"/>
   <path d="M-40 1l4 1-3 3Z" fill="#31212c" stroke="none"/>
  `},
  // Linh Hạc
  30: {box:[-47,-45,93], art:`
   <path fill="none" stroke="#c99959" stroke-width="2.2" d="M-1 14L-4 29 5 37H14M9 14L12 28 23 30 28 35"/>
   <path fill="#6e7e92" d="M13 6Q21-18 41-27Q36-12 23 2L32-2Q25 12 11 13Z"/>
   <path fill="#e9ede7" d="M-11 7Q-25-4-26-17Q-28-26-33-24L-39-22Q-39-30-31-31Q-20-35-17-21Q-14-8-3-5Q6-1 15 3L32 6 25 11 37 12 18 18Q-4 24-11 7Z"/>
   <path fill="#faf5df" d="M11 8Q-23 3-41-32Q-26-22-18-21L-24-32Q-7-24 5-13Q13-5 15 4Z"/>
   <path fill="#758294" stroke="none" d="M-37-28Q-21-18-12-15Q-18-15-26-17Q-14-6 6 3Q-12 0-24-11Z"/>
   <path fill="none" stroke="#b4bdbe" d="M-15-18Q-2-11 2-3M-9-12Q3-5 7 2"/>
   <path fill="#d0a256" d="M-35-25L-44-19-35-21Z"/><path d="M-36-27Q-32-32-28-29" fill="none" stroke="#bc4b42"/>
   <circle cx="-33" cy="-26" r="1.3" fill="#1d2030" stroke="none"/>
  `},
  // Nguyệt Lang
  31: {box:[-44,-47,90], art:`
   <path fill="#7d8da9" d="M15 15Q25 24 33 17Q37 15 42 7Q44 22 36 29Q25 38 11 31L4 24Z"/>
   <path fill="#7f8da7" d="M-17 10L-18 25-23 35H-30L-26 22-26 8M13 15L16 28 25 33 25 36H15L8 29 6 18Z"/>
   <path fill="#acb9d2" d="M-29-34L-28-40-21-31-12-35-13-24Q-6-18-9-10L-5-13Q-1-1 11 2Q24 6 22 19L18 26 26 33 25 36H16L10 29 7 18Q-4 23-16 13L-18 22-20 34H-30L-27 27-28 13Q-32 5-29-7L-36-4-34-15-39-18-40-26Z"/>
   <path fill="#ebeff7" stroke="none" d="M-39-23L-26-21-19-24Q-25-17-19-12L-23-12-17-3-21-4-14 5Q-23 3-25-3L-28 0-28-12-34-9-32-17Z"/>
   <path fill="none" stroke="#e7ecf6" d="M-13-10Q-9 1 5 7M0 10q9 5 15 2m9 12q8 3 15-8"/>
   <path fill="#33394d" stroke="none" d="M-40-27L-35-29-35-24-40-23Z"/><path d="M-29-24l4 1" stroke="#43506e" stroke-width="2.2"/>
  `},
  // Giao Long
  32: {box:[-49,-43,89], art:`
   <path fill="#176461" d="M-12 1Q-3-10 12-9Q32-9 33 8Q35 21 16 26Q-5 30-3 35Q-2 41 13 34Q5 45-8 39Q-19 36-12 25Q-7 18 13 15Q24 10 15 6Q9 3-4 15Z"/>
   <path fill="#59bfa9" d="M-10 1Q3-9 18-7Q31-5 31 5Q29 14 15 17Q-1 21-7 26Q-19 39 7 39Q-17 46-20 34Q-26 23-8 17L10 10Q17 3 8 5Q1 6-6 12Z"/>
   <path fill="#ae9257" d="M-21-21Q-27-30-40-33L-29-33-34-40Q-21-37-17-25M-8-24Q-3-31 7-35L5-28 15-30Q9-22-1-19"/>
   <path fill="#379a81" d="M-36-17L-44-23-28-23-27-31-20-25-8-24-5-29 3-21 12-17 4-12 6-7Q1 0-12 1L-17 7-20 2-30 4-24-2-40-2-42-8-33-13Z"/>
   <path fill="#85dcc4" stroke="none" d="M-40-7L-27-10-20-17-9-19-13-12-24-7-20-4-28-2-39-3Z"/>
   <path fill="#308b76" d="M9 18Q22 10 25 21L30 21 29 25 24 26 21 23 14 26M-13 13Q-24 9-28 17L-35 19-31 23-25 21-23 17-17 18"/>
   <path fill="none" stroke="#c9c17b" d="M-42-7Q-33-7-35 0Q-38 6-45 7M-28-3l9-2m8 29 3 3m4-6 3 3m5-7 3 3m5-6 3 3"/>
   <path d="M-25-12l6-2" stroke="#ffdf85" stroke-width="2.4"/><path d="M-37-7h2" stroke="#25453d" stroke-width="2"/>
  `},
  // Thần Quy
  33: {box:[-47,-45,92], art:`
   <path fill="#746d55" d="M-23 13L-27 24-22 31-11 31-9 24-14 16M13 14L19 23 15 29H27L30 24 23 13M25 12L41 8 35 18 27 19Z"/>
   <path fill="#375250" d="M-33 18Q-35 8-30-1Q-22-17-8-21Q3-27 17-17Q35-6 33 16Q21 25-4 25Q-23 24-33 18Z"/>
   <path fill="#566d66" d="M-31 10Q-23-6-10-12L-4-28 6-21 12-34 18-20 25-23Q34-8 34 10Q10 19-31 10Z"/>
   <path fill="#738479" d="M-18 9L-11-6 6-10 15 2 9 13ZM16 2l8-11 9 15M-11-6l-2-7 9-15 10 18"/>
   <path fill="none" stroke="#b9a372" d="M-28 11Q-2 20 29 12M-14 18l3 5m13-4 2 5m12-7 3 4M-10-5l6-1m21 7 4 4"/>
   <path fill="#879486" d="M-25 15Q-30 5-38 8Q-46 9-42 19L-35 23Q-31 23-26 20L-24 26-29 32H-18L-15 27-18 18Z"/>
   <path d="M-40 17l6 1m8 11 2 3" fill="none" stroke="#4a483b"/><circle cx="-37" cy="13" r="1.65" fill="#f2d182" stroke="none"/>
  `},
  // Phượng Hoàng
  51: {box:[-48,-48,96], art:`
   <path fill="#be3527" d="M-6 8Q-12 25-33 31Q-47 37-39 43Q-42 36-21 35Q-5 35 3 19Q2 38 25 40Q9 31 13 20Q26 33 43 30Q32 27 24 19Q17 11 13 5Z"/>
   <path fill="#ee5829" d="M-5 3Q-25 6-40-15L-30-13Q-39-21-44-37Q-24-25-16-22L-23-34Q-8-25 4-8Q9-28 26-32L23-24 38-35 34-25 44-30Q38-13 27-11L37-13Q27 1 11 7L7 18Q-1 24-8 14L-15 9Z"/>
   <path fill="#ffa339" stroke="none" d="M-39-33Q-23-19-10-17L-18-27Q1-14 2 2Q-21-3-36-20L-24-16ZM14 1Q26-12 36-26Q33-17 29-14L37-18Q25-5 14 1Z"/>
   <path fill="#ffc356" d="M-1 13Q-2 1 8-10Q15-14 16-20Q13-26 19-30L20-38 24-33 31-41 28-30Q33-25 27-21L20-18Q20-6 11 4Q11 15 5 18Z"/>
   <path fill="#fbde88" d="M26-27L36-24 28-22Z"/><circle cx="26" cy="-28" r="1.4" fill="#442137" stroke="none"/>
   <path fill="none" stroke="#ffc055" d="M-26 28Q-12 26-6 16M1 24Q-2 34 11 37M17 19q7 8 16 9M-23-11Q-17-4-8-2"/>
  `},
  // Kim Hổ
  52: {box:[-43,-42,88], art:`
   <path fill="#be7433" d="M17 19Q35 23 35 3Q35-4 29-8Q30-13 34-13Q45-7 42 11Q39 35 18 34Z"/>
   <path fill="#ce8a3d" d="M-8 4Q2 1 18 7Q33 15 28 33L16 36H-13Q-22 25-19 14Z"/>
   <path fill="#f1b34b" d="M-12 11Q-8 17-10 27L-6 31-7 36H-21L-24 31-22 19M6 16Q16 16 17 25L20 31 18 36H6L3 31Z"/>
   <path fill="#d68d3a" d="M-36-12Q-43-27-32-30Q-26-32-21-24L-11-25Q-3-32 4-28Q11-25 6-13Q14 1 2 12L-5 18H-22L-28 13Q-40 6-36-12Z"/>
   <path fill="#f6c35d" stroke="none" d="M-32-14Q-27-23-18-22Q-2-23 3-12L3 0-5 10-25 12-35 2Z"/>
   <path fill="#fff0bc" stroke="none" d="M-35 1L-23-2-16 2-7-2 4 1Q1 12-8 16H-23Q-30 13-35 1Z"/>
   <path fill="#674027" stroke="none" d="M-24-22L-18-16-17-22-13-16-10-22-7-14-13-10-22-13ZM-34-11L-22-8-26-5-35-8ZM3-13L-8-8-5-5 5-8ZM-36 1L-26 3-32 5ZM4 1L-7 5-2 6ZM11 8L17 9 21 18ZM20 12L27 17 28 23ZM13 22L17 25 7 28Z"/>
   <path d="M-28-6l6 2m8 0 6-2m-10 11v4m-6 1 6-1 5 1M33-8l5-2M35 3l7 1" fill="none" stroke="#54362b" stroke-width="2"/>
   <path fill="#6b3d30" stroke="none" d="M-24 2Q-18-1-12 2L-18 6Z"/>
  `}
 };
 const boundArt={
  // Trấn Thủy Tháp
  53: {box:[-33,-34,64], art:`
   <path fill="#4186a7" d="M-22 20L-14 16H14L22 20 18 25H-18Z"/>
   <path fill="#70abc4" d="M-13 7H13V21H-13ZM-10-7H10V8H-10ZM-6-20H6V-6H-6Z"/>
   <path fill="#2b566d" d="M0-28Q4-19 14-15L10-12H-10L-14-15Q-4-19 0-28ZM-7-13Q-9-6-19-4L-14 0H14L19-4Q9-6 7-13ZM-11 0Q-15 9-24 10L-20 14H20L24 10Q15 9 11 0Z"/>
   <path fill="none" stroke="#e7ce8d" d="M0-27V-30M-13-15H13M-18-4H18M-22 10H22M-11 20h5m12 0h5"/>
   <path fill="#ffe8a4" d="M-4 21V16Q0 11 4 16V21Z"/><path d="M-16 23H16" stroke="#97d8ee"/>
  `},
  // Kim Liên
  54: {box:[-30,-29,60], art:`
   <path fill="#bd7728" d="M-6 14Q-4 21 0 25Q4 21 6 14Z"/>
   <path fill="#d88b32" d="M0 17Q-21 18-27 1Q-12 1 0 11Q12 1 27 1Q21 18 0 17Z"/>
   <path fill="#efaa43" d="M0 12Q-19 12-22-16Q-8-10 0 6Q8-10 22-16Q19 12 0 12Z"/>
   <path fill="#ffda73" d="M0 13Q-18 3 0-23Q18 3 0 13Z"/>
   <path fill="#fff1b6" d="M0 13Q-9 4 0-9Q9 4 0 13Z"/>
   <path fill="none" stroke="#fff0aa" d="M-19-12Q-15 0-6 6M19-12Q15 0 6 6M-23 4Q-14 10-7 12M23 4Q14 10 7 12"/>
  `},
  // Xích Hỏa Phù
  55: {box:[-34,-34,67], art:`
   <path d="M-6-23Q-8-33 0-29Q8-33 6-23M0 17V24" fill="none" stroke="#ff743b" stroke-width="2.5"/>
   <path fill="#b52b29" stroke="#f47b3b" d="M-13-23H13L17-17V14L11 19H-11L-17 14V-17Z"/>
   <path fill="#e64a2b" stroke="#ffab54" d="M-10-19H10L12-15V12L8 15H-8L-12 12V-15Z"/>
   <path fill="#ffe087" stroke="none" d="M1-15Q-6-8-4-3Q-8-4-7-7Q-15 7-1 11Q10 10 7 0Q6 4 3 3Q8-6 1-15Z"/>
   <path fill="#eb552e" stroke="none" d="M0 9Q-5 5 0 0Q0 4 3 4Q4 8 0 9Z"/>
   <path fill="#e95030" stroke="#f39050" d="M-3 23H3L7 28 3 29 0 27-3 29-7 28Z"/>
  `},
  // Tịnh Thủy Bình
  56: {box:[-25,-29,56], art:`
   <path fill="none" stroke="#85a6dd" d="M7-12Q21-12 19 1L23 15"/>
   <path fill="#586cb3" stroke="#809fda" d="M21 13L25 12 27 21 22 23Z"/>
   <path fill="#4597d8" stroke="#a9d6f8" d="M-8-22H8L6-11Q6-7 13-2Q23 7 16 16Q10 24 0 24Q-15 24-19 14Q-24 4-13-4Q-6-9-8-22Z"/>
   <path fill="#6ecdf2" stroke="none" d="M-18 10Q-15 3-5 6Q4 11 17 5Q19 14 12 19Q2 25-7 20Q-14 17-18 10Z"/>
   <path fill="#a3a295" stroke="#f0d396" d="M-9-26H9L11-21 7-18H-7L-11-21Z"/>
   <path fill="none" stroke="#d3efff" d="M-8-12Q0-9 6-12M-15 6Q-13 1-8-2M-12 14q7-2 13 1t12-1"/>
  `},
  // Bích Trúc Tiêu
  57: {box:[-31,-31,62], art:`
   <path fill="#73aa49" d="M-14 10Q-25 12-27 2Q-16 2-14 10M-6 1Q-18 0-17-12Q-8-9-6 1M7-12Q9-23 20-25Q18-16 7-12"/>
   <path fill="#578937" stroke="#a9d973" d="M-26 21L20-26Q27-26 27-20L-21 27Z"/>
   <path fill="none" stroke="#dbde8e" d="M-24 21L22-25M-21 16l5 5m9-19 5 5m8-19 5 5m7-18 5 5"/>
   <path fill="none" stroke="#243f25" stroke-width="2.8" d="M-14 14h.1m5-5h.1m5-5h.1m5-5h.1m5-5h.1m5-5h.1"/>
   <path fill="none" stroke="#c1d483" d="M18-12Q24-4 15 4L16 11"/><path fill="#a9cf62" d="M15 8L20 15 14 17 11 13Z"/>
  `},
  // Phong Hỏa Luân
  58: {box:[-34,-35,70], art:`
   <path fill="#c53925" stroke="#eb592f" d="M-19-13Q-20-22-9-23L-11-29Q-4-28 0-20L3-24Q15-25 16-31Q22-25 17-16Q27-16 29-21Q33-10 24-5L29-2Q27 7 31 9Q28 15 19 16L22 20Q14 23 13 30Q6 30 2 23Q-5 29-13 26L-10 20Q-22 22-25 27Q-27 19-21 12Q-28 11-30 4L-24 5Q-29-3-24-12Z"/>
   <circle r="19" fill="none" stroke="#391f24" stroke-width="6"/>
   <path fill="#371f25" stroke="#ffaf58" d="M-2-18H2L4-5 15-12 18-8 7 0 18 8 15 12 4 5 2 18H-2L-4 5-15 12-18 8-7 0-18-8-15-12-4-5Z"/>
   <circle r="19" fill="none" stroke="#ff943e" stroke-width="2.5"/><circle r="4" fill="#ffc574"/>
   <path fill="none" stroke="#ffb454" d="M6-23q8 0 12-5M23-10l4-4m-3 24 4-4m-18 17 2 3m-29-6-5 3m2-33-2-3m8-10 4-2"/>
  `},
  // Hàn Băng Đỉnh
  59: {box:[-29,-30,58], art:`
   <path fill="#357ab4" stroke="#8fc7f4" d="M-17 8Q-24 9-26-1Q-28-8-23-10Q-14-10-16-2L-20-4Q-23-4-21 0L-16 3M17 8Q24 9 26-1Q28-8 23-10Q14-10 16-2L20-4Q23-4 21 0L16 3"/>
   <path fill="#4aa9db" stroke="#aee9ff" d="M-19 2H19L15 15Q10 19 6 19L8 25H2L0 21-3 25H-9L-7 19Q-13 18-16 13Z"/>
   <path fill="#82cff4" d="M-20-1L-15-7H15L20-1 16 4H-16Z"/>
   <path fill="#9ce9ff" stroke="#d0f7ff" d="M-14-5L-18-18-8-13-3-25 4-14 12-21 15-5Z"/>
   <path fill="#539ed4" stroke="none" d="M-3-25L-1-7-8-13ZM12-21L9-6 15-5Z"/>
   <path fill="none" stroke="#d1efff" d="M-17 0H17M0 6v9m-4-7 8 5m-8 0 8-5m-15 1 2 3m20-3-2 3"/>
  `},
  // Trượng Trường Sinh
  60: {box:[-32,-32,64], art:`
   <path fill="#9c703c" stroke="#d8b668" d="M-27 25L5-18 9-19 9-13-24 28Z"/>
   <path fill="#398759" stroke="#73b77c" d="M0-8Q-19-6-21-16Q-5-20 0-8M5-15Q-2-27 8-29Q17-27 17-20Q24-22 28-15Q25-5 12-9L9-12Z"/>
   <path fill="#77c978" stroke="#b5e095" d="M8-14Q10-26 24-27Q25-15 15-11Q24-13 26-5Q15 1 8-14Z"/>
   <path fill="none" stroke="#dddb91" d="M8-13l12-10M8-13Q21 0 12 15M-4 1l4 3m-12 4 4 3m-11 6 4 3"/>
   <path fill="#59ad6d" d="M12 9Q9 18 2 20Q2 11 12 9Z"/>
  `},
  // Liệt Nhật Châu
  61: {box:[-35,-34,67], art:`
   <path fill="none" stroke="#ae6b2d" stroke-width="3" d="M-29 6A30 8-22 0 1 26-16"/>
   <circle r="19" fill="#cc3e29" stroke="#e9a24d"/>
   <path fill="#ed632b" stroke="none" d="M-16 7Q-8 12 1 7Q11 2 15-9Q21 4 11 13Q-1 24-13 13Z"/>
   <path fill="none" stroke="#ff9b43" stroke-width="2" d="M-15 2Q-15-7-7-7Q1-6 2-15M-10 13Q-5 7 3 9Q10 10 13 4M1 3Q7-2 5-8"/>
   <path fill="none" stroke="#ffe299" stroke-width="2.4" d="M-28 7A30 8-22 0 0 27-16M-22-13Q-16-23-6-24M7 24Q18 22 24 12"/>
   <path fill="#ffe49d" stroke="none" d="M3-30l2 5 5 2-5 2-2 5-2-5-5-2 5-2ZM-26-4l2 4 4 2-4 2-2 4-2-4-4-2 4-2Z"/>
  `},
  // Kim Long Trượng
  62: {box:[-31,-32,64], art:`
   <path fill="#a37135" stroke="#e8b961" d="M-28 25L10-18 14-17 13-13-24 29Z"/>
   <path fill="#c78e3c" stroke="#efb957" d="M-7 10Q-5 2 5-2Q17-6 17-12Q14-17 9-13L8-9 1-11 1-17Q6-25 15-24L17-29 20-24 27-27 26-21 30-17 23-14 21-8Q19 0 10 2Q0 4-2 11Z"/>
   <path fill="none" stroke="#ffe39a" d="M8-20l6-2m10 4 5 1M8-3Q18-6 20-12M-24 21l3 3m4-11 3 3m3-11 3 3"/>
   <path d="M19-20l3 1" stroke="#733c27" stroke-width="2.3"/>
   <path fill="none" stroke="#f48468" d="M5 2Q12 7 7 16"/><path fill="#cf5037" stroke="#ed8365" d="M6 14L10 15 9 23 3 21Z"/>
  `},
  // Quạt Ly Hỏa
  85: {box:[-29,-29,58], art:`
   <path fill="#744987" stroke="#e3bbff" d="M0 19L-26-11Q0-31 26-11Z"/>
   <path fill="#a96bc3" stroke="none" d="M-24-11Q0-29 24-11L19-6Q0-19-19-6Z"/>
   <path fill="none" stroke="#e3bbff" d="M0 17L-17-16M0 17L-7-19M0 17L7-19M0 17L17-16"/>
   <path fill="none" stroke="#f2d5ff" d="M-11-3Q-7-3-4-7Q-1-7-1-12Q4-9 4-5L8-7Q13-3 11 1"/>
   <path fill="#c691e3" stroke="#efceff" d="M-4 16L0 12 4 16 2 23H-2Z"/>
  `},
  // Lá Bùa Hồi Xuân
  86: {box:[-30,-30,60], art:`
   <path fill="#2e647e" stroke="#9ad6ff" d="M-13-25H13L12 14 15 24 5 21 0 25-5 21-15 24-12 14Z"/>
   <path fill="#4e91a9" stroke="none" d="M-10-22H10L9 17 0 20-9 17Z"/>
   <path fill="none" stroke="#b6e5ff" d="M-8-18H8M-7 15H7M0-14V12M-6-10L0-6 6-10"/>
   <path fill="#9ad6ff" stroke="none" d="M0 5Q-9 4-8-3Q-2-4 0 5Q1-1 8-2Q9 4 0 5Z"/>
  `},
  // Chuông Hàn Triều
  87: {box:[-31,-32,62], art:`
   <path fill="none" stroke="#e3bbff" stroke-width="2.4" d="M-5-19V-23A5 4 0 0 1 5-23V-19"/>
   <path fill="#715588" stroke="#e3bbff" d="M-4-20H4Q16-17 18-6L20 9 25 15 20 19H-20L-25 15-20 9-18-6Q-16-17-4-20Z"/>
   <path fill="#ab84c5" stroke="none" d="M-5-17Q-16-9-15 8H-18Q-18-8-11-14ZM1-16Q12-12 14 1L11-3Z"/>
   <path fill="#c795df" stroke="#e3bbff" d="M-6 19H6Q5 26 0 26Q-5 26-6 19Z"/>
   <path fill="none" stroke="#f1d7ff" d="M-22 14H22M-17 8H17M-13 2Q-8-5-2 0Q4 5 9-1L13 0"/>
  `}
 };
 function artwork(entry){
   return `<g fill="none" stroke="${ink}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">${entry.art}</g>`
 }
 function emblem(id){
   const entry=pets[id]||Companions.entry(id)||boundArt[id];
   if(!entry?.box)return '';
   const [x,y,side]=entry.box;
   return `<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${side} ${side}">${artwork(entry)}</svg>`
 }
 function painting(id,x,y,size){
   return `<foreignObject x="${x-size/2}" y="${y-size/2}" width="${size}" height="${size}" class="wornPainting">${Gear.gem(0,id)}</foreignObject>`
 }
 const fabrics=['#27694d','#995d36','#dddde5','#8042af','#be5334','#4e3c4a','#128688','#c99649','#637ec8','#b2bca3','#826b60','#de83a4','#cc9735','#393349','#9fbfe1','#f5d792','#56755c','#b53624','#8da9d8','#453779'];
 function held(id){
   const compact=[90,94,100,101,102,107].includes(id);
   const angle=[68,70,88,91,92,101,104].includes(id)?128:-52;
   const size=compact?84:126,grip=(angle>0?-1:1)*(compact?19:32);
   return `<g transform="translate(65 219) rotate(${angle})">${painting(id,grip,-grip,size)}</g>`
 }
 // Centered artwork shared by the portrait and independent arena actors.
 function charm(i,x=0,y=0){
   if(i>=83)return painting(i,x,y,56);
   const entry=boundArt[i];
   if(entry?.box)return `<g transform="translate(${x} ${y})">${artwork(entry)}</g>`;
   const c=palette[i]||gold;
   const disc='<circle r="19" fill="'+c+'" stroke="'+gold+'"/>';
   const loop='<path d="M-4 -17C-15 -33 15 -33 4 -17" fill="none"/>';
   const details={
    22:'<path d="M0 10V31" stroke-width="6"/><circle cy="-5" r="18"/><path d="M-12 -3L1 -14M-3 4L11 -8"/>',
    23:'<path d="M-12 9L-16 22M12 9L16 22M-20 -6Q-21 28 0 14Q21 28 20 -6L11 -11H-11ZM-15 -11Q0 -26 15 -11Z"/><path d="M0 -19Q-15 -28 4 -33" fill="none" stroke="#ddd"/>',
    24:'<path d="M-17 27L-11 -29M-12 -21Q-3 -28 18 -17L23 9Q3 0 -15 9Z"/><path d="M-9 1q6-7 11 0t12 0" fill="none"/>',
    25:loop+'<rect x="-16" y="-18" width="32" height="34" rx="10"/><path d="M0 16V29M-10 -18H10M-10 16H10" stroke-width="4"/><ellipse rx="8" ry="13" fill="#ffb448"/>',
    26:disc+'<path d="M0 -18V18M-18 0H18M-12 -12L12 12M-12 12L12 -12"/><circle r="9" fill="none"/>',
    27:'<circle cy="-11" r="10"/><ellipse cy="9" rx="16" ry="14"/><path d="M-9 -2H9L18 17" stroke="#b23a2c" stroke-width="4"/>'
   };
   const art=details[i]||disc;
   return `<g transform="translate(${x} ${y})" stroke="${gold}" fill="${c}" stroke-linejoin="round" stroke-linecap="round" stroke-width="2"><circle r="24" opacity=".14"/>${art}</g>`
 }
 function draw(w,r,items,sitting=false,petOnly=false,costume=VanityShop.equipped(1),auraStyle=VanityShop.equipped(2),gender=s?.gender||'Nam',dress=VanityShop.equipped(3)){
  const woman=gender==='Nữ';
  if(!woman||!Number.isInteger(dress)||!SilkMotifs[dress-1])dress=0;
  if(dress)costume=0;
  const [weapon,robe,left,right,relic,pet,halo,bao,khi]=w;
  const color=i=>colors[items[i]?.[2]]||gold;
  const layer=(j,shape)=>!items[w[j]]?'':'<g data-worn="'+j+'" data-item="'+w[j]+'"><title>'+items[w[j]][0]+'</title>'+shape+'</g>';
  const fabric=({6:'#ab7752',7:'#a1d9e7',8:'#dd889b',9:'#745743',10:'#b28de2',11:'#d38733',44:'#be4d47',45:'#738598',46:'#2ca9ac',47:'#354996',74:'#a19a58',75:'#799251',76:'#bccbdf',77:'#387275',78:'#695092',79:'#bc5243'})[robe]||fabrics[robe-108]||'#ebe1c7';
  const trim=[9,11,45,47,75,77].includes(robe);
  const hair=['#222337','#503d62','#713a32','#e3e9f0'][r];
  const skin=['#f9d1ac','#e2c9eb','#f5c095','#ffe1c0'][r];
  const sigil=halo>=0&&['#78ebc3','#ca82fa','#ff7752','#7dd9ff','#ffe78b'][Gear.aura()]||gold;
  function hand(i){
   if(i>=68)return held(i);
   if(i===5)return '<g transform="translate(65 193)"><path d="M0 32V-30" stroke="'+gold+'" stroke-width="6"/><path d="M0 -28Q42 -90 -34 -102Q4 -116 23 -84Q43 -49 0 -28Z" fill="#c695ef"/></g>';
   const c=({0:'#8eebc6',40:'#91eb89',41:'#b069de',38:'#ff7046',39:'#81d8ff',42:'#bd83ed',43:'#fff19b'})[i]||color(i);
   const blade='<path d="M-4 -24L-4 -124 0 -143 5 -123 4 -24Z" fill="'+c+'"/><path d="M0 -24V-137L5 -123 4 -24" fill="#efffff" stroke="none"/>';
   const head=i===1?'<path d="M0 -5L-37 -65Q0 -100 37 -65Z" fill="#fff0d0"/><path d="M0 -5L-20 -75M0 -5V-80M0 -5L20 -75" stroke="#c08c46"/>':
    i===3?'<rect x="-15" y="-105" width="30" height="148" rx="10" fill="#9a4f33"/><path d="M-6 -95V33M0 -95V33M6 -95V33" stroke="'+gold+'"/>':
    i===4?'<rect x="-16" y="-52" width="32" height="29" rx="4" fill="'+gold+'"/><path d="M-4 -58L8 -70 2 -56H10L-5 -38 0 -52Z" fill="#fff4b5"/>':
    i===39?'<path d="M0 -27V-121" stroke="#94754d" stroke-width="6"/><path d="M0 -163L-10 -115 0 -121 10 -115Z" fill="'+c+'"/><path d="M-2 -118L-15 -83 1 -98 7 -77 5 -117" fill="#cf5032"/>':
    i===41?'<path d="M0 0V-77" stroke="#bd8a43" stroke-width="8"/><rect x="-24" y="-88" width="48" height="30" fill="'+c+'" rx="4"/><path d="M4 -84L-8 -70H4L-5 -58" stroke="#fff" fill="none"/>':
    i===5||i===42?'<path d="M-6 -20Q-26 -108 14 -142Q-2 -111 9 -20Z" fill="'+c+'"/><path d="M0 -20Q-14 -99 12 -139" stroke="#fff" fill="none"/>':
    i===40?'<g transform="scale(.92 .62)">'+blade+'<g transform="rotate(-19)">'+blade+'</g>'+'</g>':blade;
   return '<g transform="translate(65 219) rotate(-12)"><path d="M0 25V-22" stroke="#a26b40" stroke-width="8"/>'+head+'<path d="M-14 -25Q0 -19 14 -25M-3 22H3" stroke="'+gold+'" stroke-width="5" fill="none"/></g>'
  }
  function ornament(i,j){
   if(i>=128)return painting(i,sitting?(j===2?78:222):(j===2?125:174),sitting?186:239,32);
   const x=j===2?125:174,c=({17:'#c189ef',20:'#f09a38',21:'#5bbcef',12:'#f35d53',15:'#ef7062',14:'#75ebb1',50:'#d39aff',48:gold})[i]||color(i);
   if(i===49)return '<path transform="translate('+x+' 44)" d="M-20 -8L-9 0 0 -16 9 0 20 -8 16 6H-16Z" fill="#647690" stroke="#c3dcf6"/>';
   if(i===50||i===66)return '<g transform="translate('+(j===2?126:174)+' 46)"><path d="M-13 2L18 -5" stroke="'+gold+'" stroke-width="4"/><path d="M0 0Q-24 -24 -15 -2Q-20 14 0 2Q17 12 14 -4Q19 -24 0 0" fill="'+c+'"/></g>';
   const shape=[13,18,19,48,65].includes(i)?'<circle r="8" stroke="'+c+'" fill="none" stroke-width="5"/>':i===16?'<path d="M-10 4Q-8 -16 0 -11Q8 -16 10 4Z" fill="'+gold+'"/>':i===12||i===15?'<path d="M0 0Q-22 -14 -8 2L0 10 8 2Q22 -14 0 0L0 -9Z" stroke="'+c+'" fill="none" stroke-width="4"/>':'<path d="M0 -12L9 0 0 12 -9 0Z" fill="'+c+'"/>';
   return '<g transform="translate('+(sitting?(j===2?78:222):x)+' '+(sitting?186:239)+')"><path d="M0 -30V22" stroke="'+gold+'" stroke-width="2"/><path d="M0 8L-5 38 0 35 5 38Z" fill="'+c+'"/>'+shape+'</g>'
  }
  const companion=pets[pet]||Companions.entry(pet);
  const petArt=companion?artwork(companion):'';
  if(petOnly)return '<g transform="scale(-.53 .53)">'+layer(5,petArt)+'</g>';
  return `<svg class="avatar24" data-gender="${gender}" data-pose="${sitting?'sitting':'standing'}" viewBox="${sitting?'-30 0 360 310':'0 0 300 440'}" role="img" aria-label="Tu sĩ 2D · ${w.filter(i=>i>=0).map(i=>items[i][0]).join(' · ')}" stroke="${ink}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
  <defs><linearGradient id="silk24" x2=".92" y2=".28"><stop stop-color="${fabric}"/><stop offset=".45" stop-color="${fabric}"/><stop offset="1" stop-color="#171e31"/></linearGradient></defs>
  ${VanityArt.halo(auraStyle)}
  ${sitting?'':`<ellipse cx="150" cy="407" rx="125" ry="19" fill="#10111a" stroke="#957342"/>
  <ellipse cx="150" cy="407" rx="109" ry="14" fill="none" stroke="#b99a57" opacity=".35"/>
  `}${layer(6,`<g fill="none" stroke="${sigil}"><circle cx="150" cy="158" r="116" stroke-width="14" opacity=".18"/><circle cx="150" cy="158" r="116" stroke-width="3"/><circle cx="150" cy="158" r="106" stroke-dasharray="2 9" stroke-width="5"/>${Array.from({length:8},(_,k)=>'<path transform="rotate('+k*45+' 150 158)" d="M150 24L158 42 150 60 142 42Z" fill="'+sigil+'"/>').join('')}</g>`)}
  <path d="M111 77Q114 30 150 37Q192 33 188 112Q194 171 251 210Q212 198 194 178Q208 235 251 255Q202 253 166 227L96 271Q122 205 109 170Q78 218 62 212Q110 156 111 77Z" fill="${hair}"/>
  ${sitting?'':`<path d="M108 351L105 392Q81 393 79 407H125L144 359M157 351L173 409H222Q218 396 194 389L190 347" fill="#292333"/>
  <path d="M113 173Q102 266 58 361L132 393 153 370 184 397 253 370Q202 310 190 176Z" fill="#293645"/>
  `}<path d="M107 130L146 108 195 130 179 209 121 210Z" fill="#f8ebd3"/>
  <g ${robe>=0?'data-worn="1" data-item="'+robe+'"':''} fill="${dress?SilkMotifs[dress-1].cloth:VanityArt.fabrics[costume]||'url(#silk24)'}">
    ${sitting?'':woman?SilkWomen.gown(dress):`<path d="M105 129L130 116 155 160 176 116 203 135 183 211Q219 321 240 361L177 386 146 243 123 379 62 355Q101 278 115 207Z"/>
    <path d="M113 125Q91 127 82 166L50 216 69 283 104 235 121 158M187 123Q220 133 214 181L237 239 200 288 185 211 175 154"/>
    `}${sitting?`<path d="M105 129L130 116 155 160 176 116 203 135 183 211 193 255 103 255 115 207Z"/>
   <path d="M112 210C84 198 52 199 35 227Q19 258 75 275L166 290 221 277Q281 265 266 226Q247 197 193 211L151 241Z" fill="#242b3d"/>
   <path d="M94 207Q44 194 35 233C14 276 116 282 188 278L204 253Q140 234 94 207Z"/>
   <path d="M191 248Q216 235 233 241Q246 249 230 256L193 267Z" fill="#313849" stroke="${gold}"/>
   <path d="M202 207Q253 192 267 232C280 264 204 287 108 287L96 263Q149 241 202 207Z"/>
   <path d="M99 262Q73 242 55 250Q45 264 99 278Z" fill="#313849" stroke="${gold}"/>
   <path d="M42 244Q60 233 121 253M108 274Q171 277 254 235M139 278Q181 279 220 261" stroke="${robe<0?'#64798c':gold}" fill="none" stroke-width="3"/>
   <path d="M110 125Q83 125 76 164L61 210Q53 239 108 242L141 222 123 195 102 200 121 152M190 125Q217 125 224 164L239 210Q247 239 192 242L159 222 177 195 198 200 179 152"/>
   <path d="M87 227Q91 211 128 201M213 227Q209 211 172 201" fill="none" stroke="${gold}" stroke-width="4"/>`:''}
    <path d="M132 117L157 156 180 116 189 122 137 205H122L149 165 122 122Z" fill="${robe<0?'#506477':'#e4d5b2'}"/>
    ${sitting?'':`<path d="M115 220L75 351 115 367M178 216Q194 290 222 357L183 373M58 216L75 260 97 225M195 241L201 266 228 237" fill="none" stroke="${robe<0?'#607787':gold}" stroke-width="3"/>
    `}${trim&&!dress?'<path d="M84 151L100 123 127 131 117 158ZM176 130L204 123 222 151 185 160ZM115 154L151 177 186 154 181 201H117Z" fill="#394053" stroke="'+gold+'"/><path d="M123 171L150 187 179 171M121 182L150 198 179 182" fill="none" stroke="'+gold+'"/>':''}
  </g>
  ${dress?SilkWomen.embroidery(dress,sitting):VanityArt.costume(costume,sitting)}
  <path d="M116 200L184 196 188 214 112 218Z" fill="#243043" stroke="${gold}"/><path d="M150 196L161 206 150 217 139 206Z" fill="#78cbb4" stroke="${gold}"/>
  ${sitting||woman?'':`<path d="M136 211Q135 294 113 338L133 331 152 216M155 216L169 303 184 317 170 211" fill="#793b37"/>
  `}<path d="M136 98L136 124 153 146 167 122 164 98Z" fill="${skin}"/>
  ${woman?SilkWomen.face(hair,skin,sitting,dress):`<ellipse cx="151" cy="32" rx="22" ry="21" fill="${hair}"/>
  <path d="M122 58Q106 42 139 39L144 29 152 42 164 28 170 41 190 44 171 55Z" fill="${gold}"/>
  <path d="M113 66Q135 31 180 59L180 85 176 106Q169 118 150 124Q119 110 118 93Z" fill="${skin}"/>
  <path d="M110 127C113 92 86 35 151 40Q198 40 184 118L165 60Q158 81 132 84L145 64Q130 84 118 86Z" fill="${hair}"/>
  <path d="M126 87L139 89M158 89L171 86${sitting?'M125 94Q132 99 140 94M158 94Q165 99 172 94':'M127 94L137 96M160 96L170 93'}" fill="none" stroke-width="3"/>
  <path d="M150 95L147 103H151M145 111H154" stroke="#a05f54" fill="none"/>`}
  ${r===1||r===2?'<path d="M114 67L96 34 126 51M180 48L205 31 185 70" fill="'+(r===1?'#a37bab':'#b56442')+'"/>':r===3?'<path d="M150 75L155 81 150 88 145 81Z" fill="#669cc1"/>':''}
  ${sitting?`<g transform="translate(-19 3) rotate(3 65 219)">${layer(0,hand(weapon))}</g>
  <path d="M121 200L138 216 125 237 107 220ZM179 200L162 216 175 237 193 220Z" fill="#273748" stroke="${gold}"/>
  <g fill="${skin}"><path d="M125 218Q134 210 149 204L155 207 145 215 167 214Q166 227 135 226Z"/><path d="M175 218Q166 210 152 204L147 207 155 215 134 218Q139 232 165 226Z"/></g>`:layer(0,hand(weapon))}
  ${sitting?'':`<path d="M54 212Q64 204 73 216L70 230 58 232Q51 222 54 212M211 228Q219 215 228 226L223 244 212 242Z" fill="${skin}"/>
  `}${layer(2,ornament(left,2))}${layer(3,ornament(right,3))}${layer(4,charm(relic,247,132))}
  ${layer(5,`<g transform="${sitting?'translate(299 253) scale(.61)':'translate(273 395) scale(.57)'}">${petArt}</g>`)}
  ${layer(7,charm(bao,sitting?54:29,sitting?41:300))}${layer(8,sitting?charm(khi,295,166):`<g transform="translate(271 280) scale(.88)">${charm(khi)}</g>`)}
  </svg>`
 }
 return {draw,charm,emblem}
})();
