/* ===== CLIMATE COMMAND — APP ENGINE ===== */

// ─── CLIMATE RANK SYSTEM ───
const RANKS = [
    { name: 'Observer',          xp: 0 },
    { name: 'Field Agent',       xp: 100 },
    { name: 'Climate Analyst',   xp: 300 },
    { name: 'Eco Specialist',    xp: 600 },
    { name: 'Commander',         xp: 1000 },
    { name: 'Global Director',   xp: 1600 },
    { name: 'Earth Guardian',    xp: 2500 },
];

const DIFFICULTY_NAMES = ['Explorer', 'Analyst', 'Commander'];
const DIFFICULTY_XP = [10, 20, 35];
const DIFFICULTY_CLASSES = ['explorer', 'analyst', 'commander'];

// ─── COMMENTARY ───
const CORRECT_QUOTES = [
    "Excellent analysis. Data confirmed.",
    "Mission control approves. Spot on.",
    "You are a true Earth Guardian in the making.",
    "Outstanding knowledge.",
    "The planet is in good hands.",
    "Perfect accuracy. Keep it up!",
    "Your climate knowledge is expanding.",
    "That's exactly right.",
    "Brilliant! The data supports your answer.",
    "A vital piece of the climate puzzle."
];

const INCORRECT_QUOTES = [
    "Recalibrate your sensors and try again.",
    "Mission control suggests reviewing the data.",
    "Not quite. The climate models disagree.",
    "We need greater accuracy to save the planet.",
    "Check your research logs.",
    "That hypothesis was incorrect.",
    "Let's review the facts.",
    "A setback, but we can learn from this.",
    "Incorrect. The Earth requires precision.",
    "Data anomaly detected. Try again."
];

const RESULTS_QUOTES = {
    perfect: "Flawless mission. Your expertise is exactly what the planet needs right now.",
    great: "Excellent work, Commander. You have a strong grasp of the climate crisis.",
    good: "Good effort. You're building the knowledge needed to make a difference.",
    ok: "Mission complete, but further training is recommended. Review the briefing documents.",
    poor: "Critical knowledge gaps detected. Return to base and study your climate reports.",
};

