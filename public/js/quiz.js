(() => {
  'use strict';

  // Each category has ten questions at every difficulty level.
  const bank = {
    'General Knowledge': {
      Easy: [
        ['Which planet is known as the Red Planet?', ['Venus', 'Mars', 'Jupiter', 'Mercury'], 1],
        ['How many days are there in a leap year?', ['364', '365', '366', '367'], 2],
        ['What is the capital of Japan?', ['Seoul', 'Beijing', 'Tokyo', 'Bangkok'], 2],
        ['Which animal is the largest mammal?', ['African elephant', 'Blue whale', 'Giraffe', 'Hippopotamus'], 1],
        ['How many sides does a hexagon have?', ['Five', 'Six', 'Seven', 'Eight'], 1],
        ['Which ocean is the largest?', ['Atlantic', 'Indian', 'Arctic', 'Pacific'], 3],
        ['What is the freezing point of water in Celsius?', ['0°', '10°', '32°', '100°'], 0],
        ['Which language is primarily spoken in Brazil?', ['Spanish', 'Portuguese', 'French', 'Italian'], 1],
        ['How many colors are traditionally in a rainbow?', ['Five', 'Six', 'Seven', 'Eight'], 2],
        ['Which instrument has keys, pedals, and strings?', ['Flute', 'Piano', 'Drum', 'Trumpet'], 1]
      ],
      Medium: [
        ['Which country gifted the Statue of Liberty to the United States?', ['France', 'Spain', 'Italy', 'Canada'], 0],
        ['What is the smallest country in the world by area?', ['Monaco', 'Vatican City', 'San Marino', 'Liechtenstein'], 1],
        ['In which year did the first modern Olympic Games take place?', ['1888', '1896', '1900', '1904'], 1],
        ['Which river flows through the city of Budapest?', ['Rhine', 'Danube', 'Seine', 'Thames'], 1],
        ['Who wrote the novel “1984”?', ['Aldous Huxley', 'George Orwell', 'Ray Bradbury', 'H. G. Wells'], 1],
        ['What is the currency of South Korea?', ['Yen', 'Won', 'Yuan', 'Baht'], 1],
        ['Which mountain range separates Europe and Asia?', ['Alps', 'Andes', 'Ural Mountains', 'Carpathians'], 2],
        ['What is the hardest naturally occurring substance?', ['Quartz', 'Diamond', 'Graphite', 'Topaz'], 1],
        ['Which artist painted “The Starry Night”?', ['Claude Monet', 'Vincent van Gogh', 'Pablo Picasso', 'Salvador Dalí'], 1],
        ['What is the largest hot desert on Earth?', ['Gobi', 'Sahara', 'Arabian', 'Kalahari'], 1]
      ],
      Hard: [
        ['Which treaty formally ended the state of war between Germany and the Allied Powers after World War I?', ['Treaty of Utrecht', 'Treaty of Versailles', 'Treaty of Paris', 'Treaty of Tordesillas'], 1],
        ['What is the capital of Bhutan?', ['Thimphu', 'Paro', 'Kathmandu', 'Dhaka'], 0],
        ['Which ancient civilization developed cuneiform writing?', ['Phoenicians', 'Sumerians', 'Minoans', 'Hittites'], 1],
        ['Who was the first woman to win a Nobel Prize?', ['Ada Lovelace', 'Marie Curie', 'Bertha von Suttner', 'Dorothy Hodgkin'], 1],
        ['Which strait separates Asia and North America?', ['Bering Strait', 'Strait of Malacca', 'Davis Strait', 'Bosporus'], 0],
        ['The Rosetta Stone helped scholars decipher which writing system?', ['Linear B', 'Egyptian hieroglyphs', 'Cuneiform', 'Runes'], 1],
        ['Which composer wrote “The Four Seasons”?', ['Johann Sebastian Bach', 'Antonio Vivaldi', 'Wolfgang Amadeus Mozart', 'Joseph Haydn'], 1],
        ['What is the longest river in Europe?', ['Danube', 'Volga', 'Dnieper', 'Don'], 1],
        ['Which empire built the city of Petra?', ['Roman', 'Nabataean', 'Byzantine', 'Persian'], 1],
        ['Which country was formerly known as Abyssinia?', ['Eritrea', 'Ethiopia', 'Sudan', 'Somalia'], 1]
      ]
    },
    Science: {
      Easy: [
        ['What gas do plants absorb from the air?', ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'], 1],
        ['Which part of a plant usually absorbs water from soil?', ['Flower', 'Leaf', 'Root', 'Stem'], 2],
        ['How many legs does an insect have?', ['Four', 'Six', 'Eight', 'Ten'], 1],
        ['What force pulls objects toward Earth?', ['Magnetism', 'Friction', 'Gravity', 'Electricity'], 2],
        ['Which organ pumps blood around the body?', ['Lungs', 'Brain', 'Heart', 'Liver'], 2],
        ['At what temperature does water boil at sea level?', ['50°C', '75°C', '100°C', '125°C'], 2],
        ['Which star is closest to Earth?', ['Sirius', 'The Sun', 'Polaris', 'Proxima Centauri'], 1],
        ['What is H₂O commonly called?', ['Hydrogen', 'Salt', 'Water', 'Oxygen'], 2],
        ['Which sense organ is used for hearing?', ['Eye', 'Ear', 'Nose', 'Tongue'], 1],
        ['What do bees collect from flowers to make honey?', ['Nectar', 'Sap', 'Dew', 'Pollen only'], 0]
      ],
      Medium: [
        ['What is the chemical symbol for sodium?', ['So', 'S', 'Na', 'Sd'], 2],
        ['Which blood cells help the body fight infections?', ['Red blood cells', 'White blood cells', 'Platelets', 'Plasma cells'], 1],
        ['What is the nearest major galaxy to the Milky Way?', ['Andromeda Galaxy', 'Whirlpool Galaxy', 'Sombrero Galaxy', 'Pinwheel Galaxy'], 0],
        ['Which layer of Earth lies directly beneath the crust?', ['Inner core', 'Outer core', 'Mantle', 'Atmosphere'], 2],
        ['What is the pH of a neutral solution at room temperature?', ['0', '5', '7', '14'], 2],
        ['Which vitamin can the body produce with help from sunlight?', ['Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin K'], 2],
        ['What is the basic unit of heredity?', ['Cell', 'Gene', 'Tissue', 'Organ'], 1],
        ['Which planet has the most prominent ring system?', ['Mars', 'Saturn', 'Earth', 'Neptune'], 1],
        ['What type of rock forms when magma cools?', ['Sedimentary', 'Metamorphic', 'Igneous', 'Limestone'], 2],
        ['Which scientist proposed the three laws of motion?', ['Galileo Galilei', 'Isaac Newton', 'Albert Einstein', 'Niels Bohr'], 1]
      ],
      Hard: [
        ['What is the SI unit of electric capacitance?', ['Ohm', 'Farad', 'Tesla', 'Weber'], 1],
        ['Which particle carries the strong nuclear force?', ['Photon', 'Gluon', 'W boson', 'Neutrino'], 1],
        ['What is the approximate speed of light in a vacuum?', ['3 × 10⁶ m/s', '3 × 10⁸ m/s', '3 × 10¹⁰ m/s', '3 × 10¹² m/s'], 1],
        ['Which element has atomic number 74?', ['Tungsten', 'Rhenium', 'Osmium', 'Tantalum'], 0],
        ['What is the main molecule that stores genetic information?', ['RNA', 'DNA', 'ATP', 'Protein'], 1],
        ['Which law states that entropy in an isolated system tends to increase?', ['First law of thermodynamics', 'Second law of thermodynamics', 'Hooke’s law', 'Ohm’s law'], 1],
        ['What is the name of the boundary around a black hole beyond which light cannot escape?', ['Accretion disk', 'Event horizon', 'Singularity', 'Photon sphere'], 1],
        ['Which part of the brain regulates balance and coordination?', ['Cerebellum', 'Amygdala', 'Hippocampus', 'Medulla'], 0],
        ['What is the approximate pH of human blood?', ['6.0', '7.4', '8.2', '9.0'], 1],
        ['Which isotope is commonly used to date once-living materials?', ['Carbon-12', 'Carbon-14', 'Uranium-238', 'Potassium-40'], 1]
      ]
    },
    Technology: {
      Easy: [
        ['What does “www” stand for in a web address?', ['World Wide Web', 'Wide World Web', 'Web World Window', 'World Web Wire'], 0],
        ['Which device is mainly used to move a pointer on a desktop computer?', ['Scanner', 'Mouse', 'Router', 'Speaker'], 1],
        ['What does a keyboard use to enter text?', ['Pixels', 'Keys', 'Lenses', 'Cables'], 1],
        ['Which of these is an example of an operating system?', ['Windows', 'Google Search', 'HDMI', 'Bluetooth'], 0],
        ['What does a printer produce?', ['Sound', 'Printed pages', 'Internet access', 'Power'], 1],
        ['Which device stores files and plugs into a USB port?', ['Flash drive', 'Webcam', 'Microphone', 'Monitor'], 0],
        ['What is the main purpose of a web browser?', ['Edit photos', 'Open and view websites', 'Charge a device', 'Print documents'], 1],
        ['What does Wi-Fi let devices do?', ['Connect wirelessly to a network', 'Increase screen brightness', 'Store more files', 'Cool a processor'], 0],
        ['Which component displays images from a computer?', ['Monitor', 'Keyboard', 'Microphone', 'Power supply'], 0],
        ['Which is a strong password practice?', ['Use your name', 'Reuse one password everywhere', 'Use a long unique password', 'Share it with friends'], 2]
      ],
      Medium: [
        ['What does CPU stand for?', ['Central Processing Unit', 'Computer Power Utility', 'Core Program Upload', 'Central Peripheral Unit'], 0],
        ['Which language is commonly used to style web pages?', ['HTML', 'CSS', 'SQL', 'Bash'], 1],
        ['What does HTTPS add to HTTP?', ['Image compression', 'Encrypted communication', 'More storage', 'Faster typing'], 1],
        ['Which number system do computers fundamentally use?', ['Decimal', 'Binary', 'Roman', 'Hexadecimal only'], 1],
        ['What is phishing?', ['A type of printer', 'A deceptive attempt to steal information', 'A file compression method', 'A programming language'], 1],
        ['What is cloud computing?', ['Running programs only offline', 'Using remote internet servers for computing services', 'A weather app feature', 'Connecting two keyboards'], 1],
        ['Which protocol is commonly used to send email between servers?', ['SMTP', 'FTP', 'SSH', 'DHCP'], 0],
        ['What does RAM do while a computer is running?', ['Provides short-term working memory', 'Stores files permanently', 'Connects to Wi-Fi', 'Displays graphics'], 0],
        ['What is an algorithm?', ['A step-by-step procedure for solving a problem', 'A type of monitor', 'A computer virus', 'A storage connector'], 0],
        ['Which file extension is commonly used for JavaScript files?', ['.java', '.js', '.json', '.jsx'], 1]
      ],
      Hard: [
        ['What is the time complexity of binary search on a sorted array?', ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], 1],
        ['Which HTTP status code means “Not Found”?', ['200', '301', '404', '500'], 2],
        ['What does ACID describe in database transactions?', ['Atomicity, Consistency, Isolation, Durability', 'Access, Control, Integrity, Data', 'Async, Cache, Index, Delete', 'Application, Client, Internet, Domain'], 0],
        ['Which data structure uses last-in, first-out order?', ['Queue', 'Stack', 'Tree', 'Graph'], 1],
        ['What is the purpose of a cryptographic hash function?', ['Encrypt data so it can always be decrypted', 'Map data to a fixed-size digest', 'Compress video frames', 'Assign IP addresses'], 1],
        ['In networking, what does DNS primarily translate?', ['Domain names to IP addresses', 'Passwords to usernames', 'Files to folders', 'HTTP to HTML'], 0],
        ['Which Git command creates a new branch and switches to it?', ['git merge', 'git checkout -b', 'git stash', 'git fetch'], 1],
        ['What does “idempotent” mean for an operation?', ['It can only run once', 'Repeating it has the same effect as running it once', 'It always deletes data', 'It requires an internet connection'], 1],
        ['Which SQL clause filters groups after aggregation?', ['WHERE', 'ORDER BY', 'HAVING', 'LIMIT'], 2],
        ['What is a race condition?', ['A CPU overheating event', 'A result that depends on the timing of concurrent operations', 'A failed DNS lookup', 'An encryption algorithm'], 1]
      ]
    }
  };

  const screens = {
    start: document.getElementById('start-screen'),
    quiz: document.getElementById('quiz-screen'),
    results: document.getElementById('results-screen')
  };
  const form = document.getElementById('setup-form');
  const optionList = document.getElementById('options-list');
  const progress = document.querySelector('.progress-track');
  let questions = [];
  let answers = [];
  let locked = [];
  let current = 0;
  let seconds = 15;
  let timerId = null;
  let player = '';
  let category = '';
  let difficulty = '';

  function shuffle(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showScreen(screen) {
    Object.values(screens).forEach((item) => { item.hidden = item !== screen; });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startQuiz(event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    player = document.getElementById('player-name').value.trim();
    if (!player) return document.getElementById('player-name').focus();
    category = document.getElementById('category').value;
    difficulty = form.elements.difficulty.value;
    questions = shuffle(bank[category][difficulty]).map((entry) => ({ text: entry[0], options: entry[1], correct: entry[2] }));
    answers = Array(questions.length).fill(null);
    locked = Array(questions.length).fill(false);
    current = 0;
    document.getElementById('quiz-category').textContent = category.toUpperCase();
    document.getElementById('difficulty-pill').textContent = difficulty;
    document.getElementById('player-label').textContent = player;
    document.getElementById('player-initial').textContent = player.slice(0, 1).toUpperCase();
    showScreen(screens.quiz);
    renderQuestion();
  }

  function stopTimer() {
    if (timerId !== null) window.clearInterval(timerId);
    timerId = null;
  }

  function beginTimer() {
    stopTimer();
    seconds = 15;
    updateTimer();
    timerId = window.setInterval(() => {
      seconds -= 1;
      updateTimer();
      if (seconds <= 0) {
        stopTimer();
        if (answers[current] === null) answers[current] = -1;
        locked[current] = true;
        advance();
      }
    }, 1000);
  }

  function updateTimer() {
    const timer = document.getElementById('timer-value');
    timer.textContent = `${seconds}s`;
    timer.classList.toggle('is-urgent', seconds <= 5);
  }

  function renderQuestion() {
    const question = questions[current];
    document.getElementById('question-count').textContent = `Question ${current + 1} of ${questions.length}`;
    document.getElementById('question-title').textContent = question.text;
    document.getElementById('previous-button').disabled = current === 0;
    document.getElementById('next-button').innerHTML = current === questions.length - 1 ? 'Finish <span aria-hidden="true">✓</span>' : 'Next <span aria-hidden="true">→</span>';
    progress.setAttribute('aria-valuenow', String(current + 1));
    document.getElementById('progress-fill').style.width = `${((current + 1) / questions.length) * 100}%`;
    document.getElementById('answer-hint').textContent = answers[current] === null ? 'Select one answer to continue.' : answers[current] === -1 ? 'Time ran out for this question.' : 'Answer saved. You can change it before moving on.';
    optionList.replaceChildren();
    question.options.forEach((label, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `answer-option${answers[current] === index ? ' is-selected' : ''}`;
      button.setAttribute('aria-pressed', String(answers[current] === index));
      button.disabled = locked[current];
      const letter = document.createElement('span');
      letter.className = 'option-letter';
      letter.textContent = String.fromCharCode(65 + index);
      const text = document.createElement('span');
      text.textContent = label;
      button.append(letter, text);
      button.addEventListener('click', () => selectAnswer(index));
      optionList.append(button);
    });
    beginTimer();
  }

  function selectAnswer(index) {
    if (locked[current]) return;
    answers[current] = index;
    optionList.querySelectorAll('.answer-option').forEach((button, optionIndex) => {
      const selected = optionIndex === index;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    document.getElementById('answer-hint').textContent = 'Answer selected. Next will submit it.';
  }

  function advance() {
    stopTimer();
    if (answers[current] === null) answers[current] = -1;
    locked[current] = true;
    if (current === questions.length - 1) return renderResults();
    current += 1;
    renderQuestion();
  }

  function previous() {
    if (current <= 0) return;
    stopTimer();
    current -= 1;
    renderQuestion();
  }

  function renderResults() {
    stopTimer();
    const correct = answers.reduce((total, answer, index) => total + (answer === questions[index].correct ? 1 : 0), 0);
    const wrong = questions.length - correct;
    const percentage = Math.round((correct / questions.length) * 100);
    document.getElementById('results-intro').textContent = `${player}, here’s how you did in ${category}.`;
    document.getElementById('score-value').textContent = `${correct}/${questions.length}`;
    document.getElementById('percentage-value').textContent = `${percentage}%`;
    document.getElementById('correct-count').textContent = String(correct);
    document.getElementById('wrong-count').textContent = String(wrong);
    const performance = document.getElementById('performance-message');
    performance.textContent = percentage >= 60 ? 'PASS — Great work! Keep that curiosity going.' : 'TRY AGAIN — Every round is a chance to improve.';
    performance.classList.toggle('is-pass', percentage >= 60);
    document.getElementById('review-summary').textContent = `${correct} correct · ${wrong} incorrect`;
    const review = document.getElementById('review-list');
    review.replaceChildren();
    questions.forEach((question, index) => {
      const selected = answers[index];
      const isCorrect = selected === question.correct;
      const item = document.createElement('article');
      item.className = 'review-item';
      const top = document.createElement('div');
      top.className = 'review-item-top';
      const mark = document.createElement('span');
      mark.className = `review-mark ${isCorrect ? 'correct' : 'incorrect'}`;
      mark.textContent = isCorrect ? '✓' : '×';
      const title = document.createElement('span');
      title.textContent = `${index + 1}. ${question.text}`;
      top.append(mark, title);
      const answer = document.createElement('p');
      answer.className = 'review-answer';
      const chosen = selected === null || selected === -1 ? 'No answer (time ran out)' : question.options[selected];
      answer.append(document.createTextNode('Your answer: '));
      const chosenValue = document.createElement('strong');
      chosenValue.textContent = chosen;
      answer.append(chosenValue, document.createTextNode(' · Correct answer: '));
      const correctValue = document.createElement('strong');
      correctValue.textContent = question.options[question.correct];
      answer.append(correctValue);
      item.append(top, answer);
      review.append(item);
    });
    showScreen(screens.results);
  }

  function restart() {
    stopTimer();
    form.reset();
    document.getElementById('player-name').value = player;
    document.getElementById('category').value = category;
    const difficultyOption = form.querySelector(`input[name="difficulty"][value="${CSS.escape(difficulty)}"]`);
    if (difficultyOption) difficultyOption.checked = true;
    questions = [];
    answers = [];
    locked = [];
    current = 0;
    showScreen(screens.start);
    document.getElementById('player-name').focus();
  }

  form.addEventListener('submit', startQuiz);
  document.getElementById('next-button').addEventListener('click', advance);
  document.getElementById('previous-button').addEventListener('click', previous);
  document.getElementById('restart-button').addEventListener('click', restart);
})();
