
/* ByteWise — small, framework-free interactions for a student portfolio project. */

const roleData = [
  {
    id: 'software', title: 'Software Developer', icon: '⌘', level: 'Core programming', count: '06 TOPICS',
    description: 'Build a strong base in programming, problem-solving, and computer science fundamentals. This path is a good starting point for general software engineering roles.',
    skills: ['One programming language', 'Data structures', 'Algorithms', 'OOP concepts', 'DBMS & SQL', 'Operating systems'],
    rounds: ['Online coding or aptitude assessment', 'Data structures and problem-solving round', 'Core CS concepts and project discussion', 'Behavioural or HR conversation'],
    questions: [
      ['Programming', 'What is the difference between a compiler and an interpreter?'],
      ['Data structures', 'When would you use a stack instead of a queue?'],
      ['OOP', 'Explain the four main principles of object-oriented programming.']
    ],
    practice: [
      {q:'What is the difference between an array and a linked list?', level:'Beginner', category:'DATA STRUCTURES', answer:'An array stores elements in contiguous memory and usually gives fast index-based access. A linked list stores elements as nodes connected by links, which makes insertions and deletions easier at a known position but access requires traversal.', hint:'Compare memory layout, access time, and insertion or deletion.'},
      {q:'What is the time complexity of binary search, and why?', level:'Beginner', category:'ALGORITHMS', answer:'Binary search takes O(log n) time on sorted data because each comparison removes roughly half of the remaining search space. It needs the data to be sorted and efficiently accessible by index.', hint:'Think about how many times you can halve n before only one item remains.'},
      {q:'Explain the four pillars of object-oriented programming.', level:'Intermediate', category:'OOP', answer:'Encapsulation bundles data and methods while controlling access. Abstraction exposes essential behaviour and hides details. Inheritance lets a class reuse or extend another class. Polymorphism allows the same interface or method name to behave differently for different objects.', hint:'Try defining each principle and giving a small real-world or code example.'}
    ]
  },
  {
    id: 'frontend', title: 'Frontend Developer', icon: '◧', level: 'Web & UI', count: '06 TOPICS',
    description: 'Prepare to create the interfaces people use. Focus on web fundamentals, responsive layouts, JavaScript, accessibility, and how a browser renders a page.',
    skills: ['HTML semantics', 'CSS & Flexbox/Grid', 'JavaScript', 'Responsive design', 'DOM & events', 'Accessibility'],
    rounds: ['Portfolio or resume screening', 'HTML, CSS, and JavaScript concepts', 'UI task or practical coding exercise', 'Project walkthrough and behavioural round'],
    questions: [
      ['HTML', 'What is semantic HTML, and why is it useful?'],
      ['CSS', 'What is the difference between Flexbox and CSS Grid?'],
      ['JavaScript', 'Explain the difference between let, const, and var.']
    ],
    practice: [
      {q:'What is the difference between Flexbox and CSS Grid?', level:'Beginner', category:'CSS', answer:'Flexbox is mainly designed for one-dimensional layouts — arranging items in a row or a column. Grid is designed for two-dimensional layouts, controlling rows and columns together. They can also be used together.', hint:'Describe one layout where each would be a natural choice.'},
      {q:'What is the DOM?', level:'Beginner', category:'JAVASCRIPT', answer:'The Document Object Model is the browser’s tree-like representation of an HTML document. JavaScript can use the DOM to read, add, remove, or update elements and respond to user events.', hint:'Think of HTML as the source and the DOM as the live structure the browser exposes.'},
      {q:'What is event bubbling in JavaScript?', level:'Intermediate', category:'JAVASCRIPT', answer:'Event bubbling is when an event starts at the target element and then travels upward through its ancestors. It is useful for event delegation, where a parent handles events from multiple child elements.', hint:'Imagine clicking a button inside a card — which elements can receive the event next?'}
    ]
  },
  {
    id: 'backend', title: 'Backend Developer', icon: '▣', level: 'Logic & systems', count: '06 TOPICS',
    description: 'Learn how applications work behind the scenes. Interviews often explore APIs, databases, server-side logic, security, and performance.',
    skills: ['One backend language', 'REST APIs', 'SQL & databases', 'Authentication', 'Server basics', 'Error handling'],
    rounds: ['Programming fundamentals', 'API and backend concepts', 'Database or practical coding round', 'System discussion and team fit'],
    questions: [
      ['APIs', 'What makes an API RESTful?'],
      ['Databases', 'What is the difference between SQL and NoSQL databases?'],
      ['Security', 'Why should passwords never be stored as plain text?']
    ],
    practice: [
      {q:'What is the difference between GET and POST requests?', level:'Beginner', category:'HTTP & APIS', answer:'GET is used to retrieve a resource and should not change server state. POST is commonly used to submit data or create a resource. They differ in purpose, caching behaviour, and how request data is typically sent.', hint:'Explain the intended use of each method and give an example endpoint.'},
      {q:'What is an API, in simple terms?', level:'Beginner', category:'BACKEND BASICS', answer:'An API is a defined way for two software systems to communicate. A client sends a request in an agreed format, and the server returns a response, often containing data such as JSON.', hint:'A restaurant menu is a useful analogy: it defines what can be requested.'},
      {q:'What is database indexing, and what is its trade-off?', level:'Intermediate', category:'DATABASES', answer:'An index is an additional data structure that helps a database find rows faster without scanning the entire table. The trade-off is extra storage and additional work when indexed data is inserted, updated, or deleted.', hint:'Compare faster searching with the cost of maintaining the index.'}
    ]
  },
  {
    id: 'data', title: 'Data Analyst', icon: '▥', level: 'Data & insights', count: '06 TOPICS',
    description: 'Prepare to turn raw information into useful decisions. Build confidence in spreadsheets, SQL, statistics, visualisation, and explaining insights clearly.',
    skills: ['Excel / Sheets', 'SQL queries', 'Basic statistics', 'Python basics', 'Data visualisation', 'Business communication'],
    rounds: ['Resume and project review', 'SQL or spreadsheet task', 'Statistics and analytical reasoning', 'Case study and communication round'],
    questions: [
      ['SQL', 'What is the difference between WHERE and HAVING?'],
      ['Statistics', 'What is the difference between mean, median, and mode?'],
      ['Analysis', 'How would you handle missing values in a dataset?']
    ],
    practice: [
      {q:'What is the difference between WHERE and HAVING in SQL?', level:'Beginner', category:'SQL', answer:'WHERE filters individual rows before grouping or aggregation. HAVING filters groups after GROUP BY has created them, often using aggregate functions such as COUNT or AVG.', hint:'Ask yourself whether the condition is applied before or after grouping.'},
      {q:'When is the median more useful than the mean?', level:'Beginner', category:'STATISTICS', answer:'The median is often more useful when data contains extreme values or is strongly skewed, because it is less affected by outliers. The mean uses every value and is useful when the distribution is fairly balanced.', hint:'Imagine calculating the average income in a group where one person earns far more than everyone else.'},
      {q:'How would you approach a dataset with missing values?', level:'Intermediate', category:'DATA CLEANING', answer:'First understand why values are missing and how many records are affected. Then assess whether to remove rows or columns, fill values using a suitable method, or flag missingness. Document the choice and check how it affects the analysis.', hint:'Avoid immediately deleting every row with a blank cell.'}
    ]
  },
  {
    id: 'cyber', title: 'Cybersecurity Analyst', icon: '◇', level: 'Security & networks', count: '06 TOPICS',
    description: 'Explore how organisations protect systems and information. Expect questions about networking, common threats, access control, and careful incident response.',
    skills: ['Networking basics', 'Linux fundamentals', 'Common threats', 'Authentication', 'Logs & monitoring', 'Security principles'],
    rounds: ['Foundational IT and networking screen', 'Security concepts and scenario questions', 'Practical troubleshooting or lab discussion', 'Communication and judgement round'],
    questions: [
      ['Networking', 'What is the difference between TCP and UDP?'],
      ['Security', 'What is phishing, and how can it be recognised?'],
      ['Concepts', 'Explain the CIA triad in information security.']
    ],
    practice: [
      {q:'What does the CIA triad stand for?', level:'Beginner', category:'SECURITY BASICS', answer:'Confidentiality means information is accessible only to authorised people. Integrity means information remains accurate and is not improperly changed. Availability means systems and data are accessible when needed.', hint:'Think privacy, correctness, and access.'},
      {q:'What is the difference between TCP and UDP?', level:'Beginner', category:'NETWORKING', answer:'TCP is connection-oriented and provides reliable, ordered delivery with error checking. UDP is connectionless and has lower overhead but does not guarantee delivery or order. The right choice depends on the application.', hint:'Compare reliability and overhead, then name one use case for each.'},
      {q:'What would you do first after noticing suspicious login activity?', level:'Intermediate', category:'INCIDENT RESPONSE', answer:'Follow the organisation’s incident-response process: preserve relevant logs and evidence, verify the alert, assess scope, and promptly notify the appropriate security team. Containment actions should follow policy and be documented.', hint:'Emphasise careful verification, evidence preservation, escalation, and policy.'}
    ]
  },
  {
    id: 'qa', title: 'QA / Test Engineer', icon: '◉', level: 'Quality & testing', count: '06 TOPICS',
    description: 'Show how you think about quality, edge cases, and user experience. Prepare for testing fundamentals, bug reports, test design, and automation basics.',
    skills: ['Testing fundamentals', 'Test cases', 'Bug life cycle', 'SDLC & STLC', 'API testing basics', 'Automation concepts'],
    rounds: ['Testing fundamentals screening', 'Test-case design exercise', 'Tools, API, or automation discussion', 'Behavioural and collaboration round'],
    questions: [
      ['Testing', 'What is the difference between verification and validation?'],
      ['Test design', 'What is boundary value analysis?'],
      ['Bug reporting', 'What details should a good bug report contain?']
    ],
    practice: [
      {q:'What is the difference between verification and validation?', level:'Beginner', category:'TESTING BASICS', answer:'Verification checks whether the product is being built according to its specifications — “Are we building the product right?” Validation checks whether the finished product meets user needs — “Are we building the right product?”', hint:'One checks against specifications; the other checks against user needs.'},
      {q:'What should a useful bug report include?', level:'Beginner', category:'BUG REPORTING', answer:'Include a clear title, environment, preconditions, steps to reproduce, expected result, actual result, severity or priority where relevant, and evidence such as screenshots or logs.', hint:'Could another tester reproduce the issue using only your report?'},
      {q:'What is boundary value analysis?', level:'Intermediate', category:'TEST DESIGN', answer:'Boundary value analysis tests values at and around the edges of an allowed range, because defects often occur at boundaries. For a valid age range of 18–60, test values such as 17, 18, 19, 59, 60, and 61.', hint:'Test just below, at, and just above the limits.'}
    ]
  }
];

