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
      + '.pisca-sm span{display:inline-block;animation:pisca-a 1.1s ease-in-out infinite}'
      + '.pisca-sm span:nth-child(odd){color:#ffe600;text-shadow:0 0 4px #ffe600,0 0 10px #ffd000,0 0 18px rgba(255,200,0,.7)}'
      + '.pisca-sm span:nth-child(even){color:#18a8ff;text-shadow:0 0 4px #18a8ff,0 0 10px #0a8cff,0 0 18px rgba(10,140,255,.7);animation-delay:-.55s}'
      + '.pisca-sm span:nth-child(3n){animation-duration:1.4s}'
      + '@keyframes pisca-a{0%,100%{opacity:1;filter:brightness(1.15)}50%{opacity:.32;filter:brightness(.8)}}'
      + 'html[data-tema="claro"] .pisca-sm span:nth-child(odd){color:#f2b800;text-shadow:0 0 5px rgba(255,200,0,.8),0 1px 0 rgba(120,80,0,.4)}'
      + 'html[data-tema="claro"] .pisca-sm span:nth-child(even){color:#0a84e6;text-shadow:0 0 5px rgba(10,132,230,.7)}'
      + '@media(prefers-reduced-motion:reduce){.pisca-sm span{animation:none}}'
      + '@keyframes natal-pisca{0%,100%{opacity:1}50%{opacity:.25}}'
      + '.natal-treno{position:fixed;top:14vh;left:0;width:132px;height:54px;pointer-events:none;z-index:5;opacity:.9;will-change:transform;transform:translate3d(-200px,0,0);animation:natal-treno 52s linear infinite 6s}'
      + '.natal-treno:before{content:"";position:absolute;right:96%;top:28px;width:300px;height:5px;border-radius:5px;background:linear-gradient(90deg,transparent,#39ff88 25%,#ffe14d 55%,#ff2d55);box-shadow:0 0 8px 2px rgba(255,225,77,.7),0 0 22px 6px rgba(255,45,85,.55);opacity:.95;animation:natal-feixe 1.2s ease-in-out infinite alternate}'
      + '.natal-treno:after{content:"";position:absolute;right:96%;top:18px;width:240px;height:26px;border-radius:50%;background:radial-gradient(ellipse at 100% 50%,rgba(255,225,77,.35),transparent 70%);filter:blur(4px)}'
      + '.natal-treno svg{filter:drop-shadow(0 0 6px rgba(255,225,77,.9)) drop-shadow(0 0 14px rgba(255,45,85,.6))}'
      + '@keyframes natal-feixe{from{opacity:.65;transform:scaleX(.82)}to{opacity:1;transform:scaleX(1)}}'
      + '@media(max-width:700px){.natal-treno:before{width:170px;top:22px}.natal-treno:after{width:140px;top:14px}.natal-treno{width:92px;height:38px;top:11vh}.natal-treno svg{width:92px;height:38px}}'
      + '@keyframes natal-treno{0%{transform:translate3d(-200px,16px,0)}6%{transform:translate3d(30vw,-14px,0)}12%{transform:translate3d(60vw,10px,0)}18%,100%{transform:translate3d(calc(100vw + 200px),-6px,0)}}'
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
            tr.innerHTML = '<svg viewBox="0 0 132 54" width="132" height="54"><g fill="none" stroke="#8a5a2b" stroke-width="2"><path d="M4 22 L28 22 M28 22 L44 22"/></g>'
              + '<ellipse cx="14" cy="17" rx="9" ry="5.5" fill="#8a5a2b"/><circle cx="24" cy="12" r="3.5" fill="#8a5a2b"/><path d="M26 9 l3 -5 M23 9 l-1 -5" stroke="#6b4420" stroke-width="1.5"/><circle cx="27" cy="12" r="1.2" fill="#e0262f"/>'
              + '<path d="M18 22 l0 8 M10 22 l0 8" stroke="#6b4420" stroke-width="2"/>'
              + '<path d="M52 20 h60 q8 0 8 8 v6 h-70 z" fill="#c8102e"/><path d="M50 40 h74 q6 0 6 -6" fill="none" stroke="#f0c35a" stroke-width="3" stroke-linecap="round"/>'
              + '<circle cx="98" cy="14" r="7" fill="#f3d3b5"/><path d="M91 12 q7 -12 14 0 z" fill="#c8102e"/><circle cx="106" cy="8" r="2.5" fill="#fff"/><circle cx="98" cy="19" r="5" fill="#fff"/>'
              + '<rect x="88" y="18" width="20" height="12" rx="5" fill="#c8102e"/></svg>';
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
