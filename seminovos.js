/* =========================================================
   LISTA DE iPHONES SEMINOVOS
   Para adicionar um aparelho, copie um bloco { ... } e mude os dados.
   Para tirar um que vendeu, apague o bloco (ou mude disponivel para false).

   Campos:
     modelo        "iPhone 15 Pro"            (obrigatório)
     armazenamento "256 GB"
     cor           "Titânio natural"
     bateria       89                          (saúde da bateria em %)
     estado        "Excelente" | "Muito bom" | "Bom"
     obs           "Com caixa e cabo"          (opcional)
     foto          "img/seminovos/15pro-1.webp" (opcional; sem foto usa a foto oficial do modelo)
     disponivel    true | false
   Sem preço: o cliente consulta no WhatsApp.
   ========================================================= */
window.SEMINOVOS = [
    // { modelo: "iPhone 15 Pro", armazenamento: "256 GB", cor: "Titânio natural", bateria: 89, estado: "Excelente", obs: "Com caixa", disponivel: true },
];

/* Só aparecem na prévia, abrindo seminovos.html?demo=1 (nunca no site normal). */
window.SEMINOVOS_EXEMPLO = [
    { modelo: "iPhone 16 Pro", armazenamento: "256 GB", cor: "Titânio deserto", bateria: 96, estado: "Excelente", obs: "Com caixa e cabo" },
    { modelo: "iPhone 15 Pro", armazenamento: "128 GB", cor: "Titânio natural", bateria: 89, estado: "Muito bom" },
    { modelo: "iPhone 14", armazenamento: "128 GB", cor: "Meia-noite", bateria: 86, estado: "Muito bom" },
    { modelo: "iPhone 13", armazenamento: "128 GB", cor: "Branco", bateria: 84, estado: "Bom", obs: "Pequeno risco na lateral" },
    { modelo: "iPhone 12 Pro Max", armazenamento: "256 GB", cor: "Grafite", bateria: 81, estado: "Bom" },
];
