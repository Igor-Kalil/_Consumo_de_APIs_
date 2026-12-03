const formGuerreiro = document.getElementById('form-guerreiro');
const areaResultado = document.getElementById('resultado');

const escaparHtml = (valor) => String(valor ?? '').replace(/[&<>"']/g, (caracter) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}[caracter]));

formGuerreiro.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const termo = document.getElementById('busca-guerreiro').value.trim();
  const url = 'https://dragonball-api.com/api/characters';

  areaResultado.innerHTML = '<p>Consultando base de dados...</p>';

  try {
    const resposta = await axios.get(url, { params: { name: termo } });
    const guerreiros = resposta.data;

    if (!Array.isArray(guerreiros) || guerreiros.length === 0) {
      areaResultado.innerHTML = `<div class="erro">Guerreiro "${escaparHtml(termo)}" não encontrado.</div>`;
      return;
    }

    areaResultado.innerHTML = guerreiros.map((guerreiro) => {
      const nome = escaparHtml(guerreiro.name || 'Nome desconhecido');
      const imagem = guerreiro.image
        ? `<img src="${escaparHtml(guerreiro.image)}" alt="${nome}">`
        : '';

      return `
        <div class="card">
          ${imagem}
          <h2>#${escaparHtml(guerreiro.id)} - ${nome}</h2>
          <p><strong>Raça:</strong> ${escaparHtml(guerreiro.race || 'Não informada')}</p>
          <p><strong>Gênero:</strong> ${escaparHtml(guerreiro.gender || 'Não informado')}</p>
          <p><strong>Ki:</strong> ${escaparHtml(guerreiro.ki || 'Não informado')}</p>
          <p><strong>Afiliação:</strong> ${escaparHtml(guerreiro.affiliation || 'Não informada')}</p>
          <p>${escaparHtml(guerreiro.description || '')}</p>
        </div>
      `;
    }).join('');
  } catch {
    areaResultado.innerHTML = `<div class="erro">Falha ao consultar a API de Dragon Ball. Verifique sua conexão e tente novamente.</div>`;
  }
});