// ─── QUESTION BANK ───
const TOPICS = [
    {
        id: 'evidence-and-terms',
        name: 'Evidence & Key Terms',
        icon: '📈',
        description: 'Graphs, temperature trends, and basic definitions',
        questions: [
            {
                q: "What has been the general trend in global temperatures over the last 140 years?",
                type: 'mc',
                options: ["Temperatures have varied but the general trend is an increase", "Temperatures have decreased steadily", "Temperatures have remained exactly the same", "Temperatures have only increased in the last 10 years"],
                answer: "Temperatures have varied but the general trend is an increase",
                hint: "Look at the big picture on the graph, not just individual years.",
                explanation: "While there are short-term variations, the long-term trend over the last 140 years clearly shows global temperatures increasing.",
                difficulty: 0
            },
            {
                q: "What is the relationship between Carbon Dioxide (CO₂) levels and global temperatures?",
                type: 'mc',
                options: ["Positive correlation (they rise together)", "Negative correlation (one rises, one falls)", "No correlation", "CO₂ falls as temperatures rise"],
                answer: "Positive correlation (they rise together)",
                hint: "What happens to the heat when there is more CO₂?",
                explanation: "As CO₂ levels increase, global temperatures also increase. This is a positive correlation because CO₂ traps heat.",
                difficulty: 0
            },
            {
                q: "Which term describes the long-term changes in weather patterns?",
                type: 'mc',
                options: ["Climate change", "Global warming", "Carbon footprint", "Greenhouse effect"],
                answer: "Climate change",
                hint: "It's a broader term than just 'warming'.",
                explanation: "Climate change refers to long-term changes in weather patterns. Global warming is just one specific part of climate change.",
                difficulty: 0
            },
            {
                q: "What is the definition of 'Global Warming'?",
                type: 'mc',
                options: ["Increase in Earth's average temperature", "Changes in rainfall patterns", "The total greenhouse gases a person produces", "Energy from sources that won't run out"],
                answer: "Increase in Earth's average temperature",
                hint: "Think about what the word 'warming' means.",
                explanation: "Global warming specifically refers to the increase in the Earth's average global temperature.",
                difficulty: 1
            },
            {
                q: "What is a 'Carbon Footprint'?",
                type: 'mc',
                options: ["Total greenhouse gases produced by a person or activity", "The mark left by coal mining", "The amount of CO₂ a tree absorbs", "A type of fossil fuel"],
                answer: "Total greenhouse gases produced by a person or activity",
                hint: "It's about the 'total amount' you leave behind.",
                explanation: "A carbon footprint is the total amount of greenhouse gases produced by a person, organisation, or everyday activity.",
                difficulty: 1
            }
        ]
    },
    {
        id: 'greenhouse-effect',
        name: 'The Greenhouse Effect',
        icon: '🌡️',
        description: 'Natural vs Enhanced, and the main Greenhouse Gases',
        questions: [
            {
                q: "What is the NATURAL Greenhouse Effect?",
                type: 'mc',
                options: ["A balanced process that keeps Earth warm enough for life", "Extra warming caused by humans", "A hole in the ozone layer", "The process of building glass houses for plants"],
                answer: "A balanced process that keeps Earth warm enough for life",
                hint: "Without it, the Earth would be freezing.",
                explanation: "The natural greenhouse effect is essential. It is a balanced process that traps enough heat to keep the Earth warm enough to support life.",
                difficulty: 0
            },
            {
                q: "What is the ENHANCED Greenhouse Effect?",
                type: 'mc',
                options: ["Extra warming caused by humans increasing greenhouse gases", "The warming of the sun", "Using renewable energy", "A new type of agriculture"],
                answer: "Extra warming caused by humans increasing greenhouse gases",
                hint: "What happens when humans add TOO MANY gases?",
                explanation: "The enhanced greenhouse effect is the extra warming caused by human activities (like burning fossil fuels) adding extra greenhouse gases to the atmosphere.",
                difficulty: 0
            },
            {
                q: "Which of the following is NOT a main greenhouse gas mentioned in the booklet?",
                type: 'mc',
                options: ["Oxygen", "Carbon Dioxide", "Methane", "Nitrous Oxides"],
                answer: "Oxygen",
                hint: "We breathe this gas to survive.",
                explanation: "Oxygen is not a greenhouse gas. The main greenhouse gases are Water Vapour, Carbon Dioxide, Methane, Nitrous Oxides, and CFCs.",
                difficulty: 0
            },
            {
                q: "Why is Carbon Dioxide (CO₂) considered the biggest concern among greenhouse gases?",
                type: 'mc',
                options: ["Produced in very large quantities and stays in the atmosphere a long time", "It is the only gas that traps heat", "It destroys the ozone layer", "It is poisonous to breathe in small amounts"],
                answer: "Produced in very large quantities and stays in the atmosphere a long time",
                hint: "Think about volume and lifespan.",
                explanation: "CO₂ is the biggest concern because humans produce it in massive quantities (mainly through industry and energy use), and it stays in the atmosphere for a very long time.",
                difficulty: 1
            },
            {
                q: "Which human activities increase the amount of Methane in the atmosphere?",
                type: 'mc',
                options: ["Belching cattle and paddy fields", "Old fridges and aerosols", "Vehicle emissions and sewage", "Cutting down trees"],
                answer: "Belching cattle and paddy fields",
                hint: "Think about farming, specifically cows and rice.",
                explanation: "Methane is released by belching cattle, sheep, paddy fields (rice farming), swamps, and defrosting permafrost.",
                difficulty: 1
            },
            {
                q: "What is a major source of Chlorofluorocarbons (CFCs)?",
                type: 'mc',
                options: ["Old fridges and air conditioning units", "Belching cattle", "Burning coal", "Deforestation"],
                answer: "Old fridges and air conditioning units",
                hint: "They used to be used for cooling things down.",
                explanation: "CFCs are man-made chemicals found in old fridges, old air conditioning units, solvents, and foam packaging.",
                difficulty: 2
            }
        ]
    },
    {
        id: 'global-impacts',
        name: 'Global Inequality & Impacts',
        icon: '⚖️',
        description: 'Who causes it, who suffers, and case studies (Bangladesh, Australia)',
        questions: [
            {
                q: "Which countries produce the most greenhouse gas emissions?",
                type: 'mc',
                options: ["Rich (developed) countries", "Poor (developing) countries", "Island nations", "Countries near the equator"],
                answer: "Rich (developed) countries",
                hint: "Who has the most industry, transport, and fossil fuel use?",
                explanation: "Rich, developed countries produce the most emissions due to their high levels of industry, transport, and energy consumption.",
                difficulty: 0
            },
            {
                q: "Which countries will be most affected by the future effects of climate change?",
                type: 'mc',
                options: ["Poor (developing) countries", "Rich (developed) countries", "Only countries in the Northern Hemisphere", "Only landlocked countries"],
                answer: "Poor (developing) countries",
                hint: "They often lack the money and infrastructure to defend themselves.",
                explanation: "Despite producing the least emissions, poor/developing countries will be most affected because they lack the resources to adapt to extreme weather, rising seas, and ruined crops.",
                difficulty: 0
            },
            {
                q: "What is a major effect of climate change on Bangladesh?",
                type: 'mc',
                options: ["Flooding and sea level rise ruining crops", "Extreme freezing temperatures", "Loss of ski resorts", "Opening up new shipping routes"],
                answer: "Flooding and sea level rise ruining crops",
                hint: "It is a low-lying country with many rivers.",
                explanation: "Bangladesh suffers from severe flooding and sea level rise, which destroys homes, ruins crops causing food shortages, and displaces people.",
                difficulty: 1
            },
            {
                q: "How are the Solomon Islands being impacted by climate change?",
                type: 'mc',
                options: ["Rising sea levels are causing islands to disappear", "Increased wildfires", "Polar bears are invading towns", "Longer growing seasons"],
                answer: "Rising sea levels are causing islands to disappear",
                hint: "They are a group of small, low-lying islands in the ocean.",
                explanation: "The Solomon Islands are facing rising sea levels, leading to the loss of land, disappearing islands, and forced migration of the population.",
                difficulty: 1
            },
            {
                q: "What are the major impacts of climate change in Australia?",
                type: 'mc',
                options: ["Increased droughts and wildfires", "Glaciers melting", "Increased snowstorms", "Islands completely disappearing underwater"],
                answer: "Increased droughts and wildfires",
                hint: "Think about the hot, dry climate.",
                explanation: "Australia is suffering from increased droughts (causing water shortages and crop failure) and severe wildfires that destroy homes and wildlife habitats (like koalas).",
                difficulty: 1
            },
            {
                q: "Which of the following is a potential POSITIVE impact of climate change for some northern countries?",
                type: 'mc',
                options: ["Longer growing seasons for crops and less need for winter heating", "Increase in diseases like Malaria", "More frequent forest fires", "Coastal flooding"],
                answer: "Longer growing seasons for crops and less need for winter heating",
                hint: "If a cold country gets warmer, what might become easier?",
                explanation: "For northern countries, warmer temperatures might mean longer growing seasons for food production and saving money on winter heating.",
                difficulty: 2
            }
        ]
    },
    {
        id: 'solutions',
        name: 'Solutions & Action',
        icon: '💡',
        description: 'Individual choices, government policies, and renewable energy',
        questions: [
            {
                q: "How can buying local food help reduce your carbon footprint?",
                type: 'mc',
                options: ["It reduces 'food miles' and the CO₂ emitted by transport", "Local food absorbs more CO₂ from the air", "Local food doesn't use water", "Local shops don't use electricity"],
                answer: "It reduces 'food miles' and the CO₂ emitted by transport",
                hint: "Think about how the food travels to your plate.",
                explanation: "Shopping locally reduces food miles. If food travels a shorter distance, fewer transport vehicles (planes, trucks) are used, cutting down CO₂ emissions.",
                difficulty: 0
            },
            {
                q: "Which of these is a way an individual can reduce their greenhouse gas emissions?",
                type: 'mc',
                options: ["Walk, cycle, or use public transport instead of driving", "Leave all the lights on in the house", "Buy more single-use plastic products", "Eat more imported meat"],
                answer: "Walk, cycle, or use public transport instead of driving",
                hint: "Cars burn fossil fuels.",
                explanation: "Walking, cycling, or taking public transport reduces the number of individual cars on the road, directly cutting CO₂ and Nitrous Oxide emissions.",
                difficulty: 0
            },
            {
                q: "Why does reducing meat intake help tackle climate change?",
                type: 'mc',
                options: ["Cattle produce methane and require deforestation for grazing land", "Vegetables absorb all the methane in the air", "Animals drink too much water", "Meat processing uses CFCs"],
                answer: "Cattle produce methane and require deforestation for grazing land",
                hint: "Think about what cows eat, burp, and where they live.",
                explanation: "Keeping cattle causes deforestation (to make grazing land), releases large amounts of methane (from belching), and requires extensive fertiliser use.",
                difficulty: 1
            },
            {
                q: "What does the phrase 'Reduce, Reuse, Recycle' aim to achieve?",
                type: 'mc',
                options: ["Cut down on waste going to landfill (which produces methane)", "Increase energy consumption", "Burn more fossil fuels", "Create more carbon taxes"],
                answer: "Cut down on waste going to landfill (which produces methane)",
                hint: "What happens to rubbish when it is buried underground?",
                explanation: "By buying fewer new products, reusing items, and recycling, we reduce the energy used in manufacturing and cut down waste in landfills (which emit methane as they biodegrade).",
                difficulty: 1
            },
            {
                q: "Which of the following is an action Governments can take to tackle climate change?",
                type: 'mc',
                options: ["Invest in renewable energy, apply carbon taxes, and pass emission laws", "Only recycle paper at government offices", "Tell citizens to breathe less", "Ban all forms of farming"],
                answer: "Invest in renewable energy, apply carbon taxes, and pass emission laws",
                hint: "Governments can make large-scale changes and laws.",
                explanation: "Governments have the power to make massive changes through legislation (laws), financial penalties (carbon taxes), and infrastructure investment (renewables and public transport).",
                difficulty: 2
            },
            {
                q: "Which list contains ONLY renewable energy sources?",
                type: 'mc',
                options: ["Hydroelectric, Wind, Solar, Geothermal, Tidal", "Coal, Oil, Natural Gas, Nuclear", "Wind, Solar, Coal, Wood", "Geothermal, Tidal, Oil, Peat"],
                answer: "Hydroelectric, Wind, Solar, Geothermal, Tidal",
                hint: "Look for the list with NO fossil fuels.",
                explanation: "Renewable energy comes from sources that will not run out. Hydroelectric (water), Wind, Solar, Geothermal (Earth heat), and Tidal are all renewable.",
                difficulty: 2
            }
        ]
    }
];


