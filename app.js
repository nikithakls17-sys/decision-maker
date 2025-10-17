// Application Data
const appData = {
  "decisionCategories": {
    "shopping": {
      "keywords": ["buy", "purchase", "shopping", "get", "acquire"],
      "questions": [
        {
          "id": "budget",
          "text": "What's your budget for this purchase?",
          "type": "range",
          "options": ["Under $50", "$50-$200", "$200-$500", "$500+"],
          "weight": 0.3
        },
        {
          "id": "necessity",
          "text": "How much do you need this item?",
          "type": "scale",
          "scale": ["Don't need", "Nice to have", "Really want", "Essential"],
          "weight": 0.4
        },
        {
          "id": "existing",
          "text": "Do you already have something similar?",
          "type": "boolean",
          "weight": 0.2
        },
        {
          "id": "urgency",
          "text": "How urgent is this purchase?",
          "type": "multiple",
          "options": ["Very urgent", "Somewhat urgent", "Not urgent", "Can wait months"],
          "weight": 0.3
        },
        {
          "id": "alternatives",
          "text": "Have you considered alternatives?",
          "type": "multiple",
          "options": ["Borrowing", "Renting", "Buying used", "Waiting for sale", "Not considered"],
          "weight": 0.25
        },
        {
          "id": "regret",
          "text": "How would you feel if you don't buy it?",
          "type": "scale",
          "scale": ["Won't care", "Slightly disappointed", "Quite disappointed", "Very regretful"],
          "weight": 0.2
        }
      ]
    },
    "career": {
      "keywords": ["job", "career", "work", "quit", "apply", "promotion"],
      "questions": [
        {
          "id": "satisfaction",
          "text": "How satisfied are you with your current situation?",
          "type": "scale",
          "scale": ["Very unsatisfied", "Somewhat unsatisfied", "Neutral", "Satisfied", "Very satisfied"],
          "weight": 0.4
        },
        {
          "id": "financial",
          "text": "How would this decision affect your finances?",
          "type": "multiple",
          "options": ["Significantly better", "Slightly better", "No change", "Slightly worse", "Significantly worse"],
          "weight": 0.3
        },
        {
          "id": "timing",
          "text": "Is the timing right for this change?",
          "type": "boolean",
          "weight": 0.2
        },
        {
          "id": "support",
          "text": "Do you have support from family/friends?",
          "type": "boolean",
          "weight": 0.15
        },
        {
          "id": "risks",
          "text": "How comfortable are you with the risks involved?",
          "type": "scale",
          "scale": ["Very uncomfortable", "Uncomfortable", "Neutral", "Comfortable", "Very comfortable"],
          "weight": 0.25
        }
      ]
    },
    "lifestyle": {
      "keywords": ["move", "travel", "relationship", "habit", "change"],
      "questions": [
        {
          "id": "impact",
          "text": "How much will this change your daily life?",
          "type": "scale",
          "scale": ["No change", "Small change", "Moderate change", "Big change", "Complete transformation"],
          "weight": 0.3
        },
        {
          "id": "support",
          "text": "Do people close to you support this decision?",
          "type": "multiple",
          "options": ["Strongly support", "Somewhat support", "Neutral", "Somewhat oppose", "Strongly oppose"],
          "weight": 0.2
        },
        {
          "id": "reversible",
          "text": "Can you easily undo this decision if needed?",
          "type": "boolean",
          "weight": 0.2
        },
        {
          "id": "gut_feeling",
          "text": "What does your gut feeling tell you?",
          "type": "multiple",
          "options": ["Strongly yes", "Leaning yes", "Unsure", "Leaning no", "Strongly no"],
          "weight": 0.4
        },
        {
          "id": "values",
          "text": "Does this align with your values and goals?",
          "type": "scale",
          "scale": ["Completely misaligned", "Somewhat misaligned", "Neutral", "Somewhat aligned", "Perfectly aligned"],
          "weight": 0.3
        }
      ]
    },
    "health": {
      "keywords": ["health", "doctor", "treatment", "exercise", "diet", "medical"],
      "questions": [
        {
          "id": "urgency",
          "text": "How urgent is this health decision?",
          "type": "multiple",
          "options": ["Emergency", "Very urgent", "Somewhat urgent", "Not urgent", "Preventive"],
          "weight": 0.5
        },
        {
          "id": "professional_advice",
          "text": "Have you consulted a healthcare professional?",
          "type": "boolean",
          "weight": 0.4
        },
        {
          "id": "side_effects",
          "text": "Are you concerned about potential side effects or risks?",
          "type": "scale",
          "scale": ["Not concerned", "Slightly concerned", "Moderately concerned", "Very concerned", "Extremely concerned"],
          "weight": 0.3
        },
        {
          "id": "cost",
          "text": "Can you afford this health decision?",
          "type": "boolean",
          "weight": 0.2
        },
        {
          "id": "alternatives",
          "text": "Have you explored alternative options?",
          "type": "boolean",
          "weight": 0.2
        }
      ]
    },
    "finance": {
      "keywords": ["invest", "loan", "save", "spend", "money", "financial"],
      "questions": [
        {
          "id": "risk_tolerance",
          "text": "What's your risk tolerance for this financial decision?",
          "type": "scale",
          "scale": ["Very low", "Low", "Moderate", "High", "Very high"],
          "weight": 0.4
        },
        {
          "id": "emergency_fund",
          "text": "Do you have an emergency fund in place?",
          "type": "boolean",
          "weight": 0.3
        },
        {
          "id": "research",
          "text": "How much research have you done?",
          "type": "multiple",
          "options": ["Extensive research", "Some research", "Basic research", "Little research", "No research"],
          "weight": 0.3
        },
        {
          "id": "timeline",
          "text": "What's your timeline for this financial goal?",
          "type": "multiple",
          "options": ["Immediate", "Within 1 year", "1-5 years", "5-10 years", "10+ years"],
          "weight": 0.2
        },
        {
          "id": "advice",
          "text": "Have you sought professional financial advice?",
          "type": "boolean",
          "weight": 0.25
        }
      ]
    }
  },
  "commonDecisions": [
    "Should I buy this item?",
    "Should I quit my job?",
    "Should I move to a new city?",
    "Should I start a new relationship?",
    "Should I invest in stocks?",
    "Should I go back to school?",
    "Should I buy a house?",
    "Should I adopt a pet?",
    "Should I start a business?",
    "Should I take this vacation?"
  ],
  "recommendationLogic": {
    "thresholds": {
      "strongYes": 0.8,
      "leanYes": 0.6,
      "neutral": 0.4,
      "leanNo": 0.2,
      "strongNo": 0.0
    },
    "recommendations": {
      "strongYes": {
        "text": "Go for it!",
        "description": "All indicators suggest this is a great decision for you.",
        "color": "#10B981"
      },
      "leanYes": {
        "text": "Likely a good choice",
        "description": "Most factors point toward yes, but consider the areas of concern.",
        "color": "#3B82F6"
      },
      "neutral": {
        "text": "It's complicated",
        "description": "This decision has mixed implications. Trust your instincts.",
        "color": "#F59E0B"
      },
      "leanNo": {
        "text": "Probably not right now",
        "description": "Several factors suggest waiting or reconsidering.",
        "color": "#EF4444"
      },
      "strongNo": {
        "text": "Better to skip this",
        "description": "Multiple indicators suggest this isn't the right choice.",
        "color": "#DC2626"
      }
    }
  }
};

