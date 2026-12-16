/* Carrossel dos banners do topo, guiado por JS para o vídeo realmente tocar o tempo prometido:
   banner 1 (iPhone 18 Pro Max) = 4 s de vídeo rodando; os demais = 4,5 s. O relógio só começa quando o vídeo
   está de fato tocando (ou após um limite curto, se o navegador barrar o autoplay). O vídeo sempre recomeça do início. */
(function () {
    var view = document.querySelector('.bn-view'); if (!view) return;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var track = view.querySelector('.bn-track'), slides = [].slice.call(track.children), dots = [].slice.call(document.querySelectorAll('.bn-dots i'));
    var N = slides.length, DUR = [4000, 4500, 4500, 4500, 0], i = 0, timer = null, hover = false, gen = 0;
    view.classList.add('js');
    function pos(n, anim) {
        track.style.transition = anim ? '' : 'none';
        track.style.transform = 'translate3d(' + (-n * 100 / N) + '%,0,0)';
        if (!anim) { void track.offsetWidth; track.style.transition = ''; }
        dots.forEach(function (d, k) { d.classList.toggle('on', k === (n % 4)); });
    }
    function video(n) { return slides[n] && slides[n].querySelector('video'); }
    function parar() { clearTimeout(timer); }
    function agenda(fn, ms) { parar(); timer = setTimeout(fn, ms); }
    function mostra(n) {
        var g = ++gen; i = n; pos(n, true);
        var v = video(n);
        slides.forEach(function (s, k) { var o = video(k); if (o && k !== n) { o.pause(); try { o.currentTime = 0; } catch (e) {} } });
        function segura() { if (g !== gen) return; agenda(function () { espera(function () { prox(); }); }, DUR[n] || 4500); }
        if (!v) { agenda(segura, 500); return; }
        agenda(function () {                 // depois da transição de 0,5 s: garante vídeo no começo e tocando
            if (g !== gen) return;
            try { v.currentTime = 0; } catch (e) {}
            var p = v.play(); if (p && p.catch) p.catch(function () {});
            if (!v.paused && v.readyState >= 3) { segura(); return; }
            var feito = false;
            function ok() { if (feito) return; feito = true; v.removeEventListener('playing', ok); segura(); }
            v.addEventListener('playing', ok);
            setTimeout(ok, 2500);            // não trava se o celular bloquear o vídeo
        }, 500);
    }
    function espera(fn) { if (hover) { agenda(function () { espera(fn); }, 300); } else fn(); }
    function prox() {
        if (document.hidden) { agenda(prox, 500); return; }
        var n = i + 1;
        if (n >= N - 1) {                    // vai para o clone do banner 1 e volta ao verdadeiro sem ninguém ver
            ++gen; i = N - 1; pos(i, true); parar();
            timer = setTimeout(function () { pos(0, false); mostra(0); }, 520);
            return;
        }
        mostra(n);
    }
    if (window.matchMedia && matchMedia('(hover:hover)').matches) {
        view.addEventListener('mouseenter', function () { hover = true; });
        view.addEventListener('mouseleave', function () { hover = false; });
    }
    document.addEventListener('visibilitychange', function () { if (!document.hidden) { var v = video(i); if (v && v.paused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } } });
    pos(0, false); mostra(0);
})();
