'use strict';
// Brocade embroidered in a 40 × 48 panel on each skirt.
const SilkMotifs = [
  {
    "trim": "#d85a68",
    "cloth": "#240d14",
    "svg": "<g stroke-linecap=\"round\"><path d=\"M6 42Q15 33 21 22T34 10M18 28Q26 29 33 34M14 31Q11 23 11 16\" stroke=\"#e8bf5a\" stroke-width=\"1.5\" fill=\"none\"/><path d=\"M21 21c-3-7 3-7 0 0c4-5 7 0 0 0c5 2 2 6 0 0c-2 6-5 2 0 0c-7 0-4-5 0 0ZM11 16c-2-5 2-5 0 0c3-3 5 0 0 0c3 1 1 4 0 0c-1 4-3 1 0 0c-5 0-3-3 0 0Z\" fill=\"#fff6e8\"/><path d=\"M21 21h.1M11 16h.1M33 34h.1\" stroke=\"#f2c864\" stroke-width=\"2.5\"/></g>"
  },
  {
    "trim": "#5aa87f",
    "cloth": "#0d1e17",
    "svg": "<g stroke-linecap=\"round\"><path d=\"M14 44l1-11m0-2l1-11m0-2l1-11M13 32h4M14 19h4M25 44l1-14m0-2l1-12M24 29h4\" stroke=\"#e8bf5a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M16 19Q23 13 30 14Q23 18 16 19ZM16 19Q10 12 6 14Q11 17 16 19ZM26 29Q32 23 36 25Q31 28 26 29ZM27 16Q31 9 35 9Q32 14 27 16Z\" fill=\"#fff6e8\"/><path d=\"M16 19Q9 20 7 25Q12 22 16 19ZM15 32Q9 34 7 39Q12 36 15 32Z\" fill=\"#f2cf6c\"/></g>"
  },
  {
    "trim": "#9ecae8",
    "cloth": "#0f1826",
    "svg": "<g fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 8v26M9 15l22 12M9 27l22-12M17 12l3 3 3-3M17 30l3-3 3 3M26 14v4l4 1M10 23l4 1v4M10 19l4-1v-4M26 28v-4l4-1\" stroke=\"#fff\" stroke-width=\"1.4\"/><circle cx=\"20\" cy=\"21\" r=\"3.5\" stroke=\"#e8bf5a\" stroke-width=\"1.2\"/><path d=\"M20 19.5v3M18.5 21h3M9 35v6M6 38h6M31 36v4M29 38h4\" stroke=\"#e8bf5a\" stroke-width=\"1.3\"/></g>"
  },
  {
    "trim": "#d9b15f",
    "cloth": "#1a1126",
    "svg": "<g stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 21C14 10 4 11 6 20C7 25 14 25 20 24C26 25 33 25 34 20C36 11 26 10 20 21Z\" fill=\"#fff6e8\" stroke=\"#e8bf5a\"/><path d=\"M20 24C13 26 9 32 12 39C15 36 18 32 20 29C22 32 25 36 28 39C31 32 27 26 20 24Z\" fill=\"#f2cf6c\"/><path d=\"M20 17v14M19 17Q16 11 13 12M21 17Q24 11 27 12M17 20L11 16M23 20L29 16M11 18h.1M29 18h.1\" stroke=\"#e8bf5a\" stroke-width=\"1.5\" fill=\"none\"/></g>"
  },
  {
    "trim": "#f0b849",
    "cloth": "#220b0f",
    "svg": "<g stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M16 21C21 12 29 8 35 10C31 15 27 19 21 23Z\" fill=\"#fff6e8\"/><path d=\"M19 23C25 18 32 17 35 20C30 23 25 25 21 25Z\" fill=\"#f2cf6c\"/><path d=\"M10 12L13 10Q16 10 15 16T22 27Q25 35 19 42M13 10Q18 6 22 8M21 27Q14 33 11 41M22 27Q29 33 28 42\" stroke=\"#e8bf5a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M11 41h.1M19 42h.1M28 42h.1\" stroke=\"#fff6e8\" stroke-width=\"2.6\"/></g>"
  },
  {
    "trim": "#e6c567",
    "cloth": "#0b1022",
    "svg": "<g stroke-linecap=\"round\"><path d=\"M9 11L21 18L32 11M21 18L11 33L30 36M10 16A11 11 0 0 1 32 16\" stroke=\"#e8bf5a\" stroke-width=\".9\" fill=\"none\"/><path d=\"M21 9Q22 17 30 18Q22 19 21 27Q20 19 12 18Q20 17 21 9ZM30 32Q31 35 34 36Q31 37 30 40Q29 37 26 36Q29 35 30 32Z\" fill=\"#fff6e8\"/><path d=\"M11 28Q12 32 16 33Q12 34 11 38Q10 34 6 33Q10 32 11 28Z\" fill=\"#f2cf6c\"/><path d=\"M9 11h.1M32 11h.1M33 25h.1M7 22h.1\" stroke=\"#fff6e8\" stroke-width=\"2\"/></g>"
  },
  {
    "trim": "#e695ac",
    "cloth": "#1e101c",
    "svg": "<g stroke=\"#e8bf5a\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 13c4 3 5 10 5 15c-5-3-7-9-5-15zm12 0c-4 3-5 10-5 15c5-3 7-9 5-15z\" fill=\"#f2cf6c\" stroke=\"none\"/><path d=\"M20 9c4 6 4 14 0 19c-4-5-4-13 0-19zM7 19c5 0 9 4 11 9c-6 0-10-4-11-9zm26 0c-5 0-9 4-11 9c6 0 10-4 11-9z\" fill=\"#fff6e8\" stroke-width=\".7\"/><path d=\"M11 31Q20 34 29 31M7 36Q13 34 20 36T33 36M12 40Q20 38 28 40\" stroke-width=\"1.3\" fill=\"none\"/></g>"
  },
  {
    "trim": "#b488e8",
    "cloth": "#180e28",
    "svg": "<g stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 23c-4 0-4-7 2-7c2-6 12-6 14 0c6-1 9 5 4 7z\" fill=\"#fff6e8\"/><path d=\"M14 36c-4 0-3-5 2-5c2-4 9-3 10 1c4 0 4 4 0 4z\" fill=\"#f2cf6c\"/><path d=\"M15 20c-2-2 0-5 3-3c2 1 1 4-2 3m13 3q6 0 5 4q-2 2-6 1M7 33q3-3 6-1m-3 8q10-2 20 0\" stroke=\"#e8bf5a\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M18 34c-1-2 1-4 3-2\" stroke=\"#fff6e8\" stroke-width=\"1.1\" fill=\"none\"/></g>"
  }
];