const roleGrid = document.getElementById('roleGrid');
const roleDetail = document.getElementById('roleDetail');
const practiceRole = document.getElementById('practiceRole');
const difficultySelect = document.getElementById('difficultySelect');
let currentQuestionList = [];
let currentQuestionIndex = 0;

function renderRoleCards() {
  roleGrid.innerHTML = roleData.map(role => `
    <button class="role-card" type="button" data-role="${role.id}" aria-label="Explore ${role.title}">
      <span class="role-card-top"><span class="role-icon" aria-hidden="true">${role.icon}</span><span class="role-arrow" aria-hidden="true">↗</span></span>
      <h3>${role.title}</h3><p>${role.description.split('.')[0]}.</p>
      <span class="role-card-footer"><span>${role.level.toUpperCase()}</span><span>${role.count}</span></span>
    </button>`).join('');

  roleGrid.querySelectorAll('[data-role]').forEach(card => {
    card.addEventListener('click', () => showRoleDetails(card.dataset.role));
  });
}

function showRoleDetails(roleId) {
  const role = roleData.find(item => item.id === roleId);
  if (!role) return;
  document.getElementById('detailTitle').textContent = role.title;
  document.getElementById('detailIntro').textContent = role.description;
  document.getElementById('detailSkills').innerHTML = role.skills.map(skill => `<span>${skill}</span>`).join('');
  document.getElementById('detailRounds').innerHTML = role.rounds.map(round => `<li>${round}</li>`).join('');
  document.getElementById('detailQuestions').innerHTML = role.questions.map((item, index) => `<div class="detail-question"><span>QUESTION 0${index + 1} · ${item[0].toUpperCase()}</span>${item[1]}</div>`).join('');
  roleDetail.hidden = false;
  roleDetail.scrollIntoView({behavior:'smooth', block:'nearest'});
  practiceRole.value = roleId;
  loadQuestionList();
}

