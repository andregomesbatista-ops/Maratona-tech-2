/* =====================================================
   MENU MOBILE
===================================================== */

const menu = document.getElementById("menu");
const menuButton = document.getElementById("menuButton");

menuButton.addEventListener("click", () => {

    const isOpen = menu.classList.toggle("show");

    menuButton.setAttribute(
        "aria-expanded",
        isOpen
    );

    menuButton.textContent = isOpen
        ? "✕"
        : "☰";
});

document.querySelectorAll(".menu a").forEach(link => {

    link.addEventListener("click", () => {

        menu.classList.remove("show");

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        menuButton.textContent = "☰";

    });

});


/* =====================================================
   TEMA
===================================================== */

const themeButton =
    document.getElementById("themeButton");

themeButton.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    const light =
        document.body.classList.contains("light-mode");

    themeButton.textContent =
        light ? "☀️" : "🌙";

    themeButton.setAttribute(
        "aria-label",
        light
            ? "Ativar tema escuro"
            : "Ativar tema claro"
    );

    localStorage.setItem(
        "senhaSeguraTheme",
        light ? "light" : "dark"
    );

});

const savedTheme =
    localStorage.getItem("senhaSeguraTheme");

if (savedTheme === "light") {

    document.body.classList.add("light-mode");

    themeButton.textContent = "☀️";

}


/* =====================================================
   ANIMAÇÕES DE ENTRADA
===================================================== */

const reveals =
    document.querySelectorAll(".reveal");

const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.12
        }
    );

reveals.forEach(element => {

    if (!element.classList.contains("active")) {
        revealObserver.observe(element);
    }

});


/* =====================================================
   VERIFICADOR DE SENHA
===================================================== */

function updateCriterion(id, valid, text) {

    const element =
        document.getElementById(id);

    element.classList.toggle(
        "ok",
        valid
    );

    element.textContent =
        (valid ? "✓ " : "○ ") + text;
}


function checkPassword() {

    const password =
        document.getElementById("password").value;

    const fill =
        document.getElementById("strengthFill");

    const text =
        document.getElementById("strengthText");


    if (password.length === 0) {

        fill.style.width = "0%";

        fill.style.background =
            "var(--red)";

        text.textContent =
            "Digite uma senha para começar.";

        updateCriterion(
            "length",
            false,
            "12 caracteres ou mais"
        );

        updateCriterion(
            "upper",
            false,
            "Letra maiúscula"
        );

        updateCriterion(
            "lower",
            false,
            "Letra minúscula"
        );

        updateCriterion(
            "number",
            false,
            "Número"
        );

        updateCriterion(
            "symbol",
            false,
            "Símbolo"
        );

        updateCriterion(
            "different",
            false,
            "Sem padrões óbvios"
        );

        return;
    }


    let score = 0;


    /* Comprimento */

    const hasLength =
        password.length >= 12;

    if (hasLength) {
        score++;
    }

    updateCriterion(
        "length",
        hasLength,
        "12 caracteres ou mais"
    );


    /* Maiúscula */

    const hasUpper =
        /[A-ZÀ-Ú]/.test(password);

    if (hasUpper) {
        score++;
    }

    updateCriterion(
        "upper",
        hasUpper,
        "Letra maiúscula"
    );


    /* Minúscula */

    const hasLower =
        /[a-zà-ú]/.test(password);

    if (hasLower) {
        score++;
    }

    updateCriterion(
        "lower",
        hasLower,
        "Letra minúscula"
    );


    /* Número */

    const hasNumber =
        /[0-9]/.test(password);

    if (hasNumber) {
        score++;
    }

    updateCriterion(
        "number",
        hasNumber,
        "Número"
    );


    /* Símbolo */

    const hasSymbol =
        /[^A-Za-zÀ-Úà-ú0-9]/.test(password);

    if (hasSymbol) {
        score++;
    }

    updateCriterion(
        "symbol",
        hasSymbol,
        "Símbolo"
    );


    /* Padrões óbvios */

    const obviousPatterns = [
        "123456",
        "12345678",
        "123123",
        "password",
        "senha",
        "qwerty",
        "admin",
        "abcdef",
        "111111",
        "000000"
    ];

    const normalized =
        password.toLowerCase();

    const hasObviousPattern =
        obviousPatterns.some(
            pattern =>
                normalized.includes(pattern)
        );


    const repeated =
        /(.)\1{3,}/.test(password);

    const sequential =
        /(?:0123|1234|2345|3456|4567|5678|6789)/.test(
            password
        );

    const avoidsPatterns =
        !hasObviousPattern &&
        !repeated &&
        !sequential;

    if (avoidsPatterns) {
        score++;
    }

    updateCriterion(
        "different",
        avoidsPatterns,
        "Sem padrões óbvios"
    );


    /* Resultado */

    const percentage =
        (score / 6) * 100;

    fill.style.width =
        percentage + "%";


    if (score <= 2) {

        fill.style.background =
            "var(--red)";

        text.textContent =
            "🔴 SENHA FRACA — precisa de melhorias.";

    }
    else if (score <= 4) {

        fill.style.background =
            "var(--yellow)";

        text.textContent =
            "🟡 SENHA MÉDIA — pode ficar mais forte.";

    }
    else {

        fill.style.background =
            "var(--green)";

        text.textContent =
            "🟢 SENHA FORTE — bons critérios atendidos.";

    }

}


