/* ============================================================
   MR.MAN Associate — ইন্টারঅ্যাকশন স্ক্রিপ্ট
   - মোবাইল মেনু খোলা/বন্ধ করা
   - স্ক্রল করার সময় নেভিগেশনে বর্তমান সেকশন হাইলাইট করা
   ============================================================ */
(function(){
  "use strict";

  var menuBtn = document.getElementById("menu-btn");
  var mobileMenu = document.getElementById("mobile-menu");

  if (menuBtn && mobileMenu){
    menuBtn.addEventListener("click", function(){
      var isOpen = !mobileMenu.hidden;
      mobileMenu.hidden = isOpen;
      menuBtn.setAttribute("aria-expanded", String(!isOpen));
    });
    mobileMenu.querySelectorAll("a").forEach(function(link){
      link.addEventListener("click", function(){
        mobileMenu.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  var navLinks = document.querySelectorAll('nav.tabs a[href^="#"]');
  var sections = [];
  navLinks.forEach(function(link){
    var id = link.getAttribute("href").slice(1);
    var sec = document.getElementById(id);
    if (sec) sections.push({ id: id, el: sec, link: link });
  });

  function onScroll(){
    var pos = window.scrollY + 120;
    var current = sections[0] ? sections[0].id : null;
    sections.forEach(function(s){
      if (s.el.offsetTop <= pos) current = s.id;
    });
    navLinks.forEach(function(link){
      link.classList.toggle("is-active", link.getAttribute("href") === "#" + current);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