// ─── STATE VARIABLES ───
let currentScreen = 'welcome-screen';
let userProgress = {
    xp: 0,
    level: 1,
    topics: {},
    totalAnswered: 0,
    totalCorrect: 0,
    bestStreak: 0,
    currentStreak: 0
};

let currentQuiz = {
    topicId: null,
    difficulty: null,
    questions: [],
    currentIndex: 0,
    score: 0,
    correctCount: 0,
    resultsLog: []
};

// ─── INITIALISATION ───
document.addEventListener('DOMContentLoaded', () => {
    loadProgress();
    renderTopicGrid();
    updateWelcomeUI();
    initParticles();
});

// ─── NAVIGATION ───
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
    currentScreen = screenId;
    
    if (screenId === 'progress-screen') {
        updateProgressScreen();
    }
}

// ─── TOPIC SELECTION ───
function renderTopicGrid() {
    const grid = document.getElementById('topic-grid');
    grid.innerHTML = '';
    
    TOPICS.forEach(topic => {
        let mastery = userProgress.topics[topic.id] || { answered: 0, correct: 0 };
        let percent = mastery.answered > 0 ? Math.round((mastery.correct / mastery.answered) * 100) : 0;
        
        const card = document.createElement('div');
        card.className = 'topic-card';
        card.onclick = () => selectTopic(topic.id);
        
        card.innerHTML = `
            <div class="topic-icon">${topic.icon}</div>
            <div class="topic-name">${topic.name}</div>
            <div class="topic-desc">${topic.description}</div>
            <div class="topic-stats">Mastery: ${percent}%</div>
        `;
        grid.appendChild(card);
    });
}

