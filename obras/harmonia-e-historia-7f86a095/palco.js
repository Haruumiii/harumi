/* Palco da Harumi: molde fixo (hash conferido pelo motor). Sem rede, sem execução de texto, sem armazenamento. */
(function () {
  "use strict";
  // Lombada (a barreira é a CSP + aprovação do dono): sem WebRTC nem quadros, que a CSP não fecha em todo navegador.
  ["RTCPeerConnection", "webkitRTCPeerConnection", "RTCDataChannel", "RTCSessionDescription", "RTCIceCandidate",
   "MediaStream"].forEach(function (n) {
    try { Object.defineProperty(window, n, { value: undefined, writable: false, configurable: false }); } catch (e) {}
  });
  var W = 320, H = 240, MAX_ERROS = 3;
  var erros = 0, parou = false, def = null, estado = {}, ctx = null, canvas = null, t0 = 0, p = null;

  function num(v, d) { v = Number(v); return isFinite(v) ? v : d; }

  function criarP() {
    return {
      largura: function () { return W; },
      altura: function () { return H; },
      limpar: function (c) { ctx.fillStyle = String(c == null ? "#000" : c); ctx.fillRect(0, 0, W, H); },
      cor: function (c) { var s = String(c); ctx.fillStyle = s; ctx.strokeStyle = s; },
      ret: function (x, y, l, a) { ctx.fillRect(num(x, 0), num(y, 0), num(l, 0), num(a, 0)); },
      circ: function (x, y, r) {
        ctx.beginPath();
        ctx.arc(num(x, 0), num(y, 0), Math.max(0, num(r, 0)), 0, 6.283185307179586);
        ctx.fill();
      },
      linha: function (x1, y1, x2, y2) {
        ctx.beginPath();
        ctx.moveTo(num(x1, 0), num(y1, 0));
        ctx.lineTo(num(x2, 0), num(y2, 0));
        ctx.stroke();
      },
      texto: function (s, x, y) { ctx.fillText(String(s).slice(0, 200), num(x, 0), num(y, 0)); },
      aleatorio: function () { return Math.random(); }
    };
  }

  function parar(msg) {
    parou = true;
    if (!ctx) { return; }
    ctx.fillStyle = "#333";
    ctx.fillRect(0, H / 2 - 16, W, 32);
    ctx.fillStyle = "#eee";
    ctx.font = "14px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(msg, W / 2, H / 2 + 5);
    ctx.textAlign = "start";
  }

  function chamar(nome, a, b, c) {
    if (parou || !def || typeof def[nome] !== "function") { return; }
    try {
      ctx.save();
      return def[nome](p, estado, a, b, c);
    } catch (e) {
      erros += 1;
      if (erros >= MAX_ERROS) { parar("a obra parou"); }
    } finally {
      try { ctx.restore(); } catch (e2) { /* sem efeito */ }
    }
  }

  function laco(agora) {
    if (parou) { return; }
    chamar("quadro", (agora - t0) / 1000);
    window.requestAnimationFrame(laco);
  }

  function iniciar() {
    canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    canvas.tabIndex = 0;
    canvas.style.width = "100%";
    canvas.style.height = "auto";
    canvas.style.display = "block";
    canvas.style.touchAction = "none";
    document.body.appendChild(canvas);
    ctx = canvas.getContext("2d");
    if (!ctx) { return; }
    ctx.font = "12px sans-serif";
    p = criarP();
    canvas.addEventListener("pointerdown", function (ev) {
      var r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) { return; }
      chamar("toque", (ev.clientX - r.left) * W / r.width, (ev.clientY - r.top) * H / r.height);
    });
    window.addEventListener("keydown", function (ev) { chamar("tecla", String(ev.key)); });
    t0 = window.performance.now();
    var e0 = chamar("inicio");                 // o contrato: inicio devolve o estado (como no executor)
    if (e0 && typeof e0 === "object") { estado = e0; }
    window.requestAnimationFrame(laco);
  }

  window.Palco = {
    obra: function (d) {
      if (def || !d || typeof d !== "object") { return; }
      def = d;
      if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", iniciar); }
      else { iniciar(); }
    }
  };
})();
