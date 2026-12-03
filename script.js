const formCep = document.getElementById('form-cep');
const spanErro = document.getElementById('mensagem-erro');

formCep.addEventListener('submit', async (evento) => {
  evento.preventDefault(); // Evita o recarregamento padrão do formulário
  spanErro.textContent = '';

  // Remove caracteres não numéricos caso o usuário digite hífen
  const cep = document.getElementById('cep').value.replace(/\D/g, '');

  if (cep.length !== 8) {
    spanErro.textContent = 'Informe um CEP válido contendo 8 dígitos.';
    return;
  }

  try {
    const url = `https://viacep.com.br/ws/${cep}/json/`;
    // 1º await: aguarda os cabeçalhos da resposta HTTP
    const resposta = await fetch(url);
    // 2º await: converte o corpo da resposta de texto JSON para objeto JS
    const dados = await resposta.json();

    if (dados.erro) {
      spanErro.textContent = 'CEP não localizado na base nacional.';
      limparFormulario();
      return;
    }

    document.getElementById('logradouro').value = dados.logradouro;
    document.getElementById('bairro').value = dados.bairro;
    document.getElementById('localidade').value = dados.localidade;
    document.getElementById('uf').value = dados.uf;
  } catch (erro) {
    console.error('Falha na requisição:', erro);
    spanErro.textContent = 'Erro de conexão ao consultar o serviço ViaCEP.';
  }
});

function limparFormulario() {
  document.getElementById('logradouro').value = '';
  document.getElementById('bairro').value = '';
  document.getElementById('localidade').value = '';
  document.getElementById('uf').value = '';
}