function selectTopic(topicId) {
    const topic = TOPICS.find(t => t.id === topicId);
    document.getElementById('difficulty-topic-name').textContent = topic.name;
    currentQuiz.topicId = topicId;
    showScreen('difficulty-screen');
}

// ─── QUIZ ENGINE ───
function startQuiz(difficultyLevel) {
    const topic = TOPICS.find(t => t.id === currentQuiz.topicId);
    
    // Filter questions by difficulty
    let availableQs = topic.questions.filter(q => q.difficulty <= difficultyLevel);
    if (availableQs.length === 0) availableQs = topic.questions; // Fallback
    
    // Shuffle and pick up to 10
    currentQuiz.questions = availableQs.sort(() => 0.5 - Math.random()).slice(0, 10);
    currentQuiz.difficulty = difficultyLevel;
    currentQuiz.currentIndex = 0;
    currentQuiz.score = 0;
    currentQuiz.correctCount = 0;
    currentQuiz.resultsLog = [];
    userProgress.currentStreak = 0;
    
    document.getElementById('quiz-topic-badge').textContent = topic.name;
    document.getElementById('streak-num').textContent = "0";
    document.getElementById('quiz-score').textContent = "0 XP";
    
    showScreen('quiz-screen');
    renderQuestion();
}

function renderQuestion() {
    const qData = currentQuiz.questions[currentQuiz.currentIndex];
    
    // Update progress bar
    const progressPercent = (currentQuiz.currentIndex / currentQuiz.questions.length) * 100;
    document.getElementById('quiz-progress-fill').style.width = `${progressPercent}%`;
    document.getElementById('quiz-progress-text').textContent = `${currentQuiz.currentIndex + 1} / ${currentQuiz.questions.length}`;
    
    // Setup question UI
    document.getElementById('question-diff-badge').textContent = DIFFICULTY_NAMES[qData.difficulty];
    document.getElementById('question-diff-badge').className = `question-difficulty-badge ${DIFFICULTY_CLASSES[qData.difficulty]}`;
    document.getElementById('question-text').textContent = qData.q;
    
    const hintEl = document.getElementById('question-hint');
    hintEl.style.display = 'none';
    hintEl.textContent = qData.hint || "No hint available.";
    
    const answerArea = document.getElementById('answer-area');
    answerArea.innerHTML = '';
    
    if (qData.type === 'mc') {
        // Shuffle options
        let options = [...qData.options].sort(() => 0.5 - Math.random());
        options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'answer-btn';
            btn.textContent = opt;
            btn.onclick = () => checkAnswer(opt, btn);
            answerArea.appendChild(btn);
        });
    } else {
        // Text input
        answerArea.innerHTML = `
            <div class="text-input-container">
                <input type="text" class="text-answer-input" id="text-answer-input" placeholder="Type your answer here..." autocomplete="off">
                <button class="btn btn-primary" onclick="checkTextAnswer()">Submit</button>
            </div>
        `;
        setTimeout(() => document.getElementById('text-answer-input').focus(), 100);
    }
}

