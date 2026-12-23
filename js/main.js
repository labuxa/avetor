(function () {
  var cfg = window.AVETOR || {};

  // Google Ads: conta como conversão o clique em qualquer link do WhatsApp
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="https://wa.me/"]');
    if (a && typeof window.gtag === "function") {
      window.gtag("event", "conversion", { send_to: "AW-18650478070/R_HjCOuuqdIdEPbrnr1F" });
    }
  });

  // WhatsApp: botões gerais e botões de cada serviço
  if (cfg.whatsapp) {
    var base = "https://wa.me/" + cfg.whatsapp + "?text=";
    document.querySelectorAll(".js-whats").forEach(function (a) {
      var msg = cfg.mensagemWhatsapp || "";
      var servico = a.getAttribute("data-servico");
      if (servico) {
        msg = msg.replace("gostaria de um orçamento.", "gostaria de um orçamento de " + servico + ".");
      }
      a.href = base + encodeURIComponent(msg);
      a.target = "_blank";
      a.rel = "noopener";
    });
  }

  // Telefone visível, formatado: (31) 98274-2652
  document.querySelectorAll(".js-tel").forEach(function (a) {
    var n = (cfg.whatsapp || "").replace(/^55/, "");
    if (n.length === 11) {
      a.textContent = "WhatsApp (" + n.slice(0, 2) + ") " + n.slice(2, 7) + "-" + n.slice(7);
      a.href = "https://wa.me/" + cfg.whatsapp;
      a.target = "_blank";
      a.rel = "noopener";
    } else {
      a.remove();
    }
  });

  // E-mail
  document.querySelectorAll(".js-email").forEach(function (a) {
    if (cfg.email) {
      a.href = "mailto:" + cfg.email;
      a.textContent = cfg.email;
    } else {
      a.remove();
    }
  });

  // Instagram
  document.querySelectorAll(".js-insta").forEach(function (a) {
    if (cfg.instagram) {
      a.href = "https://www.instagram.com/" + cfg.instagram + "/";
      a.textContent = "@" + cfg.instagram;
      a.target = "_blank";
      a.rel = "noopener";
    } else {
      a.remove();
    }
  });
  if (!cfg.instagram) {
    document.querySelectorAll(".js-insta-rodape").forEach(function (el) { el.remove(); });
  }

  // CNPJ
  document.querySelectorAll(".js-cnpj").forEach(function (el) {
    if (cfg.cnpj) {
      el.textContent = "";
      el.appendChild(document.createElement("br"));
      el.appendChild(document.createTextNode("CNPJ " + cfg.cnpj));
    } else {
      el.remove();
    }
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

// Carrossel de tecnologias: avança um logo a cada 2,5 s
(function () {
  var trilho = document.querySelector(".tec__trilho");
  if (!trilho || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var pausado = false;
  trilho.parentNode.addEventListener("mouseenter", function () { pausado = true; });
  trilho.parentNode.addEventListener("mouseleave", function () { pausado = false; });
  setInterval(function () {
    if (pausado || document.hidden) return;
    var item = trilho.firstElementChild;
    var passo = item.getBoundingClientRect().width + parseFloat(getComputedStyle(trilho).gap || 0);
    trilho.style.transition = "transform .6s ease";
    trilho.style.transform = "translateX(-" + passo + "px)";
    setTimeout(function () {
      trilho.style.transition = "none";
      trilho.appendChild(item);
      trilho.style.transform = "none";
    }, 650);
  }, 2500);
})();
