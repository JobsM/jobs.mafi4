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
    var ESCURAS = ['iphone18-card.webp','16e.webp','14pro.webp','iphone16.webp','11.webp','12.webp','12promax.webp','13.webp','13promax.webp','13prosev.webp','14sev.webp','15prosev.webp','16pro.webp','16sev.webp','17air.webp','17azul.webp','17branco.webp','17lavanda.webp','17preto.webp','17pro-blue.webp','17pro-silver.webp','17pro.webp','17salvia.webp','imac.webp','imacpro.webp','ipadairm5.webp','ipadprom2.webp','ipadprom4.webp','iphone-11pro-cinza.webp','iphone-11pro-prata.webp','iphone-12pro-azul.webp','iphone-12pro-grafite.webp','iphone-16promax-desert.webp','iphone-16promax-preto.webp','macbookairM5-midnight.webp','macbookairM5-silver.webp','macbookairM5-skyblue.webp','macbookairM5-starlight.webp','macbookprom5.webp','airpods4.webp','airpodspro3.webp','applewatchSE3.webp','applewatchseries11.webp','applewatchultra3.webp','applewatchultra.webp','d50-cross-1.webp','v20-mini-1.webp','v20.webp','v35.webp','v40-1.webp','v9max.webp','oculosmetaquest3.webp','metavanguardsprizm.webp','ps5.webp','m28-capa-produto-main.webp','scooter-n5-1.webp','scooter-n7-1.webp','scooter-n77-1.webp','scooter-s20-pro-1.webp','scooter-x1-1.webp','scooter-x18-plus-2.webp','triciclo-eletrico-1.webp','v15-sport-1.webp','v8-pro-s-1.webp','v8-pro-1.webp','x50-action-1.webp','15normal.webp'];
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
        function todas() { document.querySelectorAll('.img-container img, .pic img, .b-img img').forEach(troca); }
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
    function montar() {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'tema-btn';
        var lua = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 14.5A9 9 0 0 1 9.5 3a9 9 0 1 0 11.5 11.5z"/></svg>';
        var sol = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>';
        function pintar() {
            var escuro = raiz.getAttribute('data-tema') === 'escuro';
            b.innerHTML = (escuro ? sol : lua) + '<span>' + (escuro ? 'Modo claro' : 'Modo escuro') + '</span>';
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
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();