function showHint() {
    document.getElementById('question-hint').style.display = 'block';
    // Small XP penalty for using hint
    currentQuiz.score = Math.max(0, currentQuiz.score - 2);
    document.getElementById('quiz-score').textContent = `${currentQuiz.score} XP`;
}

function checkTextAnswer() {
    const input = document.getElementById('text-answer-input');
    const val = input.value.trim();
    if (!val) return;
    checkAnswer(val, input);
}

function checkAnswer(userAnswer, element) {
    const qData = currentQuiz.questions[currentQuiz.currentIndex];
    let isCorrect = false;
    
    if (qData.type === 'mc') {
        isCorrect = (userAnswer === qData.answer);
        const btns = document.querySelectorAll('.answer-btn');
        btns.forEach(b => {
            b.disabled = true;
            if (b.textContent === qData.answer) b.classList.add('correct');
            else if (b === element && !isCorrect) b.classList.add('wrong');
        });
    } else {
        let accepted = [qData.answer.toLowerCase()];
        if (qData.acceptAlso) {
            accepted = accepted.concat(qData.acceptAlso.map(a => a.toLowerCase()));
        }
        isCorrect = accepted.includes(userAnswer.toLowerCase());
        
        const input = document.getElementById('text-answer-input');
        input.disabled = true;
        if (isCorrect) input.style.borderColor = 'var(--success)';
        else input.style.borderColor = 'var(--danger)';
    }
    
    handleAnswerResult(isCorrect, qData);
}

function skipQuestion() {
    const qData = currentQuiz.questions[currentQuiz.currentIndex];
    handleAnswerResult(false, qData, true);
}

