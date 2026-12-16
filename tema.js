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
        var reduz = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
        function sincronizar() {
            var esc = raiz.getAttribute('data-tema') === 'escuro';
            vs.forEach(function (v) {
                var ativo = v.classList.contains('vid-escuro') === esc;
                if (ativo && !reduz) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
            });
        }
        new MutationObserver(sincronizar).observe(raiz, { attributes: true, attributeFilter: ['data-tema'] });
        sincronizar();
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
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();
