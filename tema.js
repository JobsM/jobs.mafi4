/* Tema escuro de Natal (padrão) com botão para alternar claro/escuro. A escolha fica salva no aparelho.
   Para mudar o padrão para CLARO, troque PADRAO para 'claro'. Carregue este arquivo no <head>, antes do CSS (evita piscar). */
(function () {
    var PADRAO = 'escuro', KEY = 'tema', raiz = document.documentElement, atual = PADRAO;
    try { var salvo = localStorage.getItem(KEY); if (salvo === 'claro' || salvo === 'escuro') atual = salvo; } catch (e) {}
    raiz.setAttribute('data-tema', atual);

    // Vídeo do topo da home: toca a versão do tema atual e pausa a outra
    function videos() {
        var vs = document.querySelectorAll('.vid video');
        if (!vs.length) return;
        // celular: usa o vídeo vertical (os 4 iPhones em 2x2). O atributo media do <source> não funciona nos navegadores.
        var mq = window.matchMedia('(max-width:700px)');
        function formato() {
            vs.forEach(function (v) {
                var h = v.getAttribute('data-h') || (v.querySelector('source') || {}).src, mob = mq.matches;
                if (!v.getAttribute('data-h')) { v.setAttribute('data-h', h); v.setAttribute('data-ph', v.getAttribute('poster') || ''); }
                var alvo = mob ? v.getAttribute('data-v') : v.getAttribute('data-h');
                if (alvo && v.getAttribute('data-atual') !== alvo) {
                    v.setAttribute('data-atual', alvo); v.setAttribute('src', alvo);
                    v.setAttribute('poster', mob ? v.getAttribute('data-pv') : v.getAttribute('data-ph'));
                    v.load();
                }
            });
        }
        formato();
        if (mq.addEventListener) mq.addEventListener('change', function () { formato(); sincronizar(); });
        var reduz = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
        function sincronizar() {
            var esc = raiz.getAttribute('data-tema') === 'escuro';
            vs.forEach(function (v) {
                var ativo = v.classList.contains('vid-escuro') === esc;
                if (ativo && !reduz) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else { v.pause(); if (v.closest('.bn')) { try { v.currentTime = 0; } catch (x) {} } }
            });
        }
        new MutationObserver(sincronizar).observe(raiz, { attributes: true, attributeFilter: ['data-tema'] });
        sincronizar();
    }

    // Fotos de fundo branco: no modo escuro usa a versão com o fundo na cor do site (produto idêntico, só o fundo muda).
    // As versões ficam em img/escuro/ com o mesmo nome. Para uma foto nova, gere a versão e acrescente o nome aqui.
    var ESCURAS = ['iphone18-card.webp','16e.webp','14pro.webp','iphone16.webp','11.webp','12.webp','12promax.webp','13.webp','13promax.webp','13prosev.webp','14sev.webp','15prosev.webp','16pro.webp','16sev.webp','17air.webp','17azul.webp','17branco.webp','17lavanda.webp','17preto.webp','17pro-blue.webp','17pro-silver.webp','17pro.webp','17salvia.webp','17sev.webp','imac.webp','imacpro.webp','ipadairm5.webp','ipadprom2.webp','ipadprom4.webp','iphone-11pro-cinza.webp','iphone-11pro-prata.webp','iphone-12pro-azul.webp','iphone-12pro-grafite.webp','iphone-16promax-desert.webp','iphone-16promax-preto.webp','macbookairM5-midnight.webp','macbookairM5-silver.webp','macbookairM5-skyblue.webp','macbookairM5-starlight.webp','macbookprom5.webp','airpods4.webp','airpodspro3.webp','applewatchSE3.webp','applewatchseries11.webp','applewatchultra3.webp','applewatchultra.webp','d50-cross-1.webp','v20-mini-1.webp','v20.webp','v35.webp','v40-1.webp','v9max.webp','oculosmetaquest3.webp','metavanguardsprizm.webp','ps5.webp','m28-capa-produto-main.webp','scooter-n5-1.webp','scooter-n7-1.webp','scooter-n77-1.webp','scooter-s20-pro-1.webp','scooter-x1-1.webp','scooter-x18-plus-2.webp','triciclo-eletrico-1.webp','v15-sport-1.webp','v8-pro-s-1.webp','v8-pro-1.webp','x50-action-1.webp','15normal.webp','wayfarergen2.webp','macbookairM5-lateral.webp'];
    function fotos() {
        var set = {}; ESCURAS.forEach(function (n) { set[n] = 1; });
        function troca(img) {
            var s = img.getAttribute('src') || '', m = s.match(/^(.*?)img\/(escuro\/)?([^\/?#]+)(.*)$/);
            if (!m) return;
            var esc = raiz.getAttribute('data-tema') === 'escuro', ja = !!m[2], cx = img.closest('.img-container, .pic, .b-img');
            if (!ja) img.setAttribute('data-claro', s);
            if (esc && !ja && set[m[3]]) { img.setAttribute('src', m[1] + 'img/escuro/' + m[3] + m[4]); if (cx) cx.classList.add('dk'); }
            else if (!esc && ja && img.getAttribute('data-claro')) { img.setAttribute('src', img.getAttribute('data-claro')); if (cx) cx.classList.remove('dk'); }
            else if (!esc && cx) cx.classList.remove('dk');
            else if (esc && !ja && cx) cx.classList.remove('dk');
        }
        function todas() { document.querySelectorAll('.img-container img, .pic img, .b-img img, .air img').forEach(troca); }
        var obs = new MutationObserver(function (ms) {
            ms.forEach(function (r) { if (r.type === 'attributes' && r.target.tagName === 'IMG') troca(r.target); });
        });
        obs.observe(document.body, { attributes: true, attributeFilter: ['src'], subtree: true });
        new MutationObserver(todas).observe(raiz, { attributes: true, attributeFilter: ['data-tema'] });
        todas();
    }

    // Vídeos do site (inclusive os dos banners): sempre mudos, em loop, sem controles. Autoplay só quando visíveis (economiza bateria).
    function mudos() {
        var vs = document.querySelectorAll('video');
        if (!vs.length) return;
        var reduz = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
        vs.forEach(function (v) {
            v.muted = true; v.defaultMuted = true; v.setAttribute('muted', ''); v.loop = true; v.playsInline = true; v.removeAttribute('controls');
            v.addEventListener('volumechange', function () { if (!v.muted) v.muted = true; });
        });
        if (!('IntersectionObserver' in window)) return;
        var io = new IntersectionObserver(function (es) {
            es.forEach(function (e) {
                var v = e.target;
                if (v.closest('.vid')) return;        // o vídeo do topo já é controlado pelo tema
                if (e.isIntersecting && !reduz) { if (v.closest('.bn') && v.paused) { try { v.currentTime = 0; } catch (x) {} } var p = v.play(); if (p && p.catch) p.catch(function () {}); } else { v.pause(); if (v.closest('.bn')) { try { v.currentTime = 0; } catch (x) {} } }
            });
        }, { threshold: 0.25 });
        vs.forEach(function (v) { io.observe(v); });
        // celular: se o navegador barrou o autoplay, tenta de novo quando o vídeo carrega e no primeiro toque/rolagem
        function tenta() {
            if (reduz) return;
            vs.forEach(function (v) {
                if (v.closest('.vid') || !v.paused) return;
                var r = v.getBoundingClientRect(), vw = window.innerWidth;
                if (r.width && r.right > 0 && r.left < vw * 0.75 && r.bottom > 0 && r.top < window.innerHeight) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
            });
        }
        vs.forEach(function (v) { v.addEventListener('loadeddata', tenta); v.addEventListener('canplay', tenta); });
        ['touchstart', 'scroll', 'click'].forEach(function (ev) { window.addEventListener(ev, tenta, { passive: true, once: true }); });
        document.addEventListener('visibilitychange', function () { if (!document.hidden) tenta(); });
        setInterval(tenta, 1500);
    }
    function contadores() {
        var els = document.querySelectorAll('[data-cont]');
        if (!els.length || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
        function roda(el) {
            var fim = parseFloat(el.getAttribute('data-cont')), dec = +el.getAttribute('data-dec') || 0, t0 = null;
            function f(t) {
                if (t0 === null) t0 = t;
                var p = Math.min((t - t0) / 1200, 1), v = fim * (1 - Math.pow(1 - p, 3));
                el.textContent = v.toFixed(dec).replace('.', ',');
                if (p < 1) requestAnimationFrame(f);
            }
            el.textContent = (0).toFixed(dec).replace('.', ',');
            requestAnimationFrame(f);
        }
        var io = new IntersectionObserver(function (es) {
            es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); roda(e.target); } });
        }, { threshold: 0.6 });
        els.forEach(function (el) { io.observe(el); });
    }
    function montar() {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'tema-btn';
        var chip = '<span class="chip" aria-hidden="true">'
          + '<svg class="tm-sun" viewBox="0 0 32 32"><defs>'
          + '<radialGradient id="tmS" cx="42%" cy="40%" r="62%"><stop offset="0" stop-color="#fffdf0"/><stop offset=".4" stop-color="#ffe45c"/><stop offset=".8" stop-color="#ffa51f"/><stop offset="1" stop-color="#f07a0a"/></radialGradient>'
          + '<radialGradient id="tmG" r="50%"><stop offset="0" stop-color="#ffd24a" stop-opacity=".75"/><stop offset=".55" stop-color="#ff9d1c" stop-opacity=".28"/><stop offset="1" stop-color="#ff9d1c" stop-opacity="0"/></radialGradient></defs>'
          + '<circle cx="16" cy="16" r="15.5" fill="url(#tmG)"/>'
          + '<g class="tm-rays" stroke="#ffd35a" stroke-linecap="round" stroke-width="1.3" opacity=".9">'
          + '<path d="M16 3.2v3M16 25.8v3M3.2 16h3M25.8 16h3M6.9 6.9l2.1 2.1M23 23l2.1 2.1M6.9 25.1L9 23M23 9l2.1-2.1"/></g>'
          + '<circle cx="16" cy="16" r="7" fill="url(#tmS)"/>'
          + '<circle cx="13.6" cy="13.4" r="2.6" fill="#fff" opacity=".45"/></svg>'
          + '<svg class="tm-moon" viewBox="0 0 32 32"><defs>'
          + '<radialGradient id="tmM" cx="36%" cy="34%" r="75%"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#e7e8ef"/><stop offset="1" stop-color="#9a9cab"/></radialGradient>'
          + '<radialGradient id="tmD" cx="30%" cy="35%" r="80%"><stop offset=".55" stop-color="#1a1220" stop-opacity="0"/><stop offset="1" stop-color="#1a1220" stop-opacity=".55"/></radialGradient></defs>'
          + '<g fill="#fff"><circle class="tm-st" cx="5" cy="7" r=".9"/><circle class="tm-st b" cx="27" cy="6" r=".7"/><circle class="tm-st c" cx="27.5" cy="25" r=".8"/><circle class="tm-st" cx="6" cy="24" r=".6"/></g>'
          + '<circle cx="16" cy="16" r="9" fill="url(#tmM)"/>'
          + '<g fill="#8b8d9e" opacity=".42"><circle cx="19.5" cy="13" r="2.1"/><circle cx="14" cy="19.5" r="2.6"/><circle cx="20" cy="20.5" r="1.3"/><circle cx="12.5" cy="12.5" r="1.1"/><circle cx="22" cy="16.5" r=".8"/></g>'
          + '<circle cx="16" cy="16" r="9" fill="url(#tmD)"/></svg></span>';
        function pintar() {
            var escuro = raiz.getAttribute('data-tema') === 'escuro';
            if (!b.firstChild) b.innerHTML = chip + '<span class="tm-txt"></span>';
            b.classList.toggle('e', escuro);
            b.querySelector('.tm-txt').textContent = escuro ? 'Modo claro' : 'Modo escuro';
            b.setAttribute('aria-pressed', escuro ? 'true' : 'false');
            b.setAttribute('aria-label', escuro ? 'Mudar para o modo claro' : 'Mudar para o modo escuro');
        }
        b.addEventListener('click', function () {
            var novo = raiz.getAttribute('data-tema') === 'escuro' ? 'claro' : 'escuro';
            raiz.setAttribute('data-tema', novo);
            try { localStorage.setItem(KEY, novo); } catch (e) {}
            pintar();
        });
        pintar();
        document.body.appendChild(b);
        videos();
        mudos();
        fotos();
        contadores();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();