document.getElementById('closeRoleDetail').addEventListener('click', () => { roleDetail.hidden = true; });

function fillRoleSelect() {
  practiceRole.innerHTML = roleData.map(role => `<option value="${role.id}">${role.title}</option>`).join('');
}

function loadQuestionList() {
  const role = roleData.find(item => item.id === practiceRole.value) || roleData[0];
  const selectedDifficulty = difficultySelect.value;
  currentQuestionList = role.practice.filter(question => selectedDifficulty === 'all' || question.level === selectedDifficulty);
  currentQuestionIndex = 0;
  showQuestion();
}

function showQuestion() {
  const question = currentQuestionList[currentQuestionIndex];
  const questionElement = document.getElementById('practiceQuestion');
  const answerPanel = document.getElementById('answerPanel');
  answerPanel.hidden = true;
  document.getElementById('revealAnswer').textContent = 'Reveal approach';
  if (!question) {
    questionElement.textContent = 'No questions at this level yet. Choose “All levels” to keep practising.';
    document.getElementById('questionCategory').textContent = 'PRACTICE';
    document.getElementById('questionLevel').textContent = '—';
    document.getElementById('questionCount').textContent = 'No questions';
    return;
  }
  questionElement.textContent = question.q;
  document.getElementById('questionCategory').textContent = question.category;
  document.getElementById('questionLevel').textContent = question.level.toUpperCase();
  document.getElementById('practiceAnswer').textContent = question.answer;
  document.getElementById('practiceHint').textContent = `Think about: ${question.hint}`;
  document.getElementById('questionCount').textContent = `Question ${currentQuestionIndex + 1} of ${currentQuestionList.length}`;
}

