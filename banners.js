/* Altura do banner = espaço realmente visível abaixo do cabeçalho (Safari com barra inferior). Calcula 1x e ao mudar a largura. */
(function () {
    var sec = document.querySelector('.banners'); if (!sec) return;
    var ult = 0;
    function fit() {
        var w = window.innerWidth; if (w === ult) return; ult = w;
        var topo = sec.getBoundingClientRect().top + (window.pageYOffset || 0);
        var vh = (document.documentElement.clientHeight || window.innerHeight);
        var h = Math.round(vh - topo);
        if (w > 700) { sec.style.removeProperty('--bnh'); return; }
        sec.style.setProperty('--bnh', Math.max(400, Math.min(780, h)) + 'px');
    }
    fit(); window.addEventListener('resize', fit); window.addEventListener('orientationchange', function () { ult = 0; setTimeout(fit, 250); });
    window.addEventListener('load', function () { ult = 0; fit(); });
})();
/* Carrossel dos banners do topo, guiado por JS para o vídeo realmente tocar o tempo prometido:
   todos os banners = 3 s no total (incluindo a transição de 0,4 s). O vídeo sempre recomeça do início. */
(function () {
    var view = document.querySelector('.bn-view'); if (!view) return;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var track = view.querySelector('.bn-track'), slides = [].slice.call(track.children), dots = [].slice.call(document.querySelectorAll('.bn-dots i'));
    var N = slides.length, DUR = 3000, i = 0, timer = null, hover = false, gen = 0;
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
    function mostra(n, primeira, resto) {
        var g = ++gen; i = n; if (resto) pos(n, false); else pos(n, true);
        var v = video(n);
        slides.forEach(function (s, k) { var o = video(k); if (o && k !== n) { o.pause(); try { o.currentTime = 0; } catch (e) {} } });
        function inicia() {
            if (g !== gen) return;
            agenda(function () { espera(function () { prox(); }); }, resto || DUR);   // 3 s no total por banner, contando a transição
        }
        if (!v) { inicia(); return; }
        try { v.currentTime = 0; } catch (e) {}
        var p = v.play(); if (p && p.catch) p.catch(function () {});
        if (primeira && (v.paused || v.readyState < 3)) {      // só na 1ª vez da página: espera o vídeo carregar (máx. 1,5 s)
            var feito = false;
            var ok = function () { if (feito) return; feito = true; v.removeEventListener('playing', ok); inicia(); };
            v.addEventListener('playing', ok); setTimeout(ok, 1500);
        } else inicia();
    }
    function espera(fn) { if (hover) { agenda(function () { espera(fn); }, 300); } else fn(); }
    function prox() {
        if (document.hidden) { agenda(prox, 500); return; }
        var n = i + 1;
        if (n >= N - 1) {                    // vai para o clone do banner 1 e volta ao verdadeiro sem ninguém ver
            ++gen; i = N - 1; pos(i, true); parar();
            timer = setTimeout(function () { mostra(0, false, DUR - 400); }, 400);
            return;
        }
        mostra(n);
    }
    if (window.matchMedia && matchMedia('(hover:hover)').matches) {
        view.addEventListener('mouseenter', function () { hover = true; });
        view.addEventListener('mouseleave', function () { hover = false; });
    }
    document.addEventListener('visibilitychange', function () { if (!document.hidden) { var v = video(i); if (v && v.paused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } } });
    pos(0, false); mostra(0, true);
})();
