/* (주)홀가분연구소 — 공통 스크립트 (가벼운 동작만 담당)
   ───────────────────────────────────────────────
   1) 모바일 메뉴 토글
   2) 포트폴리오 카테고리 필터
   3) 문의 폼 제출 → Formspree 연결 또는 안내 메시지 표시            */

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
  var params = new URLSearchParams(window.location.search);
  var initialCat = params.get("cat");

  function applyFilter(cat) {
    filterBtns.forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-filter") === cat);
    });
    cards.forEach(function (card) {
      var show = cat === "all" || card.getAttribute("data-category") === cat;
      card.style.display = show ? "" : "none";
    });
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var cat = btn.getAttribute("data-filter");
      applyFilter(cat);
      if (history.replaceState) {
        var url = cat === "all" ? "portfolio.html" : "portfolio.html?cat=" + cat;
        history.replaceState(null, "", url);
      }
    });
  });
  if (filterBtns.length && cards.length) {
    applyFilter(["edu", "consulting", "research"].indexOf(initialCat) > -1 ? initialCat : "all");
  }

  /* 3) 문의 폼 */
  var form = document.querySelector("#inquiry-form");
  if (form) {
    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      var success = document.querySelector("#form-success");
      var error = document.querySelector("#form-error");
      var action = form.getAttribute("action") || "";
      if (error) error.style.display = "none";

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      if (action.indexOf("FORM_ID") > -1) {
        if (error) {
          error.style.display = "block";
          error.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        return;
      }

      try {
        var res = await fetch(action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });
        if (!res.ok) throw new Error("submit failed");
        form.reset();
        form.style.display = "none";
        if (success) {
          success.style.display = "block";
          success.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      } catch (err) {
        if (error) {
          error.style.display = "block";
          error.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    });
  }
});