function handleAnswerResult(isCorrect, qData, skipped = false) {
    // Update Stats
    userProgress.totalAnswered++;
    if (!userProgress.topics[currentQuiz.topicId]) {
        userProgress.topics[currentQuiz.topicId] = { answered: 0, correct: 0 };
    }
    userProgress.topics[currentQuiz.topicId].answered++;
    
    let xpEarned = 0;
    
    if (isCorrect) {
        userProgress.totalCorrect++;
        userProgress.topics[currentQuiz.topicId].correct++;
        userProgress.currentStreak++;
        if (userProgress.currentStreak > userProgress.bestStreak) {
            userProgress.bestStreak = userProgress.currentStreak;
        }
        
        currentQuiz.correctCount++;
        
        // Calculate XP
        let baseXP = DIFFICULTY_XP[currentQuiz.difficulty];
        let streakBonus = Math.floor(userProgress.currentStreak / 3) * 5; // +5 XP every 3 streak
        xpEarned = baseXP + streakBonus;
        currentQuiz.score += xpEarned;
        
    } else {
        userProgress.currentStreak = 0;
    }
    
    // Update UI
    document.getElementById('streak-num').textContent = userProgress.currentStreak;
    document.getElementById('quiz-score').textContent = `${currentQuiz.score} XP`;
    
    // Log result
    currentQuiz.resultsLog.push({
        q: qData.q,
        isCorrect: isCorrect,
        userAnswer: skipped ? "Skipped" : "Answered"
    });
    
    showFeedback(isCorrect, qData, xpEarned, skipped);
    saveProgress();
}

function showFeedback(isCorrect, qData, xpEarned, skipped) {
    const overlay = document.getElementById('feedback-overlay');
    const card = document.getElementById('feedback-card');
    
    card.className = `feedback-card ${isCorrect ? 'success' : 'error'}`;
    document.getElementById('feedback-icon').textContent = isCorrect ? '✅' : '❌';
    document.getElementById('feedback-text').textContent = isCorrect ? 'Correct!' : (skipped ? 'Skipped' : 'Incorrect');
    
    const quoteArr = isCorrect ? CORRECT_QUOTES : INCORRECT_QUOTES;
    document.getElementById('feedback-commentary').textContent = quoteArr[Math.floor(Math.random() * quoteArr.length)];
    
    document.getElementById('feedback-detail').textContent = qData.explanation;
    document.getElementById('feedback-xp').textContent = isCorrect ? `+${xpEarned} XP` : '0 XP';
    
    overlay.classList.add('show');
}

function nextQuestion() {
    document.getElementById('feedback-overlay').classList.remove('show');
    
    currentQuiz.currentIndex++;
    if (currentQuiz.currentIndex >= currentQuiz.questions.length) {
        finishQuiz();
    } else {
        renderQuestion();
    }
}

function quitQuiz() {
    if (confirm("Abort mission and return to base? Progress will be lost.")) {
        showScreen('topic-screen');
    }
}

// ─── RESULTS ───
function finishQuiz() {
    // Add XP to global pool
    addXP(currentQuiz.score);
    
    const acc = Math.round((currentQuiz.correctCount / currentQuiz.questions.length) * 100);
    
    document.getElementById('result-correct').textContent = currentQuiz.correctCount;
    document.getElementById('result-total').textContent = currentQuiz.questions.length;
    document.getElementById('result-accuracy').textContent = `${acc}%`;
    document.getElementById('result-xp').textContent = `+${currentQuiz.score}`;
    
    let commentary = RESULTS_QUOTES.poor;
    if (acc === 100) commentary = RESULTS_QUOTES.perfect;
    else if (acc >= 80) commentary = RESULTS_QUOTES.great;
    else if (acc >= 60) commentary = RESULTS_QUOTES.good;
    else if (acc >= 40) commentary = RESULTS_QUOTES.ok;
    
    document.getElementById('results-commentary').textContent = commentary;
    
    // Breakdown
    const breakdownEl = document.getElementById('results-breakdown');
    breakdownEl.innerHTML = '';
    currentQuiz.resultsLog.forEach((log, idx) => {
        const div = document.createElement('div');
        div.style.padding = '0.5rem';
        div.style.marginBottom = '0.5rem';
        div.style.background = log.isCorrect ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)';
        div.style.borderRadius = '4px';
        div.style.textAlign = 'left';
        div.innerHTML = `<strong>Q${idx+1}:</strong> ${log.isCorrect ? '✅' : '❌'} ${log.q}`;
        breakdownEl.appendChild(div);
    });
    
    showScreen('results-screen');
}

function retryQuiz() {
    startQuiz(currentQuiz.difficulty);
}

// ─── PROGRESS & XP SYSTEM ───
function addXP(amount) {
    userProgress.xp += amount;
    checkLevelUp();
    saveProgress();
    updateWelcomeUI();
}

