document.addEventListener('DOMContentLoaded', () => {
    const iniciarMissaoBtn = document.getElementById('iniciarMissao');
    const irParaQuizBtn = document.getElementById('irParaQuiz');
    const proximaPerguntaBtn = document.getElementById('proximaPergunta');
    const finalizarQuizBtn = document.getElementById('finalizarQuiz');
    
    const heroSection = document.querySelector('.hero');
    const conteudoMain = document.getElementById('conteudo');
    const teoriaSection = document.getElementById('teoria');
    const quizSection = document.getElementById('quiz');
    const feedbackDiv = document.getElementById('feedback');
    const mensagemFeedback = document.getElementById('mensagemFeedback');

    let perguntaAtual = 1;

    // Lógica para iniciar a missão
    iniciarMissaoBtn.addEventListener('click', () => {
        heroSection.style.display = 'none';
        conteudoMain.style.display = 'flex';
        teoriaSection.style.display = 'block';
    });

    // Lógica para ir para o quiz
    irParaQuizBtn.addEventListener('click', () => {
        teoriaSection.style.display = 'none';
        quizSection.style.display = 'block';
        carregarPergunta(perguntaAtual);
    });

    // Lógica para carregar a próxima pergunta
    proximaPerguntaBtn.addEventListener('click', () => {
        perguntaAtual++;
        carregarPergunta(perguntaAtual);
    });

    // Lógica para finalizar o quiz (pode ser uma mensagem de parabéns)
    finalizarQuizBtn.addEventListener('click', () => {
        alert('Parabéns, missão completa! Você desvendou o cérebro da máquina!');
        // Opcional: recarregar a página ou voltar para o início
        window.location.reload();
    });

    // Função para carregar uma pergunta específica
    function carregarPergunta(numero) {
        // Esconde todas as perguntas
        document.querySelectorAll('.pergunta-container').forEach(pergunta => {
            pergunta.style.display = 'none';
        });
        
        // Mostra a pergunta atual
        const perguntaAtualElemento = document.getElementById(`pergunta${numero}`);
        if (perguntaAtualElemento) {
            perguntaAtualElemento.style.display = 'block';
            resetFeedback();
        } else {
            // Se não houver mais perguntas, mostra a mensagem de finalização
            feedbackDiv.style.display = 'block';
            feedbackDiv.classList.add('feedback-certo');
            mensagemFeedback.textContent = 'Missão concluída! Você é um expert em funções e IA.';
            finalizarQuizBtn.style.display = 'block';
            proximaPerguntaBtn.style.display = 'none';
        }
    }

    // Função para checar a resposta do usuário
    function checarResposta(event) {
        const respostaClicada = event.target;
        const eCorreta = respostaClicada.dataset.resposta === 'certo';

        // Desabilita os botões para evitar cliques múltiplos
        document.getElementById(`pergunta${perguntaAtual}`).querySelectorAll('button').forEach(btn => {
            btn.disabled = true;
        });

        // Mostra o feedback
        feedbackDiv.style.display = 'block';
        if (eCorreta) {
            mensagemFeedback.textContent = 'Correto! Resposta aceita pelo sistema IA.';
            feedbackDiv.classList.add('feedback-certo');
            feedbackDiv.classList.remove('feedback-errado');
            proximaPerguntaBtn.style.display = 'block';
        } else {
            mensagemFeedback.textContent = 'Resposta incorreta. Tente novamente.';
            feedbackDiv.classList.add('feedback-errado');
            feedbackDiv.classList.remove('feedback-certo');
            proximaPerguntaBtn.style.display = 'none';
            // Permite tentar de novo após um pequeno delay
            setTimeout(() => {
                document.getElementById(`pergunta${perguntaAtual}`).querySelectorAll('button').forEach(btn => {
                    btn.disabled = false;
                });
                resetFeedback();
            }, 1500);
        }
    }

    // Função para resetar a div de feedback
    function resetFeedback() {
        feedbackDiv.style.display = 'none';
        feedbackDiv.classList.remove('feedback-certo', 'feedback-errado');
        proximaPerguntaBtn.style.display = 'none';
        finalizarQuizBtn.style.display = 'none';
    }

    // Adiciona event listeners para os botões de resposta
    document.querySelectorAll('.opcoes button').forEach(button => {
        button.addEventListener('click', checarResposta);
    });
});