/* =====================================================
   MOSTRAR / ESCONDER SENHA
===================================================== */

function togglePassword() {

    const input =
        document.getElementById("password");

    const button =
        document.getElementById(
            "togglePasswordButton"
        );

    if (input.type === "password") {

        input.type = "text";

        button.textContent = "🙈";

        button.setAttribute(
            "aria-label",
            "Esconder senha"
        );

    } else {

        input.type = "password";

        button.textContent = "👁️";

        button.setAttribute(
            "aria-label",
            "Mostrar senha"
        );

    }

}


/* =====================================================
   GERADOR DE SENHAS
===================================================== */

function secureRandom(max) {

    const array =
        new Uint32Array(1);

    crypto.getRandomValues(array);

    return array[0] % max;
}


function generatePassword() {

    const lengthInput =
        document.getElementById(
            "passwordLength"
        );

    const length =
        Math.min(
            32,
            Math.max(
                8,
                Number(lengthInput.value) || 16
            )
        );

    lengthInput.value = length;


    const includeUpper =
        document.getElementById(
            "includeUpper"
        ).checked;

    const includeNumbers =
        document.getElementById(
            "includeNumbers"
        ).checked;

    const includeSymbols =
        document.getElementById(
            "includeSymbols"
        ).checked;


    const lower =
        "abcdefghijklmnopqrstuvwxyz";

    const upper =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    const numbers =
        "0123456789";

    const symbols =
        "!@#$%&*+-=?_";


    let pool = lower;

    let password = "";


    if (includeUpper) {
        pool += upper;
    }

    if (includeNumbers) {
        pool += numbers;
    }

    if (includeSymbols) {
        pool += symbols;
    }


    /* Garante pelo menos um tipo selecionado */

    password +=
        lower[secureRandom(lower.length)];


    if (includeUpper && password.length < length) {

        password +=
            upper[
                secureRandom(upper.length)
            ];

    }

    if (includeNumbers && password.length < length) {

        password +=
            numbers[
                secureRandom(numbers.length)
            ];

    }

    if (includeSymbols && password.length < length) {

        password +=
            symbols[
                secureRandom(symbols.length)
            ];

    }


    while (password.length < length) {

        password +=
            pool[
                secureRandom(pool.length)
            ];

    }


    /* Embaralhamento */

    password =
        password
            .split("")
            .sort(
                () => Math.random() - 0.5
            )
            .join("");


    document.getElementById(
        "generatedPassword"
    ).value = password;

}