// Application State
let currentState = {
  currentPage: 'landing',
  decisionText: '',
  detectedCategory: null,
  currentQuestionIndex: 0,
  answers: {},
  questions: [],
  score: 0,
  recommendation: null
};

// DOM Elements
const elements = {
  // Pages
  landingPage: document.getElementById('landingPage'),
  inputPage: document.getElementById('inputPage'),
  questionsPage: document.getElementById('questionsPage'),
  resultsPage: document.getElementById('resultsPage'),
  
  // Buttons
  startDecisionBtn: document.getElementById('startDecisionBtn'),
  analyzeDecisionBtn: document.getElementById('analyzeDecisionBtn'),
  nextQuestionBtn: document.getElementById('nextQuestionBtn'),
  prevQuestionBtn: document.getElementById('prevQuestionBtn'),
  newDecisionBtn: document.getElementById('newDecisionBtn'),
  shareDecisionBtn: document.getElementById('shareDecisionBtn'),
  themeToggle: document.getElementById('themeToggle'),
  
  // Inputs
  decisionInput: document.getElementById('decisionInput'),
  
  // Containers
  suggestionChips: document.getElementById('suggestionChips'),
  detectedCategory: document.getElementById('detectedCategory'),
  categoryIcon: document.getElementById('categoryIcon'),
  categoryName: document.getElementById('categoryName'),
  categoryDescription: document.getElementById('categoryDescription'),
  questionContainer: document.getElementById('questionContainer'),
  progressFill: document.getElementById('progressFill'),
  currentQuestion: document.getElementById('currentQuestion'),
  totalQuestions: document.getElementById('totalQuestions'),
  recommendationCard: document.getElementById('recommendationCard'),
  recommendationIcon: document.getElementById('recommendationIcon'),
  recommendationTitle: document.getElementById('recommendationTitle'),
  recommendationDescription: document.getElementById('recommendationDescription'),
  confidenceScore: document.getElementById('confidenceScore'),
  flowchartContainer: document.getElementById('flowchartContainer'),
  summaryGrid: document.getElementById('summaryGrid'),
  
  // Toast
  toast: document.getElementById('toast'),
  toastMessage: document.getElementById('toastMessage')
};

