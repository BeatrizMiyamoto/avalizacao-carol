const btnBuscar = document.getElementById("btnBuscar");
const input = document.getElementById("searchInput");
const resultados = document.getElementById("resultados");
 
btnBuscar.addEventListener("click", buscarSeries);
 
async function buscarSeries() {
 
    const termo = input.value.trim();
 
    if (termo === "") {
        resultados.innerHTML =
            `<p class="erro">Digite o nome de um Filme.</p>`;
        return;
    }
 
    try {
 
 
        const response = await fetch(
            `https://api.tvmaze.com/search/shows?q=${termo}`
        );
 
        if (!response.ok) {
            throw new Error("Erro na conexão.");
        }
 
        const dados = await response.json();
 
        if (dados.length === 0) {
            resultados.innerHTML =
                `<p class="erro">Série não encontrada.</p>`;
            return;
        }
 
        let cards = "";
 
        dados.forEach(item => {
 
            const serie = item.show;
 
            cards += `
                <div class="card">
 
                    <img
                        src="${
                            serie.image
                            ? serie.image.medium
                            : 'https://via.placeholder.com/210x295'
                        }"
                        alt="${serie.name}"
                    >
 
                    <div class="info">
                        <h2>${serie.name}</h2>
 
                        <p>
                            <strong>Ano:</strong>
                            ${
                                serie.premiered
                                ? serie.premiered.split("-")[0]
                                : "Não informado"
                            }
                        </p>
 
                        <p>
                            <strong>Gênero:</strong>
                            ${serie.genres.join(", ")}
                        </p>
 
                        <p>
                            <strong>Sinopse:</strong>
                            ${
                                serie.summary
                                ? serie.summary.replace(/<[^>]*>/g, "")
                                : "Sem descrição"
                            }
                        </p>
                    </div>
 
                </div>
            `;
        });
 
        resultados.innerHTML = cards;
 
    } catch (error) {
 
        resultados.innerHTML =
            `<p class="erro">Erro de conexão.</p>`;
 
        console.error(error);
    }
}