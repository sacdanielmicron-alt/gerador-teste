function removeAcentos(str) {
  return str.normalize("NFD").replace(/[̀-ͯ]/g, "");
}

document.getElementById('formData').addEventListener('submit', function(e) {
  e.preventDefault();

  const cliente = removeAcentos(document.getElementById('cliente').value);
  const equipamento = removeAcentos(document.getElementById('equipamento').value);
  const problema = removeAcentos(document.getElementById('problema').value);
  const acao = removeAcentos(document.getElementById('acao').value);
  const resultado = removeAcentos(document.getElementById('resultado').value);

  const posicionamento = `
Protocolo: [GERAR AUTOMATICO OU PREENCHER]
Cliente: ${cliente}
Equipamento: ${equipamento}
Problema Identificado: ${problema}
Acao Realizada: ${acao}
Resultado: ${resultado}
  
Posicionamento Final: Foi verificado o equipamento ${equipamento} do cliente ${cliente}, onde ${problema}. Foi realizado ${acao}, resultando em ${resultado}. Cliente validou a operacao.
`;

  document.getElementById('output').value = posicionamento;
});