// Category Icons
const categoryIcons = {
  shopping: '🛍️',
  career: '💼',
  lifestyle: '🌟',
  health: '🏥',
  finance: '💰'
};

// Utility Functions
function showToast(message) {
  elements.toastMessage.textContent = message;
  elements.toast.classList.remove('hidden');
  elements.toast.classList.add('show');
  
  setTimeout(() => {
    elements.toast.classList.remove('show');
    setTimeout(() => elements.toast.classList.add('hidden'), 300);
  }, 3000);
}

function navigateToPage(pageId) {
  const currentPage = document.querySelector('.page.active');
  const targetPage = document.getElementById(pageId + 'Page');
  
  if (currentPage) currentPage.classList.remove('active');
  if (targetPage) targetPage.classList.add('active');
  
  currentState.currentPage = pageId;
}

function detectCategory(text) {
  const lowercaseText = text.toLowerCase();
  
  for (const [category, data] of Object.entries(appData.decisionCategories)) {
    for (const keyword of data.keywords) {
      if (lowercaseText.includes(keyword)) {
        return category;
      }
    }
  }
  
  return 'lifestyle'; // Default category
}

function calculateScore() {
  let totalScore = 0;
  let totalWeight = 0;
  
  currentState.questions.forEach((question, index) => {
    const answer = currentState.answers[question.id];
    if (answer !== undefined) {
      let score = 0;
      
      if (question.type === 'boolean') {
        score = answer === 'yes' ? 1 : 0;
      } else if (question.type === 'scale') {
        score = answer / (question.scale.length - 1);
      } else if (question.type === 'multiple' || question.type === 'range') {
        // For multiple choice, higher index generally means more positive
        score = answer / (question.options.length - 1);
        
        // Adjust for specific questions where lower might be better
        if (question.id === 'existing' && currentState.detectedCategory === 'shopping') {
          score = 1 - score; // Having similar items reduces score
        }
      }
      
      totalScore += score * question.weight;
      totalWeight += question.weight;
    }
  });
  
  return totalWeight > 0 ? totalScore / totalWeight : 0.5;
}

function getRecommendation(score) {
  const thresholds = appData.recommendationLogic.thresholds;
  const recommendations = appData.recommendationLogic.recommendations;
  
  if (score >= thresholds.strongYes) return recommendations.strongYes;
  if (score >= thresholds.leanYes) return recommendations.leanYes;
  if (score >= thresholds.neutral) return recommendations.neutral;
  if (score >= thresholds.leanNo) return recommendations.leanNo;
  return recommendations.strongNo;
}

// Initialize Application
function init() {
  setupEventListeners();
  setupSuggestionChips();
  setupTheme();
}

function setupEventListeners() {
  // Navigation
  elements.startDecisionBtn.addEventListener('click', () => navigateToPage('input'));
  elements.newDecisionBtn.addEventListener('click', resetApplication);
  
  // Decision Input
  elements.decisionInput.addEventListener('input', handleDecisionInput);
  elements.analyzeDecisionBtn.addEventListener('click', analyzeDecision);
  elements.decisionInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') analyzeDecision();
  });
  
  // Questions
  elements.nextQuestionBtn.addEventListener('click', nextQuestion);
  elements.prevQuestionBtn.addEventListener('click', prevQuestion);
  
  // Results
  elements.shareDecisionBtn.addEventListener('click', shareDecision);
  
  // Theme
  elements.themeToggle.addEventListener('click', toggleTheme);
}

function setupSuggestionChips() {
  elements.suggestionChips.innerHTML = '';
  appData.commonDecisions.forEach(decision => {
    const chip = document.createElement('span');
    chip.className = 'suggestion-chip';
    chip.textContent = decision;
    chip.addEventListener('click', () => {
      elements.decisionInput.value = decision;
      handleDecisionInput();
    });
    elements.suggestionChips.appendChild(chip);
  });
}

function setupTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-color-scheme', savedTheme);
  updateThemeIcon(savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-color-scheme') || 'light';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  
  document.documentElement.setAttribute('data-color-scheme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
  elements.themeToggle.querySelector('.theme-icon').textContent = theme === 'light' ? '🌙' : '☀️';
}

// Decision Input Handlers
function handleDecisionInput() {
  const text = elements.decisionInput.value.trim();
  elements.analyzeDecisionBtn.disabled = text.length < 5;
  
  if (text.length >= 10) {
    const category = detectCategory(text);
    showDetectedCategory(category);
  } else {
    elements.detectedCategory.classList.add('hidden');
  }
}

function showDetectedCategory(category) {
  const categoryData = appData.decisionCategories[category];
  
  elements.categoryIcon.textContent = categoryIcons[category];
  elements.categoryName.textContent = category.charAt(0).toUpperCase() + category.slice(1) + ' Decision';
  elements.categoryDescription.textContent = `We've identified this as a ${category} decision and will ask relevant questions.`;
  
  elements.detectedCategory.classList.remove('hidden');
  currentState.detectedCategory = category;
}

function analyzeDecision() {
  const text = elements.decisionInput.value.trim();
  if (text.length < 5) {
    showToast('Please enter a decision with at least 5 characters');
    return;
  }
  
  currentState.decisionText = text;
  currentState.detectedCategory = currentState.detectedCategory || detectCategory(text);
  currentState.questions = appData.decisionCategories[currentState.detectedCategory].questions;
  
  setupQuestionsPage();
  navigateToPage('questions');
}

// Questions Page
function setupQuestionsPage() {
  currentState.currentQuestionIndex = 0;
  currentState.answers = {};
  
  elements.totalQuestions.textContent = currentState.questions.length;
  updateQuestionDisplay();
}

function updateQuestionDisplay() {
  const question = currentState.questions[currentState.currentQuestionIndex];
  if (!question) return;
  
  // Update progress
  const progress = ((currentState.currentQuestionIndex + 1) / currentState.questions.length) * 100;
  elements.progressFill.style.width = progress + '%';
  elements.currentQuestion.textContent = currentState.currentQuestionIndex + 1;
  
  // Update navigation buttons
  elements.prevQuestionBtn.disabled = currentState.currentQuestionIndex === 0;
  elements.nextQuestionBtn.disabled = currentState.answers[question.id] === undefined;
  
  // Update question content
  renderQuestion(question);
}

function renderQuestion(question) {
  const container = elements.questionContainer;
  container.innerHTML = '';
  
  const questionCard = document.createElement('div');
  questionCard.className = 'question-card';
  
  const title = document.createElement('h4');
  title.className = 'question-title';
  title.textContent = question.text;
  questionCard.appendChild(title);
  
  const optionsContainer = document.createElement('div');
  optionsContainer.className = 'question-options';
  
  if (question.type === 'boolean') {
    optionsContainer.className += ' boolean-options';
    ['Yes', 'No'].forEach((option, index) => {
      const optionElement = createOptionElement(option, index === 0 ? 'yes' : 'no', question);
      optionsContainer.appendChild(optionElement);
    });
  } else if (question.type === 'scale') {
    optionsContainer.className += ' scale-options';
    question.scale.forEach((option, index) => {
      const optionElement = createOptionElement(option, index, question);
      optionsContainer.appendChild(optionElement);
    });
  } else if (question.type === 'multiple' || question.type === 'range') {
    question.options.forEach((option, index) => {
      const optionElement = createOptionElement(option, index, question);
      optionsContainer.appendChild(optionElement);
    });
  }
  
  questionCard.appendChild(optionsContainer);
  container.appendChild(questionCard);
}

function createOptionElement(text, value, question) {
  const option = document.createElement('div');
  option.className = 'question-option';
  option.textContent = text;
  
  const currentAnswer = currentState.answers[question.id];
  if (currentAnswer === value) {
    option.classList.add('selected');
  }
  
  option.addEventListener('click', () => {
    // Remove selection from siblings
    option.parentNode.querySelectorAll('.question-option').forEach(sibling => {
      sibling.classList.remove('selected');
    });
    
    // Add selection to clicked option
    option.classList.add('selected');
    
    // Store answer
    currentState.answers[question.id] = value;
    
    // Enable next button
    elements.nextQuestionBtn.disabled = false;
  });
  
  return option;
}

function nextQuestion() {
  if (currentState.currentQuestionIndex < currentState.questions.length - 1) {
    currentState.currentQuestionIndex++;
    updateQuestionDisplay();
  } else {
    // All questions answered, show results
    calculateAndShowResults();
  }
}

function prevQuestion() {
  if (currentState.currentQuestionIndex > 0) {
    currentState.currentQuestionIndex--;
    updateQuestionDisplay();
  }
}

// Results Page
function calculateAndShowResults() {
  currentState.score = calculateScore();
  currentState.recommendation = getRecommendation(currentState.score);
  
  displayResults();
  navigateToPage('results');
}

function displayResults() {
  const rec = currentState.recommendation;
  
  // Update recommendation card
  elements.recommendationTitle.textContent = rec.text;
  elements.recommendationDescription.textContent = rec.description;
  elements.confidenceScore.textContent = Math.round(currentState.score * 100) + '%';
  
  // Set recommendation icon based on score
  if (currentState.score >= 0.8) elements.recommendationIcon.textContent = '✅';
  else if (currentState.score >= 0.6) elements.recommendationIcon.textContent = '👍';
  else if (currentState.score >= 0.4) elements.recommendationIcon.textContent = '🤔';
  else if (currentState.score >= 0.2) elements.recommendationIcon.textContent = '👎';
  else elements.recommendationIcon.textContent = '❌';
  
  // Generate flowchart
  generateFlowchart();
  
  // Generate summary
  generateSummary();
}

function generateFlowchart() {
  const container = elements.flowchartContainer;
  container.innerHTML = '';
  
  // Start node
  const startNode = document.createElement('div');
  startNode.className = 'flowchart-node';
  startNode.textContent = 'Decision: ' + currentState.decisionText.substring(0, 50) + '...';
  container.appendChild(startNode);
  
  // Add some key decision points
  currentState.questions.slice(0, 3).forEach((question, index) => {
    const arrow = document.createElement('div');
    arrow.className = 'flowchart-arrow';
    container.appendChild(arrow);
    
    const node = document.createElement('div');
    node.className = 'flowchart-node';
    const answer = currentState.answers[question.id];
    let answerText = '';
    
    if (question.type === 'boolean') {
      answerText = answer === 'yes' ? 'Yes' : 'No';
    } else if (question.type === 'scale') {
      answerText = question.scale[answer];
    } else {
      answerText = question.options[answer];
    }
    
    node.textContent = question.text.substring(0, 30) + '...: ' + answerText;
    container.appendChild(node);
  });
  
  // Final arrow
  const finalArrow = document.createElement('div');
  finalArrow.className = 'flowchart-arrow';
  container.appendChild(finalArrow);
  
  // Result node
  const resultNode = document.createElement('div');
  resultNode.className = 'flowchart-node';
  resultNode.style.backgroundColor = currentState.recommendation.color;
  resultNode.style.color = 'white';
  resultNode.style.fontWeight = 'bold';
  resultNode.textContent = currentState.recommendation.text;
  container.appendChild(resultNode);
}

function generateSummary() {
  const container = elements.summaryGrid;
  container.innerHTML = '';
  
  currentState.questions.forEach(question => {
    const answer = currentState.answers[question.id];
    if (answer !== undefined) {
      const summaryItem = document.createElement('div');
      summaryItem.className = 'summary-item';
      
      const title = document.createElement('h5');
      title.textContent = question.text;
      
      const answerText = document.createElement('p');
      if (question.type === 'boolean') {
        answerText.textContent = answer === 'yes' ? 'Yes' : 'No';
      } else if (question.type === 'scale') {
        answerText.textContent = question.scale[answer];
      } else {
        answerText.textContent = question.options[answer];
      }
      
      summaryItem.appendChild(title);
      summaryItem.appendChild(answerText);
      container.appendChild(summaryItem);
    }
  });
}

// Utility Functions
function shareDecision() {
  const shareText = `I used DecisionFlow to help with my decision: "${currentState.decisionText}"\n\nRecommendation: ${currentState.recommendation.text}\nConfidence: ${Math.round(currentState.score * 100)}%`;
  
  if (navigator.share) {
    navigator.share({
      title: 'My DecisionFlow Result',
      text: shareText
    });
  } else {
    navigator.clipboard.writeText(shareText).then(() => {
      showToast('Result copied to clipboard!');
    });
  }
}

function resetApplication() {
  currentState = {
    currentPage: 'landing',
    decisionText: '',
    detectedCategory: null,
    currentQuestionIndex: 0,
    answers: {},
    questions: [],
    score: 0,
    recommendation: null
  };
  
  elements.decisionInput.value = '';
  elements.detectedCategory.classList.add('hidden');
  navigateToPage('landing');
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);