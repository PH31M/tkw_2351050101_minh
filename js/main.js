// js/main.js — điểm khởi động duy nhất cho cả 3 trang.
// Mỗi hàm init tự kiểm tra sự tồn tại của phần tử mình phụ trách rồi thoát
// êm nếu trang hiện tại không có, nên một file này dùng chung được cho
// index.html, pricing.html và contact.html.
import { initHeaderOnScroll, initNav, initToTop } from "./nav.js";
import { initTheme } from "./theme.js";
import { initFaq } from "./faq.js";
import { initPricing } from "./pricing.js";
import { initSlider } from "./slider.js";
import { initReveal } from "./reveal.js";

initNav();
initHeaderOnScroll();
initToTop();
initTheme();
initFaq();
initPricing();
initSlider();
initReveal();
