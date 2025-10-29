const stackItems = ["Código Limpo", "Resolução de Problemas", "Trabalho em Equipe", "Pensamento Crítico", "Adaptabilidade", "Aprendizado Contínuo", "Atenção aos Detalhes", "Gestão de Tempo"];

const typeItInstance = new TypeIt("#stack", {
    speed: 100,
    loop: true
});

stackItems.forEach(item => {
    typeItInstance.type(item).pause(1000).delete();
});

typeItInstance.go();
  