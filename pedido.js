/* "Não achou o produto?" — o cliente digita o que quer e abre o WhatsApp
   com a mensagem pronta. Funciona em qualquer <form class="pedido-form">. */
(function () {
    var NUMERO = '5548984023936';
    document.querySelectorAll('form.pedido-form').forEach(function (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var oque = (form.querySelector('[name="produto"]').value || '').trim();
            var nomeEl = form.querySelector('[name="nome"]');
            var nome = nomeEl ? nomeEl.value.trim() : '';
            if (!oque) { form.querySelector('[name="produto"]').focus(); return; }
            var texto = 'Olá! Não vi no site o produto que quero: ' + oque + '.';
            if (nome) texto += ' Meu nome é ' + nome + '.';
            texto += ' Vocês conseguem trazer pra mim?';
            var url = 'https://wa.me/' + NUMERO + '?text=' + encodeURIComponent(texto);
            var w = window.open(url, '_blank');
            if (w) { try { w.opener = null; } catch (err) {} } else { window.location.href = url; }
        });
    });
})();