async function copyGeneratedPassword() {

    const input =
        document.getElementById(
            "generatedPassword"
        );

    if (
        !input.value ||
        input.value === "Clique em gerar"
    ) {
        generatePassword();
    }

    try {

        await navigator.clipboard.writeText(
            input.value
        );

        showToast(
            "✅ Senha copiada para a área de transferência!"
        );

    } catch (error) {

        input.select();

        document.execCommand("copy");

        showToast(
            "✅ Senha copiada!"
        );

    }

}


/* =====================================================
   MODAL DE RISCOS
===================================================== */

const riskData = {

    conta: {
        icon: "🔓",
        title: "Perda da conta",
        text:
            "Se uma pessoa não autorizada conseguir acessar " +
            "uma conta, ela pode alterar configurações, trocar " +
            "a senha ou tentar impedir que o verdadeiro dono " +
            "consiga entrar.",
        warning:
            "Dica: mantenha e-mail e telefone de recuperação " +
            "atualizados e ative a autenticação em dois fatores."
    },

    dados: {
        icon: "🗂️",
        title: "Roubo de dados",
        text:
            "Uma conta comprometida pode revelar mensagens, " +
            "arquivos, fotos, contatos e outras informações " +
            "que deveriam permanecer privadas.",
        warning:
            "Dica: compartilhe o mínimo necessário e revise " +
            "periodicamente as permissões dos seus aplicativos."
    },

    golpes: {
        icon: "🎭",
        title: "Golpes",
        text:
            "Uma conta comprometida pode ser utilizada para " +
            "enviar mensagens falsas a amigos, familiares ou " +
            "colegas, fazendo com que a vítima confie no golpe.",
        warning:
            "Dica: desconfie de pedidos urgentes de dinheiro " +
            "e confirme solicitações por outro canal."
    },

    financeiro: {
        icon: "💰",
        title: "Prejuízo financeiro",
        text:
            "Dependendo do serviço, uma conta comprometida " +
            "pode permitir tentativas de fraude, compras ou " +
            "outras ações prejudiciais.",
        warning:
            "Dica: ative notificações de acesso e transações " +
            "e utilize autenticação adicional quando disponível."
    },

    privacidade: {
        icon: "👁️",
        title: "Perda de privacidade",
        text:
            "Informações pessoais e conteúdos privados podem " +
            "ser visualizados por terceiros quando uma conta " +
            "é comprometida.",
        warning:
            "Dica: utilize senhas exclusivas e verifique " +
            "regularmente as sessões ativas da conta."
    },

    outras: {
        icon: "📱",
        title: "Outras contas em risco",
        text:
            "Quando a mesma senha é reutilizada em vários " +
            "serviços, o comprometimento de uma conta pode " +
            "aumentar o risco para as demais.",
        warning:
            "Dica: considere utilizar um gerenciador de senhas " +
            "para manter senhas exclusivas."
    }

};


const riskModal =
    document.getElementById("riskModal");

function openRisk(type) {

    const data =
        riskData[type];

    if (!data) return;


    document.getElementById(
        "riskModalIcon"
    ).textContent = data.icon;

    document.getElementById(
        "riskModalTitle"
    ).textContent = data.title;

    document.getElementById(
        "riskModalText"
    ).textContent = data.text;

    document.getElementById(
        "riskModalWarning"
    ).textContent = data.warning;


    riskModal.classList.add("show");

    riskModal.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.classList.add(
        "modal-open"
    );


    document.querySelector(
        ".risk-close"
    ).focus();

}


function closeRisk() {

    riskModal.classList.remove("show");

    riskModal.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.classList.remove(
        "modal-open"
    );

}


riskModal.addEventListener(
    "click",
    event => {

        if (
            event.target === riskModal
        ) {
            closeRisk();
        }

    }
);


document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape" &&
            riskModal.classList.contains("show")
        ) {
            closeRisk();
        }

    }
);


/* =====================================================
   QUIZ
===================================================== */

