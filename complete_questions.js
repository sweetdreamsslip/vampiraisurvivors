// ========================================
// SISTEMA COMPLETO DE PERGUNTAS - MULHERES NA CIÊNCIA
// ========================================
// 
// Este arquivo contém:
// - Perguntas focadas em Meninas e Mulheres na Ciência, Tecnologia, Engenharia e Matemática.
// - Categorias: Matemática, Ciência, Tecnologia, Brasileiras (substituindo Piraí)
// - Sistema de embaralhamento de respostas (anti-decorar) mantido.
//
// ========================================

var QuestionPoolObject = {
    questions: {
        normal: [
            // ========================================
            // CIÊNCIA (World)
            // ========================================
            {
                question: "Quem foi a primeira pessoa a ganhar dois Prêmios Nobel em áreas diferentes?",
                options: ["Marie Curie", "Albert Einstein", "Ada Lovelace", "Isaac Newton"],
                correct: 0,
                category: "Ciência"
            },
            {
                question: "Qual cientista foi fundamental para a descoberta da estrutura do DNA, mas não recebeu o Nobel?",
                options: ["Rosalind Franklin", "Marie Curie", "Barbara McClintock", "Dorothy Hodgkin"],
                correct: 0,
                category: "Ciência"
            },
            {
                question: "Quem é a primatologista famosa por seus estudos pioneiros com chimpanzés na Tanzânia?",
                options: ["Jane Goodall", "Dian Fossey", "Biruté Galdikas", "Rachel Carson"],
                correct: 0,
                category: "Ciência"
            },
            {
                question: "Qual física descobriu a fissão nuclear, mas foi injustamente excluída do Prêmio Nobel?",
                options: ["Lise Meitner", "Marie Curie", "Chien-Shiung Wu", "Emmy Noether"],
                correct: 0,
                category: "Ciência"
            },
            {
                question: "Quem foi a única mulher a ganhar o Nobel de Química e Física?",
                options: ["Marie Curie", "Irène Joliot-Curie", "Gerti Cori", "Maria Goeppert Mayer"],
                correct: 0,
                category: "Ciência"
            },
            {
                question: "Qual bióloga marinha escreveu 'Primavera Silenciosa', alertando sobre os perigos dos pesticidas?",
                options: ["Rachel Carson", "Sylvia Earle", "Jane Goodall", "Wangari Maathai"],
                correct: 0,
                category: "Ciência"
            },
            {
                question: "Quem descobriu os elementos Polônio e Rádio?",
                options: ["Marie Curie", "Lise Meitner", "Ida Noddack", "Marguerite Perey"],
                correct: 0,
                category: "Ciência"
            },
            {
                question: "Qual cientista ganhou o Nobel de Medicina em 2015 por descobrir uma terapia contra a malária?",
                options: ["Tu Youyou", "Elizabeth Blackburn", "May-Britt Moser", "Françoise Barré-Sinoussi"],
                correct: 0,
                category: "Ciência"
            },

            // ========================================
            // MATEMÁTICA
            // ========================================
            {
                question: "Quem é considerada a primeira programadora da história?",
                options: ["Ada Lovelace", "Grace Hopper", "Hedy Lamarr", "Katherine Johnson"],
                correct: 0,
                category: "Matemática"
            },
            {
                question: "Qual matemática da NASA calculou as trajetórias para o voo da Apollo 11 à Lua?",
                options: ["Katherine Johnson", "Dorothy Vaughan", "Mary Jackson", "Margaret Hamilton"],
                correct: 0,
                category: "Matemática"
            },
            {
                question: "Quem foi a primeira mulher a ganhar a Medalha Fields, o 'Nobel da Matemática'?",
                options: ["Maryam Mirzakhani", "Karen Uhlenbeck", "Sophie Germain", "Emmy Noether"],
                correct: 0,
                category: "Matemática"
            },
            {
                question: "Qual matemática grega antiga foi chefe da escola neoplatônica em Alexandria?",
                options: ["Hipátia", "Teano", "Aglaonice", "Aspásia"],
                correct: 0,
                category: "Matemática"
            },
            {
                question: "Quem desenvolveu teoremas fundamentais da álgebra abstrata e física teórica?",
                options: ["Emmy Noether", "Sophie Germain", "Ada Lovelace", "Sofia Kovalevskaya"],
                correct: 0,
                category: "Matemática"
            },
             {
                question: "Qual enfermeira e estatística criou o 'Diagrama da Rosa' para salvar vidas na guerra?",
                options: ["Florence Nightingale", "Clara Barton", "Ana Néri", "Dorothy Dix"],
                correct: 0,
                category: "Matemática"
            },
            {
                question: "Quem foi a matemática cujos modelos ajudaram no desenvolvimento do GPS?",
                options: ["Gladys West", "Katherine Johnson", "Hedy Lamarr", "Grace Hopper"],
                correct: 0,
                category: "Matemática"
            },

            // ========================================
            // TECNOLOGIA
            // ========================================
            {
                question: "Qual cientista da computação criou o primeiro compilador e popularizou o termo 'bug'?",
                options: ["Grace Hopper", "Ada Lovelace", "Margaret Hamilton", "Radia Perlman"],
                correct: 0,
                category: "Tecnologia"
            },
            {
                question: "Qual atriz de Hollywood inventou a tecnologia base para o Wi-Fi e Bluetooth?",
                options: ["Hedy Lamarr", "Marilyn Monroe", "Audrey Hepburn", "Elizabeth Taylor"],
                correct: 0,
                category: "Tecnologia"
            },
            {
                question: "Quem liderou a equipe que desenvolveu o software de voo para a missão Apollo?",
                options: ["Margaret Hamilton", "Katherine Johnson", "Grace Hopper", "Annie Easley"],
                correct: 0,
                category: "Tecnologia"
            },
            {
                question: "Quem é conhecida como a 'Mãe da Internet' por criar o protocolo STP?",
                options: ["Radia Perlman", "Carol Shaw", "Roberta Williams", "Adele Goldberg"],
                correct: 0,
                category: "Tecnologia"
            },
             {
                question: "Quem foi a primeira mulher a projetar jogos de videogame comercialmente (River Raid)?",
                options: ["Carol Shaw", "Roberta Williams", "Jade Raymond", "Amy Hennig"],
                correct: 0,
                category: "Tecnologia"
            },
            {
                question: "Quem liderou a equipe que criou a primeira imagem de um buraco negro em 2019?",
                options: ["Katie Bouman", "Andrea Ghez", "Jocelyn Bell Burnell", "Vera Rubin"],
                correct: 0,
                category: "Tecnologia"
            },
             {
                question: "Quem foi a primeira mulher a obter um doutorado em Ciência da Computação nos EUA?",
                options: ["Sister Mary Kenneth Keller", "Grace Hopper", "Jean Sammet", "Barbara Liskov"],
                correct: 0,
                category: "Tecnologia"
            },

            // ========================================
            // BRASILEIRAS (Antiga Categoria Piraí)
            // ========================================
            {
                question: "Qual bióloga e feminista brasileira foi fundamental para o sufrágio feminino no Brasil?",
                options: ["Bertha Lutz", "Maria Quitéria", "Anita Garibaldi", "Tarsila do Amaral"],
                correct: 0,
                category: "Brasileiras"
            },
            {
                question: "Quem é conhecida como a 'Primeira Dama da Botânica' no Brasil?",
                options: ["Graziela Maciel Barroso", "Berta Lange", "Ana Maria Primavesi", "Nise da Silveira"],
                correct: 0,
                category: "Brasileiras"
            },
            {
                question: "Qual biomédica brasileira liderou o sequenciamento do genoma do coronavírus em 48h?",
                options: ["Jaqueline Goes de Jesus", "Ester Sabino", "Margareth Dalcolmo", "Natália Pasternak"],
                correct: 0,
                category: "Brasileiras"
            },
            {
                question: "Qual psiquiatra brasileira revolucionou o tratamento mental usando arte e afeto?",
                options: ["Nise da Silveira", "Zilda Arns", "Maria da Penha", "Dra.uzio Varella"],
                correct: 0,
                category: "Brasileiras"
            },
            {
                question: "Qual cientista brasileira foi indicada ao Nobel por seus estudos com fixação de nitrogênio?",
                options: ["Johanna Döbereiner", "Nise da Silveira", "Bertha Lutz", "Mayana Zatz"],
                correct: 0,
                category: "Brasileiras"
            },
            {
                question: "Quem foi a primeira engenheira negra do Brasil?",
                options: ["Enedina Alves Marques", "Antonieta de Barros", "Lélia Gonzalez", "Dandara"],
                correct: 0,
                category: "Brasileiras"
            },
            {
                question: "Qual arqueóloga luta pela preservação do Parque Nacional da Serra da Capivara?",
                options: ["Niède Guidon", "Ruth Cardoso", "Dercy Gonçalves", "Luzia"],
                correct: 0,
                category: "Brasileiras"
            },
            {
                question: "Qual neurocientista brasileira inventou um método para contar neurônios no cérebro?",
                options: ["Suzana Herculano-Houzel", "Mayana Zatz", "Lygia da Veiga Pereira", "Stevens Rehen"],
                correct: 0,
                category: "Brasileiras"
            },
             {
                question: "Qual física brasileira ganhou o prêmio L'Oréal-UNESCO por estudos sobre a água?",
                options: ["Marcia Barbosa", "Thaisa Storchi Bergmann", "Sônia Guimarães", "Elisa Frota Pessoa"],
                correct: 0,
                category: "Brasileiras"
            },
             {
                question: "Quem foi a primeira mulher negra doutora em Física no Brasil e professora do ITA?",
                options: ["Sônia Guimarães", "Katemari Rosa", "Anita Canavarro", "Marcelle Soares-Santos"],
                correct: 0,
                category: "Brasileiras"
            },

            // ========================================
            // EXTRAS / ARTE / CURIOSIDADES (Mantendo o mix)
            // ========================================
             {
                question: "O que Hypatia estudava na antiga Alexandria?",
                options: ["Matemática e Filosofia", "Medicina e Biologia", "Química e Física", "História e Geografia"],
                correct: 0,
                category: "Matemática"
            },
            {
                question: "Qual foi a contribuição de Rosalind Franklin para a ciência?",
                options: ["Foto 51 do DNA", "Teoria da Relatividade", "Descoberta do Rádio", "Invenção do Computador"],
                correct: 0,
                category: "Ciência"
            },
            {
                question: "O filme 'Estrelas Além do Tempo' conta a história de quais profissionais?",
                options: ["Computadoras da NASA", "Astronautas russas", "Professoras de Harvard", "Engenheiras do Google"],
                correct: 0,
                category: "Matemática"
            },
            {
                question: "O que Grace Hopper encontrou 'preso' no computador Mark II?",
                options: ["Uma mariposa (bug)", "Um rato", "Um pássaro", "Uma barata"],
                correct: 0,
                category: "Tecnologia"
            },
             {
                question: "Valentina Tereshkova foi a primeira mulher a:",
                options: ["Ir ao espaço", "Ganhar um Nobel", "Programar um computador", "Descobrir um elemento"],
                correct: 0,
                category: "Ciência"
            }
        ]
    },
    
    // ========================================
    // FUNÇÃO PRINCIPAL: OBTER PERGUNTA ALEATÓRIA
    // ========================================
    getRandomQuestion: function(difficulty) {
        // Ignora difficulty por enquanto, pega do pool único 'normal'
        var questions = this.questions['normal'];
        var question = questions[Math.floor(Math.random() * questions.length)];
        
        // Embaralhar as opções para evitar que o jogador decore as posições
        return this.shuffleOptions(question);
    },
    
    // ========================================
    // SISTEMA DE EMBARALHAMENTO FISHER-YATES
    // ========================================
    // Função que embaralha as opções de resposta para evitar memorização
    shuffleOptions: function(question) {
        // Criar uma cópia da pergunta para não modificar a original
        var shuffledQuestion = {
            question: question.question,
            options: question.options.slice(), // Copiar array de opções
            correct: question.correct, // Originalmente 0
            category: question.category
        };
        
        // A resposta correta é SEMPRE a primeira (índice 0) no nosso banco de dados novo
        var correctAnswer = shuffledQuestion.options[0]; 
        
        // Embaralhar as opções usando algoritmo Fisher-Yates
        for (var i = shuffledQuestion.options.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var temp = shuffledQuestion.options[i];
            shuffledQuestion.options[i] = shuffledQuestion.options[j];
            shuffledQuestion.options[j] = temp;
        }
        
        // Encontrar a nova posição da resposta correta para o jogo validar
        shuffledQuestion.correct = shuffledQuestion.options.indexOf(correctAnswer);
        
        return shuffledQuestion;
    }
};

console.log('Sistema de perguntas "Mulheres na Ciência" carregado!');
