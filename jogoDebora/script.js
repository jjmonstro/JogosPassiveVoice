document.addEventListener('DOMContentLoaded', () => {
    const puzzleContainer = document.getElementById('puzzle-container');
    const wordBank = document.getElementById('word-bank');
    const sceneImage = document.getElementById('scene-image');
    const feedbackMessage = document.getElementById('feedback-message');
    const nextLevelBtn = document.getElementById('next-level-btn');

    let currentLevel = 0;
    let draggables = [];
    let dropZones = [];

    const levels = [
        {
            image: "https://storage.googleapis.com/gweb-cloud-media-pub/images/window-broken-glass.width-1200.height-800.jpg",
            sentence: ["The window", "was", "broken", "."],
            options: ["was", "the door", "The window", ".", "broken", "is"]
        },
        {
            image: "https://storage.googleapis.com/gweb-cloud-media-pub/images/clue-evidence-magnifying-glass.width-1200.height-800.jpg",
            sentence: ["A clue", "has been", "found", "."],
            options: ["were", "has been", "A clue", "found", "the keys", "."]
        },
        {
            image: "https://storage.googleapis.com/gweb-cloud-media-pub/images/museum-theft-empty-pedestal.width-1200.height-800.jpg",
            sentence: ["The diamond", "was stolen", "last night", "."],
            options: [".", "stole", "was stolen", "The diamond", "the guard", "last night"]
        },
        {
            image: "https://i.ibb.co/6yv7FfF/final-scene.jpg",
            sentence: ["The thief", "will be", "arrested", "soon", "."],
            options: ["arrested", "will be", "is", "soon", ".", "The thief", "by the police"]
        }
    ];

    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    function loadLevel(levelIndex) {
        const level = levels[levelIndex];

        // Limpa o estado anterior
        puzzleContainer.innerHTML = '';
        wordBank.innerHTML = '';
        feedbackMessage.textContent = '';
        nextLevelBtn.classList.add('hidden');

        // Carrega a imagem da cena
        sceneImage.src = level.image;
        sceneImage.alt = `Cena do crime ${levelIndex + 1}`;

        // Cria os espaços para soltar (drop zones)
        level.sentence.forEach(part => {
            const dropZone = document.createElement('div');
            dropZone.className = 'drop-zone';
            dropZone.dataset.answer = part;
            puzzleContainer.appendChild(dropZone);
        });

        // Cria as palavras arrastáveis
        const shuffledOptions = shuffleArray([...level.options]);
        shuffledOptions.forEach(word => {
            const wordPiece = document.createElement('div');
            wordPiece.className = 'word-piece';
            wordPiece.textContent = word;
            wordPiece.draggable = true;
            wordBank.appendChild(wordPiece);
        });

        // Adiciona os event listeners
        addEventListeners();
    }

    function addEventListeners() {
        draggables = document.querySelectorAll('.word-piece');
        dropZones = document.querySelectorAll('.drop-zone');

        draggables.forEach(draggable => {
            draggable.addEventListener('dragstart', () => {
                draggable.classList.add('dragging');
            });

            draggable.addEventListener('dragend', () => {
                draggable.classList.remove('dragging');
            });
        });

        dropZones.forEach(zone => {
            zone.addEventListener('dragover', e => {
                e.preventDefault();
                if (!zone.hasChildNodes()) {
                     zone.classList.add('over');
                }
            });

            zone.addEventListener('dragleave', () => {
                zone.classList.remove('over');
            });

            zone.addEventListener('drop', e => {
                e.preventDefault();
                zone.classList.remove('over');
                const draggingElement = document.querySelector('.dragging');

                if (zone.hasChildNodes() || !draggingElement) return;

                if (zone.dataset.answer === draggingElement.textContent) {
                    zone.appendChild(draggingElement);
                    zone.classList.add('correct');
                    draggingElement.draggable = false;
                    checkCompletion();
                }
            });
        });
    }

    function checkCompletion() {
        const allCorrect = [...dropZones].every(zone => zone.classList.contains('correct'));
        
        if (allCorrect) {
            feedbackMessage.textContent = "Excelente! Frase correta!";
            feedbackMessage.className = 'success';
            if (currentLevel < levels.length - 1) {
                nextLevelBtn.classList.remove('hidden');
            } else {
                 feedbackMessage.textContent = "Parabéns! Você resolveu todos os casos!";
            }
        }
    }

    nextLevelBtn.addEventListener('click', () => {
        currentLevel++;
        if (currentLevel < levels.length) {
            loadLevel(currentLevel);
        }
    });

    // Inicia o jogo
    loadLevel(currentLevel);
});