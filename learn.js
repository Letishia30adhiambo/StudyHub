
const lessons = {
  web: {
    category: "TECHNOLOGY",
    title: "Introduction to Web Development",
    description: "Learn how websites are created using HTML, CSS and JavaScript.",
    content: `
      <h3>📘 Lesson 1: The three building blocks</h3>
      <div class="lesson-item">
        <h4>🧱 HTML — Structure</h4>
        <p>HTML creates webpage content, headings, paragraphs, links and images.</p>
      </div>
      <div class="lesson-item">
        <h4>🎨 CSS — Design</h4>
        <p>CSS controls colors, layouts, spacing and fonts.</p>
      </div>
      <div class="lesson-item">
        <h4>⚡ JavaScript — Interaction</h4>
        <p>JavaScript makes webpages interactive.</p>
      </div>
      <div class="code-example">
        <h4>Your first HTML heading</h4>
        <pre><code>&lt;h1&gt;Hello, learner!&lt;/h1&gt;</code></pre>
      </div>`
  },

  science: {
    category: "SCIENCE",
    title: "Discovering Science",
    description: "Explore science and understand the world around us.",
    content: `
      <h3>🔬 Lesson 1: Scientific discovery</h3>
      <div class="lesson-item"><h4>🔎 Observation</h4><p>Observation means carefully noticing and describing things.</p></div>
      <div class="lesson-item"><h4>🧪 Experiments</h4><p>Experiments help us investigate questions and test ideas.</p></div>
      <div class="lesson-item"><h4>📊 Conclusions</h4><p>Conclusions explain what we learn from our results.</p></div>`
  },

  math: {
    category: "MATHEMATICS",
    title: "Mathematics Essentials",
    description: "Strengthen your mathematical thinking and problem-solving skills.",
    content: `
      <h3>📐 Lesson 1: Algebra basics</h3>
      <div class="lesson-item"><h4>🔢 Variables</h4><p>A variable is a symbol that represents a number, such as x or y.</p></div>
      <div class="lesson-item"><h4>➕ Expressions</h4><p>Expressions combine numbers, variables and mathematical operations.</p></div>
      <div class="lesson-item"><h4>📝 Example</h4><p>If x = 4, then 2x + 3 = 2(4) + 3 = 11.</p></div>`
  },

  business: {
    category: "BUSINESS",
    title: "Introduction to Entrepreneurship",
    description: "Learn how ideas can become projects, businesses and solutions.",
    content: `
      <h3>💼 Lesson 1: Entrepreneurship</h3>
      <div class="lesson-item"><h4>💡 Business ideas</h4><p>Entrepreneurs identify needs and think of ways to solve problems.</p></div>
      <div class="lesson-item"><h4>🎯 Customers</h4><p>Customers are people who use or purchase products and services.</p></div>
      <div class="lesson-item"><h4>📈 Planning</h4><p>A plan helps organize goals, resources and actions.</p></div>`
  },

  design: {
    category: "CREATIVITY",
    title: "Introduction to Graphic Design",
    description: "Discover visual creativity, colors, shapes and design principles.",
    content: `
      <h3>🎨 Lesson 1: Design fundamentals</h3>
      <div class="lesson-item"><h4>🌈 Color</h4><p>Colors help communicate ideas and create visual harmony.</p></div>
      <div class="lesson-item"><h4>📏 Layout</h4><p>A layout organizes text, images and other elements.</p></div>
      <div class="lesson-item"><h4>🔤 Typography</h4><p>Typography is the art of arranging text clearly and attractively.</p></div>`
  },

  english: {
    category: "LANGUAGES",
    title: "English Communication Skills",
    description: "Improve your writing, vocabulary, grammar and communication.",
    content: `
      <h3>📝 Lesson 1: Communication basics</h3>
      <div class="lesson-item"><h4>📖 Vocabulary</h4><p>Learning words helps you express your thoughts clearly.</p></div>
      <div class="lesson-item"><h4>✍️ Grammar</h4><p>Grammar helps us organize words into meaningful sentences.</p></div>
      <div class="lesson-item"><h4>💬 Communication</h4><p>Good communication involves listening and expressing ideas clearly.</p></div>`
  }
};