document.getElementById('revealAnswer').addEventListener('click', () => {
  const question = currentQuestionList[currentQuestionIndex];
  if (!question) return;
  const panel = document.getElementById('answerPanel');
  panel.hidden = !panel.hidden;
  document.getElementById('revealAnswer').textContent = panel.hidden ? 'Reveal approach' : 'Hide approach';
});
document.getElementById('nextQuestion').addEventListener('click', () => {
  if (!currentQuestionList.length) return;
  currentQuestionIndex = (currentQuestionIndex + 1) % currentQuestionList.length;
  showQuestion();
});
practiceRole.addEventListener('change', loadQuestionList);
difficultySelect.addEventListener('change', loadQuestionList);

const checklistGroups = {
  before: [
    'Read the job description carefully.',
    'Revise the key skills for this role.',
    'Practise explaining two projects.',
    'Prepare a short self-introduction.',
    'Check the interview time and setup.'
  ],
  during: [
    'Greet the interviewer politely.',
    'Listen fully before answering.',
    'Think aloud when solving problems.',
    'Ask relevant questions when invited.'
  ],
  after: [
    'Send a polite thank-you note if appropriate.',
    'Write down questions that felt difficult.',
    'Note one thing to improve next time.'
  ]
};
const storageKey = 'bytewise-checklist-v1';
let checkedTasks = {};

function readSavedChecklist() {
  try {
    const saved = localStorage.getItem(storageKey);
    checkedTasks = saved ? JSON.parse(saved) : {};
    if (!checkedTasks || typeof checkedTasks !== 'object' || Array.isArray(checkedTasks)) checkedTasks = {};
  } catch (error) {
    checkedTasks = {};
  }
}

function renderChecklist() {
  Object.entries(checklistGroups).forEach(([group, tasks]) => {
    const container = document.getElementById(`${group}Items`);
    container.innerHTML = tasks.map((task, index) => {
      const id = `${group}-${index}`;
      const checked = Boolean(checkedTasks[id]);
      return `<label class="checklist-item"><input type="checkbox" data-check-id="${id}" ${checked ? 'checked' : ''}><span>${task}</span></label>`;
    }).join('');
    updateGroupCount(group);
  });
  document.querySelectorAll('[data-check-id]').forEach(input => {
    input.addEventListener('change', () => {
      checkedTasks[input.dataset.checkId] = input.checked;
      try { localStorage.setItem(storageKey, JSON.stringify(checkedTasks)); } catch (error) { /* The checklist still works for this visit if storage is unavailable. */ }
      updateProgress();
    });
  });
  updateProgress();
}

function updateGroupCount(group) {
  const total = checklistGroups[group].length;
  const complete = checklistGroups[group].filter((_, index) => Boolean(checkedTasks[`${group}-${index}`])).length;
  document.getElementById(`${group}Count`).textContent = `${complete}/${total}`;
}

function updateProgress() {
  let total = 0;
  let complete = 0;
  Object.entries(checklistGroups).forEach(([group, tasks]) => {
    total += tasks.length;
    complete += tasks.filter((_, index) => Boolean(checkedTasks[`${group}-${index}`])).length;
    updateGroupCount(group);
  });
  const percentage = Math.round((complete / total) * 100);
  document.getElementById('progressText').textContent = `${percentage}% complete`;
  document.getElementById('bigProgressBar').style.width = `${percentage}%`;
  document.getElementById('progressMessage').textContent = percentage === 100 ? 'All done — take a breath and trust your preparation.' : percentage >= 60 ? 'You are building a strong preparation habit. Keep going!' : percentage > 0 ? 'Nice start. Keep taking one task at a time.' : 'Every checked task is one step forward.';
}

document.getElementById('resetChecklist').addEventListener('click', () => {
  const shouldReset = window.confirm('Reset all checklist progress?');
  if (!shouldReset) return;
  checkedTasks = {};
  try { localStorage.removeItem(storageKey); } catch (error) { /* Ignore storage restrictions. */ }
  renderChecklist();
});

// Mobile navigation closes after a section is selected.
const menuToggle = document.getElementById('menuToggle');
const primaryNav = document.getElementById('primaryNav');
menuToggle.addEventListener('click', () => {
  const isOpen = primaryNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
primaryNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  primaryNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
}));

document.getElementById('year').textContent = new Date().getFullYear();
renderRoleCards();
fillRoleSelect();
readSavedChecklist();
renderChecklist();
loadQuestionList();