const quizQuestions = [

    {
        question:
            "Qual dessas opções representa uma boa prática?",

        options: [
            "Usar 123456 porque é fácil de lembrar.",
            "Usar a mesma senha em todos os sites.",
            "Usar uma senha longa e ativar o 2FA.",
            "Usar a data de nascimento como senha."
        ],

        answer: 2
    },

    {
        question:
            "Por que reutilizar a mesma senha pode ser perigoso?",

        options: [
            "Porque a senha fica mais bonita.",
            "Porque o comprometimento de uma conta pode afetar outras.",
            "Porque o computador fica mais lento.",
            "Porque o site pode mudar a senha automaticamente."
        ],

        answer: 1
    },

    {
        question:
            "Qual informação deve ser evitada em uma senha?",

        options: [
            "Uma combinação aleatória.",
            "Uma frase longa e única.",
            "Nome e data de nascimento.",
            "Uma senha exclusiva para aquela conta."
        ],

        answer: 2
    },

    {
        question:
            "O que significa 2FA?",

        options: [
            "Dois arquivos anexados.",
            "Autenticação em dois fatores.",
            "Duas senhas iguais.",
            "Dois aplicativos abertos."
        ],

        answer: 1
    },

    {
        question:
            "Qual atitude é recomendada ao receber um link suspeito?",

        options: [
            "Clicar imediatamente.",
            "Enviar a senha para confirmar a identidade.",
            "Ignorar a verificação do endereço.",
            "Verificar o endereço e a origem antes de informar dados."
        ],

        answer: 3
    }

];


let currentQuestion = 0;
let quizScore = 0;
let questionAnswered = false;