const quizBanks = {
  web: [
    { question: "Which language structures webpage content?", options: ["CSS", "HTML", "JavaScript"], answer: 1 },
    { question: "Which language styles a webpage?", options: ["CSS", "HTML", "SQL"], answer: 0 },
    { question: "Which language makes websites interactive?", options: ["JavaScript", "HTML", "CSS"], answer: 0 },
    { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language"], answer: 0 },
    { question: "Which tag creates a large main heading?", options: ["<h6>", "<h1>", "<p>"], answer: 1 },
    { question: "Which HTML tag creates a paragraph?", options: ["<head>", "<img>", "<p>"], answer: 2 },
    { question: "Which tag creates a link?", options: ["<a>", "<linktext>", "<href>"], answer: 0 },
    { question: "Which file usually contains CSS styles?", options: ["style.css", "index.png", "script.doc"], answer: 0 },
    { question: "Which tag displays an image?", options: ["<picturetext>", "<img>", "<imagefile>"], answer: 1 },
    { question: "Which symbol is used to select an ID in CSS?", options: [".", "#", "*"], answer: 1 }
  ],

  science: [
    { question: "What do plants need to make food?", options: ["Sunlight", "Plastic", "Sand only"], answer: 0 },
    { question: "Which organ pumps blood around the body?", options: ["Lungs", "Heart", "Stomach"], answer: 1 },
    { question: "What is the chemical formula for water?", options: ["CO2", "O2", "H2O"], answer: 2 },
    { question: "Which planet is known as the Red Planet?", options: ["Mars", "Earth", "Venus"], answer: 0 },
    { question: "What is Earth's main source of energy?", options: ["The Moon", "The Sun", "The ocean"], answer: 1 },
    { question: "Which gas do humans need to breathe?", options: ["Oxygen", "Helium", "Hydrogen"], answer: 0 },
    { question: "What force pulls objects toward Earth?", options: ["Magnetism only", "Gravity", "Friction"], answer: 1 },
    { question: "Which state of matter has a fixed shape?", options: ["Gas", "Liquid", "Solid"], answer: 2 },
    { question: "Which part of a plant absorbs water?", options: ["Roots", "Flowers", "Fruits"], answer: 0 },
    { question: "What is the center of an atom called?", options: ["Shell", "Nucleus", "Cell"], answer: 1 }
  ],

  math: [
    { question: "What is 12 × 5?", options: ["50", "60", "55"], answer: 1 },
    { question: "If x = 4, what is x + 6?", options: ["10", "24", "2"], answer: 0 },
    { question: "What is the square of 7?", options: ["14", "49", "42"], answer: 1 },
    { question: "What is 100 ÷ 4?", options: ["20", "40", "25"], answer: 2 },
    { question: "How many degrees are in a right angle?", options: ["45°", "90°", "180°"], answer: 1 },
    { question: "What is 15 + 27?", options: ["32", "42", "52"], answer: 1 },
    { question: "What is 9 × 8?", options: ["72", "81", "64"], answer: 0 },
    { question: "What is 3/4 expressed as a percentage?", options: ["25%", "50%", "75%"], answer: 2 },
    { question: "What is the perimeter of a square with side 5 cm?", options: ["10 cm", "20 cm", "25 cm"], answer: 1 },
    { question: "Solve: 2x = 18", options: ["x = 8", "x = 9", "x = 16"], answer: 1 }
  ],

  business: [
    { question: "Who is an entrepreneur?", options: ["Someone who starts a business", "Someone who avoids ideas", "Someone who never plans"], answer: 0 },
    { question: "Why do businesses study customers?", options: ["Ignore their needs", "Understand their needs", "Stop selling"], answer: 1 },
    { question: "What is profit?", options: ["Money lost", "All expenses", "Revenue minus costs"], answer: 2 },
    { question: "What helps organize business goals?", options: ["A business plan", "Random guesses", "An empty page"], answer: 0 },
    { question: "What is advertising used for?", options: ["Hiding products", "Promoting products", "Closing every business"], answer: 1 },
    { question: "What is a customer?", options: ["A person who buys or uses a service", "A type of machine", "A business expense only"], answer: 0 },
    { question: "Which is an example of a business resource?", options: ["Equipment", "Nothing", "Only dreams"], answer: 0 },
    { question: "What does budgeting help with?", options: ["Managing money", "Avoiding records", "Increasing confusion"], answer: 0 },
    { question: "What is marketing?", options: ["Promoting and connecting products to customers", "Making products disappear", "Only counting money"], answer: 0 },
    { question: "Why is customer feedback useful?", options: ["It helps improve products", "It should always be ignored", "It stops learning"], answer: 0 }
  ],

  design: [
    { question: "What is typography?", options: ["Arranging text", "Growing plants", "Measuring weight"], answer: 0 },
    { question: "Which are traditional primary paint colors?", options: ["Green, purple, orange", "Black, white, grey", "Red, yellow, blue"], answer: 2 },
    { question: "What is a logo?", options: ["A brand symbol or design", "A paragraph", "A calculator"], answer: 0 },
    { question: "What helps make text easy to read?", options: ["Tiny letters", "Good contrast", "Random spacing"], answer: 1 },
    { question: "What is the purpose of a layout?", options: ["Organize design elements", "Delete colors", "Hide headings"], answer: 0 },
    { question: "What are complementary colors?", options: ["Colors opposite on the color wheel", "Always the same color", "Only shades of grey"], answer: 0 },
    { question: "What does alignment help create?", options: ["Order and structure", "Random placement", "Unreadable text"], answer: 0 },
    { question: "Which is a raster image format?", options: ["JPG", "HTML", "CSS"], answer: 0 },
    { question: "What is whitespace in design?", options: ["Empty space around elements", "A white font only", "A type of keyboard"], answer: 0 },
    { question: "What does a design hierarchy guide?", options: ["The viewer's attention", "File deletion", "Internet speed"], answer: 0 }
  ],

  english: [
    { question: "Which sentence is correct?", options: ["She go to school.", "She goes to school.", "She going school."], answer: 1 },
    { question: "What is the opposite of ancient?", options: ["Old", "Historic", "Modern"], answer: 2 },
    { question: "Which word is a noun?", options: ["Beautiful", "Teacher", "Quickly"], answer: 1 },
    { question: "What is a synonym for happy?", options: ["Joyful", "Angry", "Tired"], answer: 0 },
    { question: "Choose the correct spelling:", options: ["Becaus", "Because", "Beacause"], answer: 1 },
    { question: "What is the past tense of go?", options: ["Goed", "Went", "Going"], answer: 1 },
    { question: "Which is a pronoun?", options: ["They", "Table", "Run"], answer: 0 },
    { question: "Choose the correct word: I ___ a book.", options: ["reads", "reading", "read"], answer: 2 },
    { question: "What is an antonym?", options: ["A word with opposite meaning", "A word with same meaning", "A punctuation mark"], answer: 0 },
    { question: "Which punctuation ends a question?", options: [".", "?", ","], answer: 1 }
  ]
};

// Page elements
const tabs = document.querySelectorAll(".learning-tab");
const category = document.getElementById("lessonCategory");
const title = document.getElementById("lessonTitle");
const description = document.getElementById("lessonDescription");
const content = document.getElementById("lessonContent");

let activeCourse = "web";

// Switch lessons and quizzes
function loadLesson(course) {
  if (!lessons[course]) return;

  activeCourse = course;
  category.textContent = lessons[course].category;
  title.textContent = lessons[course].title;
  description.textContent = lessons[course].description;

  content.innerHTML = `
    ${lessons[course].content}
    <div class="practice-box" id="practiceBox"></div>
  `;

  tabs.forEach(tab => {
    tab.classList.toggle("active", tab.dataset.course === course);
  });

  startQuiz(course);
}

// Quiz engine
function startQuiz(course) {
  const box = document.getElementById("practiceBox");
  const questions = quizBanks[course];
  let index = 0;
  let score = 0;
  let answered = false;

  function renderQuestion() {
    answered = false;
    const q = questions[index];

    box.innerHTML = `
      <h3>🧠 Quick Practice</h3>
      <p class="quiz-progress">Question ${index + 1} of ${questions.length}</p>
      <h4 class="quiz-question">${q.question}</h4>
      <div class="quiz-options"></div>
      <p class="quiz-feedback"></p>
      <button class="primary-btn next-question" disabled>
        ${index === questions.length - 1 ? "Finish Quiz" : "Next Question →"}
      </button>
      <p class="quiz-score">⭐ Score: ${score}</p>
    `;

    const optionsBox = box.querySelector(".quiz-options");
    const feedback = box.querySelector(".quiz-feedback");
    const next = box.querySelector(".next-question");
    const scoreText = box.querySelector(".quiz-score");

    q.options.forEach((answer, i) => {
      const btn = document.createElement("button");
      btn.className = "quiz-option";
      btn.textContent = answer;

      btn.onclick = () => {
        if (answered) return;
        answered = true;

        const buttons = optionsBox.querySelectorAll(".quiz-option");
        buttons.forEach(b => b.disabled = true);

        if (i === q.answer) {
          btn.classList.add("correct");
          feedback.textContent = "🎉 Correct! Great job!";
          score++;
        } else {
          btn.classList.add("incorrect");
          buttons[q.answer].classList.add("correct");
          feedback.textContent = "💡 Not quite! The green answer is correct.";
        }

        scoreText.textContent = `⭐ Score: ${score}`;
        next.disabled = false;
      };

      optionsBox.appendChild(btn);
    });

    next.onclick = () => {
      if (!answered) return;

      index++;

      if (index >= questions.length) {
        showResults();
      } else {
        renderQuestion();
      }
    };
  }

  function showResults() {
    const percentage = Math.round(score / questions.length * 100);

    let message = "Keep practicing! You are improving.";
    if (percentage === 100) message = "Perfect score! Amazing work! 🏆";
    else if (percentage >= 70) message = "Excellent work! You know this topic well! 🌟";
    else if (percentage >= 50) message = "Good effort! Keep learning! 💪";

    box.innerHTML = `
      <h2>🏆 Quiz Complete!</h2>
      <p>You scored <strong>${score} out of ${questions.length}</strong></p>
      <h3>${percentage}%</h3>
      <p>${message}</p>
      <button class="primary-btn restart-quiz">🔄 Try Again</button>
    `;

    box.querySelector(".restart-quiz").onclick = () => startQuiz(course);
  }

  renderQuestion();
}

// Course tabs
tabs.forEach(tab => {
  tab.onclick = () => loadLesson(tab.dataset.course);
});

// Load course from URL, e.g. learn.html?course=science
const params = new URLSearchParams(window.location.search);
const selectedCourse = params.get("course");

loadLesson(lessons[selectedCourse] ? selectedCourse : "web");
