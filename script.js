/* =========================================================
   mikky.dev — interactions
   Без библиотек: reveal, курсор, наклон фото, копирование email
   ========================================================= */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var noFx = window.location.search.indexOf("nofx") !== -1;

  if (noFx) {
    document.documentElement.classList.remove("js");
  }

  /* ---------- появление секций ---------- */

  var revealItems = document.querySelectorAll(".reveal");

  if (!noFx && "IntersectionObserver" in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  /* ---------- подсветка за курсором ---------- */

  var glow = document.querySelector(".cursor-glow");
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (glow && finePointer && !reduceMotion) {
    var targetX = window.innerWidth / 2;
    var targetY = window.innerHeight / 2;
    var currentX = targetX;
    var currentY = targetY;

    window.addEventListener(
      "pointermove",
      function (event) {
        targetX = event.clientX;
        targetY = event.clientY;
      },
      { passive: true }
    );

    (function animateGlow() {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      glow.style.transform =
        "translate(" + currentX + "px, " + currentY + "px) translate(-50%, -50%)";
      window.requestAnimationFrame(animateGlow);
    })();
  }

  /* ---------- лёгкий наклон фото ---------- */

  var photo = document.querySelector(".photo-card");
  var photoWrap = document.querySelector(".photo-wrap");

  if (photo && photoWrap && finePointer && !reduceMotion) {
    var baseRotation = 2;

    photoWrap.addEventListener("pointermove", function (event) {
      var rect = photoWrap.getBoundingClientRect();
      var px = (event.clientX - rect.left) / rect.width - 0.5;
      var py = (event.clientY - rect.top) / rect.height - 0.5;

      photo.style.transform =
        "rotate(" + baseRotation + "deg) " +
        "rotateY(" + (px * 9).toFixed(2) + "deg) " +
        "rotateX(" + (-py * 9).toFixed(2) + "deg)";
    });

    photoWrap.addEventListener("pointerleave", function () {
      photo.style.transform = "rotate(" + baseRotation + "deg)";
    });
  }

  /* ---------- копирование email ---------- */

  var copyButton = document.querySelector(".copy-email");
  var copyHint = document.getElementById("copyHint");

  function showHint(text) {
    if (!copyHint) return;
    copyHint.textContent = text;
    window.clearTimeout(showHint.timer);
    showHint.timer = window.setTimeout(function () {
      copyHint.textContent = "";
    }, 2600);
  }

  function legacyCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();

    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (error) {
      ok = false;
    }

    document.body.removeChild(area);
    return ok;
  }

  if (copyButton) {
    copyButton.addEventListener("click", function () {
      var email = copyButton.getAttribute("data-email") || "";

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard
          .writeText(email)
          .then(function () {
            showHint("email скопирован: " + email);
          })
          .catch(function () {
            showHint(legacyCopy(email) ? "email скопирован: " + email : email);
          });
      } else {
        showHint(legacyCopy(email) ? "email скопирован: " + email : email);
      }
    });
  }

  /* ---------- год в подвале ---------- */

  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();
