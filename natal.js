/* =========================================================
   DECORAÇÃO DE NATAL
   Para DESLIGAR: troque ATIVO para false (vale para o site todo)
   ou apague a linha <script src="natal.js"> das páginas.
   Ela também some sozinha depois da data em ATE.
   ========================================================= */
(function () {
    var ATIVO = true;
    var ATE = '2027-01-07';          // some automaticamente a partir deste dia
    var TEXTO = 'Boas festas! Presentes de Natal com 1 ano de garantia e cartão em até 24x.';
    var CONTAGEM = true;             // contagem regressiva até 25/12 na faixa do topo
    var NEVE = true;                 // flocos leves caindo
    var FUNKO = 'img/funko-neve.webp'; // medalhão do Funko caindo junto com a neve ('' desliga só o Funko)

    if (!ATIVO || new Date() >= new Date(ATE + 'T00:00:00-03:00')) return;

    var css = ''
      + '.natal-faixa{position:relative;background:#7a0c1b;color:#fff;text-align:center;font:600 13px/1.4 Inter,system-ui,sans-serif;padding:12px 16px 10px;letter-spacing:.01em}'
      + '.natal-faixa a{color:#fff;text-decoration:underline;text-underline-offset:3px;margin-left:6px}'
      + '.natal-luzes{position:absolute;left:0;right:0;bottom:-6px;height:10px;pointer-events:none;z-index:7}'
      + '.natal-luzes:before,.natal-luzes:after{content:"";position:absolute;inset:0}'
      + '.natal-luzes:before{background:radial-gradient(circle at 10px 5px,#ffe14d 0 3px,transparent 3.5px) 0 0/80px 10px,radial-gradient(circle at 50px 5px,#39ff88 0 3px,transparent 3.5px) 0 0/80px 10px;filter:drop-shadow(0 0 3px #ffe14d) drop-shadow(0 0 8px #39ff88);animation:natal-pisca 1.6s ease-in-out infinite}'
      + '.natal-luzes:after{background:radial-gradient(circle at 30px 5px,#ffffff 0 3px,transparent 3.5px) 0 0/80px 10px,radial-gradient(circle at 70px 5px,#ff2d55 0 3px,transparent 3.5px) 0 0/80px 10px;filter:drop-shadow(0 0 3px #fff) drop-shadow(0 0 8px #ff2d55);animation:natal-pisca 1.6s ease-in-out -.8s infinite}'
      + '.pisca-sm span{display:inline-block}.pisca-sm span:nth-child(4n+2){animation:pisca-a 3.6s ease-in-out infinite}.pisca-sm span:nth-child(7n+5){animation:pisca-a 4.4s ease-in-out -1.8s infinite}'
      + '.pisca-sm span:nth-child(odd){color:#ffe600;text-shadow:0 0 4px #ffe600,0 0 10px #ffd000,0 0 18px rgba(255,200,0,.7)}'
      + '.pisca-sm span:nth-child(even){color:#18a8ff;text-shadow:0 0 4px #18a8ff,0 0 10px #0a8cff,0 0 18px rgba(10,140,255,.7)}'
      + '@keyframes pisca-a{0%,100%{opacity:1}50%{opacity:.55}}'
      + 'html[data-tema="claro"] .pisca-sm span:nth-child(odd){color:#f2b800;text-shadow:0 0 5px rgba(255,200,0,.8),0 1px 0 rgba(120,80,0,.4)}'
      + 'html[data-tema="claro"] .pisca-sm span:nth-child(even){color:#0a84e6;text-shadow:0 0 5px rgba(10,132,230,.7)}'
      + '@media(prefers-reduced-motion:reduce){.pisca-sm span{animation:none}}'
      + '@keyframes natal-pisca{0%,100%{opacity:1}50%{opacity:.25}}'
      + '.natal-treno{position:fixed;top:14vh;left:0;width:108px;height:38px;pointer-events:none;z-index:5;transform:translate3d(-140px,0,0);will-change:transform;animation:natal-treno 30s linear infinite 4s}'
      + '.natal-treno svg{display:block;width:100%;height:100%;animation:natal-bob 1.1s ease-in-out infinite alternate}'
      + '@keyframes natal-bob{from{transform:translate3d(0,-3px,0) rotate(-1.5deg)}to{transform:translate3d(0,3px,0) rotate(1.5deg)}}'
      + '@keyframes natal-treno{0%{transform:translate3d(-140px,0,0)}30%,100%{transform:translate3d(calc(100vw + 140px),0,0)}}'
      + '@media(max-width:700px){.natal-treno{width:80px;height:28px;top:11vh}}'
      + '@media(hover:hover){.card-produto,.card{transition:box-shadow .35s ease,border-color .35s ease}'
      + 'html[data-tema="escuro"] .card-produto:hover,html[data-tema="escuro"] .card:hover{box-shadow:0 0 0 1px rgba(240,195,90,.55),0 8px 30px rgba(240,195,90,.16),0 0 40px rgba(200,16,46,.18)}'
      + '.card-produto:hover,.card:hover{box-shadow:0 0 0 1px rgba(200,16,46,.35),0 8px 26px rgba(200,16,46,.14)}}'
      + '.natal-neve{position:fixed;inset:0;pointer-events:none;z-index:4;overflow:hidden}'
      + '.natal-neve i{position:absolute;top:-12px;width:6px;height:6px;border-radius:50%;background:#fff;box-shadow:0 0 6px 1px rgba(190,225,255,.75);opacity:.8;animation:natal-cai linear infinite}'
      + '.natal-neve i{box-shadow:0 0 6px 1px rgba(255,255,255,.7)}'
      + 'html[data-tema="claro"] .natal-neve i{background:#fff;box-shadow:0 0 0 1px rgba(60,40,40,.22),0 1px 4px rgba(60,40,40,.25)}'
      + '.natal-neve i.c-v{background:#18c964;box-shadow:0 0 7px 2px rgba(24,201,100,.85)}'
      + '.natal-neve i.c-r{background:#ff1f3d;box-shadow:0 0 7px 2px rgba(255,31,61,.85)}'
      + '.natal-neve i.c-a{background:#ffd21f;box-shadow:0 0 7px 2px rgba(255,210,31,.9)}'
      + 'html[data-tema="claro"] .natal-neve i.c-v{background:#12b85a;box-shadow:0 0 0 1px rgba(0,90,40,.35),0 0 6px 1px rgba(18,184,90,.8)}'
      + 'html[data-tema="claro"] .natal-neve i.c-r{background:#f01535;box-shadow:0 0 0 1px rgba(120,0,15,.35),0 0 6px 1px rgba(240,21,53,.8)}'
      + 'html[data-tema="claro"] .natal-neve i.c-a{background:#ffc400;box-shadow:0 0 0 1px rgba(140,90,0,.4),0 0 6px 1px rgba(255,196,0,.9)}'
      + 'html[data-tema] .natal-neve i.c-v,html[data-tema] .natal-neve i.c-r,html[data-tema] .natal-neve i.c-a{opacity:1}'
      + '@keyframes natal-cai{to{transform:translate3d(var(--x,20px),105vh,0)}}'
      + '.natal-neve img{position:absolute;top:-50px;border-radius:50%;box-shadow:0 0 0 1.5px #d4a437,0 3px 8px rgba(0,0,0,.3);opacity:.95;will-change:transform;animation:natal-cai-f linear infinite}'
      + '@keyframes natal-cai-f{0%{transform:translate3d(0,0,0) rotate(-12deg)}50%{transform:translate3d(var(--x,20px),55vh,0) rotate(14deg)}100%{transform:translate3d(calc(var(--x,20px) * -.5),112vh,0) rotate(-12deg)}}'
      + '@media(prefers-reduced-motion:reduce){.natal-luzes:before,.natal-luzes:after{animation:none}.natal-neve,.natal-treno{display:none}}';
    var st = document.createElement('style');
    st.id = 'natal-css';
    st.textContent = css;
    document.head.appendChild(st);

    function montar() {
        var txt = TEXTO;
        if (CONTAGEM) {
            var ano = new Date().getFullYear(), alvo = new Date(ano + '-12-25T00:00:00-03:00'), d = Math.ceil((alvo - new Date()) / 864e5);
            var curto = window.innerWidth < 700;
            if (curto) txt = d > 1 ? 'Faltam ' + d + ' dias para o Natal!' : d === 1 ? 'Falta 1 dia para o Natal!' : 'Feliz Natal!';
            else if (d > 1) txt = 'Faltam ' + d + ' dias para o Natal! ' + TEXTO;
            else if (d === 1) txt = 'Falta 1 dia para o Natal! ' + TEXTO;
            else txt = 'Feliz Natal! ' + TEXTO;
        }
        var faixa = document.createElement('div');
        faixa.className = 'natal-faixa';
        faixa.setAttribute('role', 'note');
        faixa.innerHTML = txt.replace(/[<>&]/g, '') + '<a href="catalogo.html">Ver presentes</a>' +
            '<span class="natal-luzes" aria-hidden="true"></span>';
        document.body.insertBefore(faixa, document.body.firstChild);

        if (NEVE) {
            var tr = document.createElement('div');
            tr.className = 'natal-treno';
            tr.setAttribute('aria-hidden', 'true');
            function rena(cx, nariz) {
                var c = function (n) { return cx + n; };
                return '<g><circle cx="' + c(-12) + '" cy="34" r="2.2" fill="#f1e3cf"/>'
                  + '<path d="M' + c(6) + ' 40 l7 6 M' + c(3) + ' 40 l3 8 M' + c(-6) + ' 40 l-7 6 M' + c(-3) + ' 40 l-2 8" stroke="#5e3b1a" stroke-width="2" stroke-linecap="round" fill="none"/>'
                  + '<ellipse cx="' + cx + '" cy="36" rx="11" ry="5.5" fill="#8a5a2b"/><ellipse cx="' + c(1) + '" cy="38.5" rx="8" ry="2.4" fill="#a87a4a"/>'
                  + '<path d="M' + c(7) + ' 33 l5 -9 l4 3 l-4 9 z" fill="#8a5a2b"/><ellipse cx="' + c(16) + '" cy="25" rx="5" ry="3" transform="rotate(25 ' + c(16) + ' 25)" fill="#8a5a2b"/>'
                  + (nariz ? '<circle cx="' + c(20.5) + '" cy="27.2" r="3.4" fill="rgba(255,50,50,.35)"/><circle cx="' + c(20.5) + '" cy="27.2" r="1.9" fill="#ff2d2d"/>' : '<circle cx="' + c(20.5) + '" cy="27.2" r="1.7" fill="#2b1a10"/>')
                  + '<circle cx="' + c(16) + '" cy="24.2" r=".7" fill="#1b1008"/><path d="M' + c(13) + ' 22 l-2 -3 l3 1z" fill="#6b4420"/>'
                  + '<path d="M' + c(14) + ' 22 l-1 -7 m0 3 l-3 -3 m3 5 l3 -3 M' + c(17) + ' 22 l1 -7 m0 3 l3 -3" stroke="#d9b27a" stroke-width="1" stroke-linecap="round" fill="none"/>'
                  + '<path d="M' + c(4) + ' 31 q2 5 0 10" stroke="#e8c25a" stroke-width="1.2" fill="none"/><circle cx="' + c(4) + '" cy="41" r="1.3" fill="#f0c35a"/></g>';
            }
            tr.innerHTML = '<svg viewBox="0 0 216 76" width="216" height="76" focusable="false">'
              + '<defs><linearGradient id="nt-r" x1="0" x2="1"><stop offset="0" stop-color="#ffe14d" stop-opacity="0"/><stop offset=".6" stop-color="#ffd27a" stop-opacity=".75"/><stop offset="1" stop-color="#ff5b5b" stop-opacity=".9"/></linearGradient></defs>'
              + '<path d="M2 54 Q30 57 58 46 L58 54 Q30 61 2 54 Z" fill="url(#nt-r)"/>'
              + '<path d="M14 50 l1 -3 l1 3 l3 1 l-3 1 l-1 3 l-1 -3 l-3 -1z M34 58 l.8 -2.4 l.8 2.4 l2.4 .8 l-2.4 .8 l-.8 2.4 l-.8 -2.4 l-2.4 -.8z M46 49 l.7 -2 l.7 2 l2 .7 l-2 .7 l-.7 2 l-.7 -2 l-2 -.7z" fill="#ffe9a8"/>'
              + '<path d="M134 33 L141 34 M163 34 L179 33" stroke="#e8c25a" stroke-width=".9" fill="none"/>'
              + rena(190, true) + rena(152, false)
              + '<path d="M66 34 q-4 -14 8 -16 q12 2 8 16 z" fill="#a0522d"/><path d="M70 20 q4 -3 8 0" stroke="#f0c35a" stroke-width="1.5" fill="none"/>'
              + '<rect x="84" y="24" width="10" height="10" rx="1" fill="#1f9d55"/><path d="M89 24 v10 M84 29 h10" stroke="#f0c35a" stroke-width="1.3"/>'
              + '<rect x="95" y="27" width="8" height="7" rx="1" fill="#f0c35a"/><path d="M99 27 v7" stroke="#c8102e" stroke-width="1.2"/>'
              + '<path d="M64 34 L112 34 Q124 34 128 26 Q133 36 127 46 Q122 52 112 52 L72 52 Q62 52 62 42 Z" fill="#c8102e"/>'
              + '<path d="M66 46 H121" stroke="#f0c35a" stroke-width="1.8" fill="none"/><path d="M64 34 q-8 0 -8 -8" stroke="#c8102e" stroke-width="3" stroke-linecap="round" fill="none"/>'
              + '<path d="M58 58 H122 Q135 58 135 49 M74 52 v6 M108 52 v6" stroke="#d4a437" stroke-width="2.4" stroke-linecap="round" fill="none"/>'
              + '<path d="M98 34 q0 -12 8 -12 q8 0 8 12 z" fill="#d8142f"/><path d="M98 33.5 h16" stroke="#fff" stroke-width="2.4"/><path d="M99 29.5 h14" stroke="#1b1b1b" stroke-width="2"/><rect x="105" y="28.3" width="3" height="2.4" rx=".4" fill="#f0c35a"/><circle cx="107" cy="18" r="5" fill="#f3c9a5"/>'
              + '<path d="M102 19 q5 10 10 0 z" fill="#fff"/><circle cx="109" cy="17" r=".8" fill="#2b1a10"/><circle cx="110" cy="19.4" r="1" fill="#e9a08a"/>'
              + '<path d="M101 16.5 q6 -13 14 -4 q-2 4 -8 4 z" fill="#c8102e"/><ellipse cx="107" cy="16.4" rx="6.6" ry="2" fill="#fff"/><circle cx="116" cy="12" r="2.4" fill="#fff"/>'
              + '<path d="M112 28 L133 33" stroke="#d8142f" stroke-width="3.2" stroke-linecap="round"/><circle cx="134" cy="33" r="2" fill="#fff"/>'
              + '</svg>';
            document.body.appendChild(tr);
        }
        var tt = document.querySelector('.brand-logo-title');
        if (tt && tt.textContent.trim() === 'Steve Mobile') {   // título com luzes de sacada
            var txt = tt.textContent.trim();
            tt.setAttribute('aria-label', txt); tt.textContent = ''; tt.className += ' pisca-sm';
            for (var q = 0; q < txt.length; q++) {
                var l = document.createElement('span'); l.setAttribute('aria-hidden', 'true');
                l.textContent = txt[q] === ' ' ? '\u00a0' : txt[q]; tt.appendChild(l);
            }
        }
        if (!NEVE) return;
        var neve = document.createElement('div');
        neve.className = 'natal-neve';
        neve.setAttribute('aria-hidden', 'true');
        var qtd = window.innerWidth < 700 ? 18 : 32;
        for (var i = 0; i < qtd; i++) {
            var f = document.createElement('i');
            var s = 3 + Math.random() * 4;
            f.style.left = (Math.random() * 100) + '%';
            f.style.width = f.style.height = s + 'px';
            f.style.opacity = (0.45 + Math.random() * 0.45).toFixed(2);
            f.style.animationDuration = (9 + Math.random() * 10).toFixed(1) + 's';
            f.style.animationDelay = (-Math.random() * 18).toFixed(1) + 's';
            f.style.setProperty('--x', (Math.random() * 60 - 30).toFixed(0) + 'px');
            neve.appendChild(f);
            if (Math.random() < 0.3) {   // 30% de chance de um floco colorido pequeno extra
                var g = document.createElement('i');
                var t = 2.5 + Math.random() * 2;
                g.className = ['c-v', 'c-r', 'c-a'][Math.floor(Math.random() * 3)];
                g.style.left = (Math.random() * 100) + '%';
                g.style.width = g.style.height = t + 'px';
                g.style.animationDuration = (9 + Math.random() * 10).toFixed(1) + 's';
                g.style.animationDelay = (-Math.random() * 18).toFixed(1) + 's';
                g.style.setProperty('--x', (Math.random() * 60 - 30).toFixed(0) + 'px');
                neve.appendChild(g);
            }
        }
        if (FUNKO) {
            var nf = window.innerWidth < 700 ? 3 : 5;
            for (var j = 0; j < nf; j++) {
                var im = document.createElement('img');
                var sz = 18 + Math.random() * 10;
                im.src = FUNKO; im.alt = ''; im.width = im.height = Math.round(sz);
                im.decoding = 'async';
                im.style.left = (6 + (j + Math.random() * 0.8) * (88 / nf)) + '%';
                im.style.animationDuration = (22 + Math.random() * 14).toFixed(1) + 's';
                im.style.animationDelay = (-Math.random() * 30).toFixed(1) + 's';
                im.style.setProperty('--x', (Math.random() * 90 - 45).toFixed(0) + 'px');
                neve.appendChild(im);
            }
        }
        document.body.appendChild(neve);
    }
    if (document.body) montar(); else document.addEventListener('DOMContentLoaded', montar);
})();