function loadQuizQuestion() {

    const question =
        quizQuestions[currentQuestion];


    questionAnswered = false;


    document.getElementById(
        "quizCounter"
    ).textContent =
        `Pergunta ${currentQuestion + 1} de ${quizQuestions.length}`;


    document.getElementById(
        "quizScore"
    ).textContent =
        `Pontos: ${quizScore}`;


    document.getElementById(
        "quizProgress"
    ).style.width =
        `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;


    document.getElementById(
        "quizQuestion"
    ).textContent =
        question.question;


    document.getElementById(
        "quizResult"
    ).textContent = "";


    const optionsContainer =
        document.getElementById(
            "quizOptions"
        );

    optionsContainer.innerHTML = "";


    const nextButton =
        document.getElementById(
            "nextQuestion"
        );

    nextButton.style.display =
        "none";


    question.options.forEach(
        (option, index) => {

            const button =
                document.createElement(
                    "button"
                );

            button.className =
                "option";

            button.type =
                "button";

            button.textContent =
                `${String.fromCharCode(65 + index)}) ${option}`;

            button.addEventListener(
                "click",
                () => answerQuiz(
                    index,
                    button
                )
            );

            optionsContainer.appendChild(
                button
            );

        }
    );

}


function answerQuiz(
    selectedIndex,
    selectedButton
) {

    if (questionAnswered) {
        return;
    }

    questionAnswered = true;


    const question =
        quizQuestions[currentQuestion];

    const options =
        document.querySelectorAll(
            "#quizOptions .option"
        );


    options.forEach(
        (button, index) => {

            button.disabled = true;

            if (
                index === question.answer
            ) {
                button.classList.add(
                    "correct"
                );
            }

        }
    );


    const result =
        document.getElementById(
            "quizResult"
        );


    if (
        selectedIndex === question.answer
    ) {

        quizScore++;

        selectedButton.classList.add(
            "correct"
        );

        result.textContent =
            "✅ Muito bem! Você acertou.";

        result.style.color =
            "var(--green)";

    } else {

        selectedButton.classList.add(
            "wrong"
        );

        result.textContent =
            "❌ Não foi dessa vez. A resposta correta está destacada.";

        result.style.color =
            "var(--red)";

    }


    document.getElementById(
        "quizScore"
    ).textContent =
        `Pontos: ${quizScore}`;


    const nextButton =
        document.getElementById(
            "nextQuestion"
        );

    nextButton.style.display =
        "inline-flex";


    if (
        currentQuestion ===
        quizQuestions.length - 1
    ) {

        nextButton.textContent =
            "Ver resultado →";

    }

}


function nextQuizQuestion() {

    if (
        currentQuestion <
        quizQuestions.length - 1
    ) {

        currentQuestion++;

        loadQuizQuestion();

    } else {

        showQuizFinal();

    }

}


function showQuizFinal() {

    const quizBox =
        document.getElementById(
            "quizBox"
        );

    const percentage =
        Math.round(
            (quizScore /
                quizQuestions.length) *
            100
        );


    let message;

    if (percentage === 100) {

        message =
            "🏆 Excelente! Você domina as principais boas práticas.";

    }
    else if (percentage >= 60) {

        message =
            "👏 Muito bom! Você já conhece várias práticas importantes.";

    }
    else {

        message =
            "📚 Continue aprendendo! Segurança digital é uma habilidade.";

    }


    quizBox.innerHTML = `

        <div class="quiz-final">

            <div style="font-size:50px;">
                🔐
            </div>

            <h3>
                Quiz concluído!
            </h3>

            <div class="score">
                ${quizScore}/${quizQuestions.length}
            </div>

            <p style="color:var(--muted);">
                ${message}
            </p>

            <br>

            <button
                class="btn btn-primary"
                type="button"
                onclick="restartQuiz()"
            >
                🔄 Refazer quiz
            </button>

        </div>

    `;

}


function restartQuiz() {

    currentQuestion = 0;
    quizScore = 0;

    document.getElementById(
        "quizBox"
    ).innerHTML = `

        <div class="quiz-top">

            <span id="quizCounter">
                Pergunta 1 de 5
            </span>

            <span id="quizScore">
                Pontos: 0
            </span>

        </div>

        <div class="quiz-progress">

            <div
                class="quiz-progress-fill"
                id="quizProgress"
            ></div>

        </div>

        <div
            class="question"
            id="quizQuestion"
        ></div>

        <div id="quizOptions"></div>

        <div
            class="quiz-result"
            id="quizResult"
        ></div>

        <div class="quiz-controls">

            <button
                class="btn btn-primary"
                id="nextQuestion"
                type="button"
                style="display:none;"
                onclick="nextQuizQuestion()"
            >
                Próxima →
            </button>

        </div>

    `;

    loadQuizQuestion();

}


loadQuizQuestion();


/* =====================================================
   TOAST
===================================================== */

let toastTimeout;

function showToast(message) {

    const toast =
        document.getElementById(
            "toast"
        );

    toast.textContent =
        message;

    toast.classList.add("show");


    clearTimeout(toastTimeout);

    toastTimeout =
        setTimeout(() => {

            toast.classList.remove(
                "show"
            );

        }, 3000);

}


/* =====================================================
   NAVEGAÇÃO ATIVA
===================================================== */

const sections =
    document.querySelectorAll(
        "main section[id]"
    );

const navLinks =
    document.querySelectorAll(
        ".menu a"
    );


const navObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    navLinks.forEach(
                        link => {

                            link.classList.remove(
                                "active"
                            );

                            if (
                                link.getAttribute(
                                    "href"
                                ) ===
                                `#${entry.target.id}`
                            ) {

                                link.classList.add(
                                    "active"
                                );

                            }

                        }
                    );

                }

            });

        },
        {
            rootMargin:
                "-30% 0px -60% 0px"
        }
    );


sections.forEach(section => {

    navObserver.observe(section);

});


/* =====================================================
   INICIALIZAÇÃO DO GERADOR
===================================================== */

generatePassword();


/* =====================================================
   LOG
===================================================== */

console.log(
    "🔐 SenhaSegura carregado com sucesso!"
);

console.log(
    "Projeto educativo - Maratona Tech 2026"
);
