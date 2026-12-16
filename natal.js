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
    var NEVE = true;                 // flocos leves caindo
    var FUNKO = 'img/funko-neve.webp'; // medalhão do Funko caindo junto com a neve ('' desliga só o Funko)

    if (!ATIVO || new Date() >= new Date(ATE + 'T00:00:00-03:00')) return;

    var css = ''
      + '.natal-faixa{position:relative;background:#7a0c1b;color:#fff;text-align:center;font:600 13px/1.4 Inter,system-ui,sans-serif;padding:12px 16px 10px;letter-spacing:.01em}'
      + '.natal-faixa a{color:#fff;text-decoration:underline;text-underline-offset:3px;margin-left:6px}'
      + '.natal-luzes{position:absolute;left:0;right:0;bottom:-6px;height:10px;pointer-events:none;z-index:7;'
      + 'background:radial-gradient(circle at 10px 5px,#ffd76a 0 3px,transparent 3.5px) 0 0/80px 10px,'
      + 'radial-gradient(circle at 30px 5px,#ffffff 0 3px,transparent 3.5px) 0 0/80px 10px,'
      + 'radial-gradient(circle at 50px 5px,#2e8b57 0 3px,transparent 3.5px) 0 0/80px 10px,'
      + 'radial-gradient(circle at 70px 5px,#ff5a5f 0 3px,transparent 3.5px) 0 0/80px 10px;animation:natal-pisca 2.4s steps(2) infinite}'
      + '@keyframes natal-pisca{50%{opacity:.55}}'
      + '.natal-neve{position:fixed;inset:0;pointer-events:none;z-index:4;overflow:hidden}'
      + '.natal-neve i{position:absolute;top:-12px;width:6px;height:6px;border-radius:50%;background:#fff;box-shadow:0 0 2px rgba(0,0,0,.18);opacity:.8;animation:natal-cai linear infinite}'
      + '@keyframes natal-cai{to{transform:translate3d(var(--x,20px),105vh,0)}}'
      + '.natal-neve img{position:absolute;top:-80px;border-radius:50%;box-shadow:0 0 0 2px #d4a437,0 6px 14px rgba(0,0,0,.35);opacity:.95;will-change:transform;animation:natal-cai-f linear infinite}'
      + '@keyframes natal-cai-f{0%{transform:translate3d(0,0,0) rotate(-12deg)}50%{transform:translate3d(var(--x,20px),55vh,0) rotate(14deg)}100%{transform:translate3d(calc(var(--x,20px) * -.5),112vh,0) rotate(-12deg)}}'
      + '@media(prefers-reduced-motion:reduce){.natal-luzes{animation:none}.natal-neve{display:none}}';
    var st = document.createElement('style');
    st.id = 'natal-css';
    st.textContent = css;
    document.head.appendChild(st);

    function montar() {
        var faixa = document.createElement('div');
        faixa.className = 'natal-faixa';
        faixa.setAttribute('role', 'note');
        faixa.innerHTML = TEXTO.replace(/[<>&]/g, '') + '<a href="catalogo.html">Ver presentes</a>' +
            '<span class="natal-luzes" aria-hidden="true"></span>';
        document.body.insertBefore(faixa, document.body.firstChild);

        if (!NEVE) return;
        var neve = document.createElement('div');
        neve.className = 'natal-neve';
        neve.setAttribute('aria-hidden', 'true');
        var qtd = window.innerWidth < 700 ? 12 : 22;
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
        }
        if (FUNKO) {
            var nf = window.innerWidth < 700 ? 3 : 6;
            for (var j = 0; j < nf; j++) {
                var im = document.createElement('img');
                var sz = 38 + Math.random() * 22;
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