function checkLevelUp() {
    let currentRankIndex = 0;
    for (let i = 0; i < RANKS.length; i++) {
        if (userProgress.xp >= RANKS[i].xp) {
            currentRankIndex = i;
        } else {
            break;
        }
    }
    
    let newLevel = currentRankIndex + 1;
    if (newLevel > userProgress.level) {
        userProgress.level = newLevel;
        showLevelUpToast(RANKS[currentRankIndex].name);
    }
}

function showLevelUpToast(rankName) {
    document.getElementById('toast-rank-name').textContent = rankName;
    const toast = document.getElementById('level-up-toast');
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

function saveProgress() {
    localStorage.setItem('climateProgress', JSON.stringify(userProgress));
}

function loadProgress() {
    const saved = localStorage.getItem('climateProgress');
    if (saved) {
        userProgress = JSON.parse(saved);
        // Ensure object structure exists
        if (!userProgress.topics) userProgress.topics = {};
    }
}

function resetProgress() {
    if (confirm("WARNING: This will erase all your climate training data. Are you sure?")) {
        localStorage.removeItem('climateProgress');
        location.reload();
    }
}

function updateWelcomeUI() {
    const rankObj = RANKS[Math.min(userProgress.level - 1, RANKS.length - 1)];
    document.getElementById('player-rank').textContent = rankObj.name;
    document.getElementById('player-xp').textContent = `${userProgress.xp} XP`;
}

function updateProgressScreen() {
    const rankObj = RANKS[Math.min(userProgress.level - 1, RANKS.length - 1)];
    let nextRank = RANKS[userProgress.level];
    
    document.getElementById('progress-level').textContent = userProgress.level;
    document.getElementById('progress-rank-name').textContent = rankObj.name;
    
    if (nextRank) {
        const xpNeeded = nextRank.xp - rankObj.xp;
        const xpIntoLevel = userProgress.xp - rankObj.xp;
        const percent = Math.min(100, Math.round((xpIntoLevel / xpNeeded) * 100));
        
        document.getElementById('progress-xp-fill').style.width = `${percent}%`;
        document.getElementById('progress-xp-text').textContent = `${userProgress.xp} / ${nextRank.xp} XP to next rank`;
    } else {
        document.getElementById('progress-xp-fill').style.width = `100%`;
        document.getElementById('progress-xp-text').textContent = `${userProgress.xp} XP (Max Rank Reached!)`;
    }
    
    document.getElementById('p-total-answered').textContent = userProgress.totalAnswered;
    document.getElementById('p-total-correct').textContent = userProgress.totalCorrect;
    document.getElementById('p-best-streak').textContent = userProgress.bestStreak;
    
    const topicsContainer = document.getElementById('progress-topics');
    topicsContainer.innerHTML = '';
    
    TOPICS.forEach(topic => {
        let mastery = userProgress.topics[topic.id] || { answered: 0, correct: 0 };
        let percent = mastery.answered > 0 ? Math.round((mastery.correct / mastery.answered) * 100) : 0;
        
        const row = document.createElement('div');
        row.className = 'p-topic-row';
        row.innerHTML = `
            <div class="p-topic-icon">${topic.icon}</div>
            <div class="p-topic-info">
                <div class="p-topic-name">${topic.name}</div>
                <div class="p-topic-bar-bg">
                    <div class="p-topic-bar-fill" style="width: ${percent}%"></div>
                </div>
            </div>
            <div class="p-topic-score">${percent}%</div>
        `;
        topicsContainer.appendChild(row);
    });
}

// ─── VISUALS: PARTICLE BACKGROUND ───
function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    
    let width, height;
    let particles = [];
    
    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    
    window.addEventListener('resize', resize);
    resize();
    
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 3 + 1;
            this.speedY = -(Math.random() * 0.5 + 0.1);
            this.speedX = (Math.random() - 0.5) * 0.3;
            // Earthy, green/blue colors
            const colors = ['rgba(16, 185, 129, 0.4)', 'rgba(14, 165, 233, 0.3)', 'rgba(245, 158, 11, 0.2)'];
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }
        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            if (this.y < -10) {
                this.y = height + 10;
                this.x = Math.random() * width;
            }
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
    }
    
    // Create particles
    const particleCount = Math.min(window.innerWidth / 10, 100);
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }
    
    animate();
}
