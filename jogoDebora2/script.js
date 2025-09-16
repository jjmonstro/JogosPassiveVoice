document.addEventListener('DOMContentLoaded', () => {
    const backgroundMusic = document.getElementById('background-music');
    
    // Inicia a música assim que o usuário interage com a página
    document.body.addEventListener('click', () => {
        if (backgroundMusic.paused) {
            backgroundMusic.play();
        }
    }, { once: true }); // O evento só acontece uma vez

    const monsterImage = document.getElementById('monster-image');
    const monsterHealthBar = document.getElementById('monster-health-bar');
    const monsterName = document.getElementById('monster-name');
    const activeSentence = document.getElementById('active-sentence');
    const passiveInput = document.getElementById('passive-input');
    const attackButton = document.getElementById('attack-button');
    const feedbackText = document.getElementById('feedback-text');

    const monsters = [
        {
            name: 'Goblin Aprendiz',
            image: 'goblin.png', // Placeholder image
            health: 100,
            sentences: [
                { active: 'The cat eats the fish.', passive: 'The fish is eaten by the cat.' },
                { active: 'She writes a letter.', passive: 'A letter is written by her.' },
                { active: 'They build houses.', passive: 'Houses are built by them.' }
            ],
            damagePerHit: 34
        },
        {
            name: 'Orc Ortográfico',
            image: 'orc.765z.png', // Placeholder image
            health: 100,
            sentences: [
                { active: 'Someone stole my bike.', passive: 'My bike was stolen.' },
                { active: 'He directed the movie.', passive: 'The movie was directed by him.' },
                { active: 'The company hired new workers.', passive: 'New workers were hired by the company.' }
            ],
            damagePerHit: 34
        },
        {
            name: 'Dragão da Gramática',
            image: 'dragao.030Z.png', // Placeholder image
            health: 100,
            sentences: [
                { active: 'They are painting the wall.', passive: 'The wall is being painted by them.' },
                { active: 'She will have finished the report.', passive: 'The report will have been finished by her.' },
                { active: 'You must do this work.', passive: 'This work must be done.' }
            ],
            damagePerHit: 34
        }
    ];

    let currentMonsterIndex = 0;
    let currentSentenceIndex = 0;
    let currentMonsterHealth;

    function startGame() {
        loadMonster(currentMonsterIndex);
    }

    function loadMonster(index) {
        if (index >= monsters.length) {
            endGame();
            return;
        }
        const monster = monsters[index];
        monsterName.textContent = monster.name;
        monsterImage.src = monster.image;
        currentMonsterHealth = monster.health;
        updateHealthBar();
        currentSentenceIndex = 0;
        loadSentence();
    }

    function loadSentence() {
        const monster = monsters[currentMonsterIndex];
        if (currentSentenceIndex >= monster.sentences.length) {
            // This case happens if the monster is defeated, we just wait for the next monster to load.
            return;
        }
        activeSentence.textContent = monster.sentences[currentSentenceIndex].active;
        passiveInput.value = '';
        feedbackText.textContent = '';
        passiveInput.focus();
    }

    function updateHealthBar() {
        const healthPercentage = (currentMonsterHealth / monsters[currentMonsterIndex].health) * 100;
        monsterHealthBar.style.width = `${Math.max(0, healthPercentage)}%`;
    }

    function handleAttack() {
        const monster = monsters[currentMonsterIndex];
        const currentSentence = monster.sentences[currentSentenceIndex];
        const userAnswer = passiveInput.value.trim().replace(/\.$/, ''); // Remove trailing period for easier checking
        const correctAnswer = currentSentence.passive.replace(/\.$/, '');

        if (userAnswer.toLowerCase() === correctAnswer.toLowerCase()) {
            const attackSound = new Audio('bell.mp3');
            attackSound.volume = 1.0; // Volume máximo
            attackSound.play();

            feedbackText.textContent = 'Correto! Dano causado!';
            feedbackText.className = 'correct';
            currentMonsterHealth -= monster.damagePerHit;
            updateHealthBar();

            setTimeout(() => {
                if (currentMonsterHealth <= 0) {
                    const victorySound = new Audio('boxing-bell.mp3');
                    victorySound.play();
                    feedbackText.textContent = `${monster.name} derrotado!`;
                    currentMonsterIndex++;
                    setTimeout(() => loadMonster(currentMonsterIndex), 2000);
                } else {
                    currentSentenceIndex++;
                    if (currentSentenceIndex >= monster.sentences.length) {
                        // If all sentences for this monster are used, but it's not dead, loop back.
                        currentSentenceIndex = 0; 
                    }
                    loadSentence();
                }
            }, 1500);

        } else {
            const errorSound = new Audio('illegal.mp3');
            errorSound.volume = 2.0; // Volume máximo
            errorSound.play();
            feedbackText.textContent = 'Incorreto. Tente novamente!';
            feedbackText.className = 'incorrect';
        }
    }
    
    function endGame() {
        document.getElementById('game-container').innerHTML = `
            <h1>Parabéns!</h1>
            <p>Você derrotou todos os monstros e se tornou um mestre da Voz Passiva!</p>
            <button onclick="location.reload()">Jogar Novamente</button>
        `;
    }

    attackButton.addEventListener('click', handleAttack);
    passiveInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            handleAttack();
        }
    });

    startGame();
});
