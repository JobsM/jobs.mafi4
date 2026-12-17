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
    /* Arrastar os banners: dedo no celular, mouse no PC. Rolagem vertical da página continua livre (touch-action: pan-y). */
    function vai(n) {                         // anda para o banner n (aceita -1 e N-1 com volta invisível)
        parar(); ++gen;
        if (n < 0) { pos(N - 1, false); mostra(N - 2); return; }
        if (n >= N - 1) { i = N - 1; pos(i, true); timer = setTimeout(function () { mostra(0, false, DUR - 400); }, 400); return; }
        mostra(n);
    }
    var x0 = 0, y0 = 0, dx = 0, arrasto = false, decidido = false, ativo = false, moveu = false, larg = 1, pid = null;
    view.style.touchAction = 'pan-y';
    [].forEach.call(view.querySelectorAll('img,a'), function (el) { el.setAttribute('draggable', 'false'); });
    view.addEventListener('dragstart', function (e) { e.preventDefault(); });
    view.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        ativo = true; decidido = false; arrasto = false; moveu = false; dx = 0; x0 = e.clientX; y0 = e.clientY; pid = e.pointerId;
        larg = view.clientWidth || 1;
    });
    view.addEventListener('pointermove', function (e) {
        if (!ativo || e.pointerId !== pid) return;
        var mx = e.clientX - x0, my = e.clientY - y0;
        if (!decidido) {
            if (Math.abs(mx) < 8 && Math.abs(my) < 8) return;
            decidido = true; arrasto = Math.abs(mx) > Math.abs(my);
            if (!arrasto) { ativo = false; return; }
            parar(); ++gen; try { view.setPointerCapture(pid); } catch (er) {}
            view.classList.add('arrastando');
        }
        if (!arrasto) return;
        e.preventDefault(); moveu = true; dx = mx;
        track.style.transition = 'none';
        track.style.transform = 'translate3d(calc(' + (-i * 100 / N) + '% + ' + dx + 'px),0,0)';
    });
    function solta(e) {
        if (!ativo || (e && e.pointerId !== pid)) return;
        ativo = false; view.classList.remove('arrastando');
        if (!arrasto) return;
        track.style.transition = '';
        var lim = Math.min(80, larg * 0.15);
        if (dx < -lim) vai(i + 1); else if (dx > lim) vai(i - 1); else mostra(i);
    }
    view.addEventListener('pointerup', solta);
    view.addEventListener('pointercancel', solta);
    view.addEventListener('click', function (e) { if (moveu) { e.preventDefault(); e.stopPropagation(); moveu = false; } }, true);
    dots.forEach(function (d, k) { d.style.pointerEvents = 'auto'; d.style.cursor = 'pointer'; d.addEventListener('click', function () { vai(k); }); });

    pos(0, false); mostra(0, true);
})();
