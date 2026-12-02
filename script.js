
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

let perguntaAtual = 0;
let pontos = {
    cauteloso: 0,
    inovador: 0,
    equilibrado: 0
};

const perguntas = [
    {
        enunciado: "Você acabou de descobrir uma inteligência artificial capaz de conversar, criar imagens e produzir áudios realistas. Qual é sua reação?",
        alternativas: [
            {
                texto: "Fico preocupado com os riscos dessa tecnologia.",
                perfil: "cauteloso"
            },
            {
                texto: "Fico animado com todas as possibilidades!",
                perfil: "inovador"
            },
            {
                texto: "Acho interessante, mas precisamos entender seus limites.",
                perfil: "equilibrado"
            }
        ]
    },
    {
        enunciado: "Sua professora pede um trabalho sobre tecnologia. Como você utiliza a inteligência artificial?",
        alternativas: [
            {
                texto: "Evito utilizar IA e prefiro fazer minhas próprias pesquisas.",
                perfil: "cauteloso"
            },
            {
                texto: "Utilizo IA para pesquisar, aprender e organizar minhas ideias.",
                perfil: "inovador"
            },
            {
                texto: "Utilizo IA como apoio, mas verifico as informações e escrevo com minhas palavras.",
                perfil: "equilibrado"
            }
        ]
    },
    {
        enunciado: "A inteligência artificial está transformando o mercado de trabalho. O que você pensa sobre isso?",
        alternativas: [
            {
                texto: "Tenho medo de que muitas pessoas percam seus empregos.",
                perfil: "cauteloso"
            },
            {
                texto: "Acredito que novas profissões e oportunidades vão surgir.",
                perfil: "inovador"
            },
            {
                texto: "Acredito que haverá oportunidades, mas também desafios para os trabalhadores.",
                perfil: "equilibrado"
            }
        ]
    },
    {
        enunciado: "Você precisa criar uma imagem para um trabalho escolar. Qual ferramenta escolhe?",
        alternativas: [
            {
                texto: "Uma ferramenta tradicional de desenho, como o Paint.",
                perfil: "cauteloso"
            },
            {
                texto: "Um gerador de imagens por inteligência artificial.",
                perfil: "inovador"
            },
            {
                texto: "Experimento as duas ferramentas e comparo os resultados.",
                perfil: "equilibrado"
            }
        ]
    },
    {
        enunciado: "Seu colega entrega um trabalho feito inteiramente por IA, sem revisar o conteúdo. O que você faz?",
        alternativas: [
            {
                texto: "Prefiro não utilizar esse tipo de ferramenta.",
                perfil: "cauteloso"
            },
            {
                texto: "Acho válido utilizar a IA para economizar tempo.",
                perfil: "inovador"
            },
            {
                texto: "Sugiro revisar o texto, verificar os fatos e acrescentar ideias próprias.",
                perfil: "equilibrado"
            }
        ]
    }
];

function mostrarPergunta() {
    if (perguntaAtual >= perguntas.length) {
        mostrarResultado();
        return;
    }

    const pergunta = perguntas[perguntaAtual];

    caixaResultado.style.display = "none";
    caixaPerguntas.style.display = "block";
    caixaAlternativas.style.display = "flex";

    caixaPerguntas.textContent = pergunta.enunciado;
    caixaAlternativas.innerHTML = "";

    atualizarProgresso();

    pergunta.alternativas.forEach((alternativa) => {
        const botao = document.createElement("button");

        botao.textContent = alternativa.texto;
        botao.classList.add("alternativa");

        botao.addEventListener("click", () => {
            selecionarResposta(alternativa, botao);
        });

        caixaAlternativas.appendChild(botao);
    });
}

function selecionarResposta(alternativa, botao) {
    const botoes = caixaAlternativas.querySelectorAll("button");

    botoes.forEach((b) => b.disabled = true);

    botao.classList.add("selecionada");

    pontos[alternativa.perfil]++;

    setTimeout(() => {
        perguntaAtual++;
        mostrarPergunta();
    }, 350);
}

function atualizarProgresso() {
    const progresso = document.querySelector(".progresso");

    if (progresso) {
        progresso.textContent =
            `Pergunta ${perguntaAtual + 1} de ${perguntas.length}`;
    }

    const barra = document.querySelector(".barra-progresso");

    if (barra) {
        barra.style.width =
            `${(perguntaAtual / perguntas.length) * 100}%`;
    }
}

function mostrarResultado() {
    caixaPerguntas.style.display = "none";
    caixaAlternativas.style.display = "none";
    caixaResultado.style.display = "block";

    const maiorPontuacao = Math.max(
        pontos.cauteloso,
        pontos.inovador,
        pontos.equilibrado
    );

    const vencedores = Object.keys(pontos).filter(
        perfil => pontos[perfil] === maiorPontuacao
    );

    let titulo;
    let descricao;

    if (vencedores.length > 1) {
        titulo = "Seu perfil é diversificado!";
        descricao = "Suas escolhas mostram diferentes perspectivas sobre a inteligência artificial. Você reconhece que essa tecnologia apresenta oportunidades e desafios.";
    } else {
        switch (vencedores[0]) {
            case "cauteloso":
                titulo = "Você é um observador cauteloso!";
                descricao = "Você valoriza a segurança, a privacidade e os possíveis impactos sociais da inteligência artificial. Para você, é importante analisar os riscos antes de adotar novas tecnologias.";
                break;

            case "inovador":
                titulo = "Você é um explorador tecnológico!";
                descricao = "Você gosta de experimentar novidades e acredita no potencial da inteligência artificial para transformar a sociedade, facilitar tarefas e criar oportunidades.";
                break;

            case "equilibrado":
                titulo = "Você é um pensador equilibrado!";
                descricao = "Você reconhece os benefícios da inteligência artificial, mas também entende a importância do pensamento crítico, da responsabilidade e da participação humana.";
                break;
        }
    }

    textoResultado.innerHTML = `
        <h2>${titulo}</h2>
        <p>${descricao}</p>
        <h3>Seu desempenho:</h3>
        <p>🔎 Cauteloso: ${pontos.cauteloso}</p>
        <p>🚀 Inovador: ${pontos.inovador}</p>
        <p>⚖️ Equilibrado: ${pontos.equilibrado}</p>
        <p><strong>O futuro da IA também depende das escolhas que fazemos hoje!</strong></p>
        <button id="reiniciar">Refazer quiz</button>
    `;

    document.querySelector("#reiniciar").addEventListener(
        "click",
        reiniciarQuiz
    );
}

function reiniciarQuiz() {
    perguntaAtual = 0;

    pontos = {
        cauteloso: 0,
        inovador: 0,
        equilibrado: 0
    };

    mostrarPergunta();
}

mostrarPergunta();
