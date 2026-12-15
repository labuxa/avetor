(function () {
  var cfg = window.ARVETOR || {};

  // WhatsApp
  if (cfg.whatsapp) {
    var url = "https://wa.me/" + cfg.whatsapp + "?text=" + encodeURIComponent(cfg.mensagemWhatsapp || "");
    document.querySelectorAll(".js-whats").forEach(function (a) {
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
    });
  }

  // E-mail
  document.querySelectorAll(".js-email").forEach(function (a) {
    if (cfg.email) {
      a.href = "mailto:" + cfg.email;
      a.textContent = cfg.email;
    } else {
      a.remove();
    }
  });

  // CNPJ
  document.querySelectorAll(".js-cnpj").forEach(function (el) {
    if (cfg.cnpj) el.textContent = "CNPJ " + cfg.cnpj;
    else el.remove();
  });

  // Ano
  document.querySelectorAll(".js-ano").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Menu mobile
  var btn = document.querySelector(".menu-btn");
  var menu = document.getElementById("menu");
  if (btn && menu) {
    btn.addEventListener("click", function () {
      var aberto = menu.classList.toggle("menu--aberto");
      btn.setAttribute("aria-expanded", aberto ? "true" : "false");
      btn.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        menu.classList.remove("menu--aberto");
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-label", "Abrir menu");
      });
    });
  }
})();
