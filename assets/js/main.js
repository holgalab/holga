/* (주)홀가분연구소 — 공통 스크립트 (가벼운 동작만 담당)
   ───────────────────────────────────────────────
   1) 모바일 메뉴 토글
   2) 포트폴리오 카테고리 필터
   3) 문의 폼 제출 → 완료 화면 표시(목업: 실제 전송은 하지 않음)            */

document.addEventListener("DOMContentLoaded", function () {
  /* 1) 모바일 메뉴 */
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.querySelector(".nav__menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      menu.classList.toggle("is-open");
    });
  }

  /* 2) 포트폴리오 필터 */
  var filterBtns = document.querySelectorAll(".filter button");
  var cards = document.querySelectorAll("[data-category]");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var cat = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      cards.forEach(function (card) {
        var show = cat === "all" || card.getAttribute("data-category") === cat;
        card.style.display = show ? "" : "none";
      });
    });
  });

  /* 3) 문의 폼 (목업) */
  var form = document.querySelector("#inquiry-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault(); // ※ 실제 구축 시 외부 폼 서비스(Formspree 등)로 연결
      var success = document.querySelector("#form-success");
      form.style.display = "none";
      if (success) {
        success.style.display = "block";
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }
});
