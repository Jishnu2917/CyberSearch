// Application Data and Configuration
const appData = {
  searchEngines: {
    google: {name: "Google Search", icon: "🌐", endpoint: "/api/google"},
    academic: {name: "Academic Papers", icon: "🎓", endpoint: "/api/academic"},
    news: {name: "News & Media", icon: "📰", endpoint: "/api/news"},
    images: {name: "Image Search", icon: "🖼", endpoint: "/api/images"},
    videos: {name: "Video Content", icon: "🎥", endpoint: "/api/videos"},
    social: {name: "Social Media", icon: "📱", endpoint: "/api/social"}
  },
  user: {
    name: "Alex Johnson",
    email: "alex@example.com",
    preferences: {
      defaultEngine: "google",
      safeSearch: true,
      theme: "light",
      language: "en",
      region: "US",
      aiStyle: "detailed",
      personalization: 75
    },
    searchHistory: [
      {query: "machine learning algorithms", timestamp: "2024-10-05T10:30:00Z", results: 142000, engine: "google"},
      {query: "web development trends 2024", timestamp: "2024-10-05T09:15:00Z", results: 89000, engine: "google"},
      {query: "cybersecurity best practices", timestamp: "2024-10-04T16:45:00Z", results: 267000, engine: "news"},
      {query: "responsive design principles", timestamp: "2024-10-04T14:20:00Z", results: 156000, engine: "google"},
      {query: "AI ethics research", timestamp: "2024-10-04T11:30:00Z", results: 78000, engine: "academic"},
      {query: "quantum computing applications", timestamp: "2024-10-03T15:20:00Z", results: 234000, engine: "google"}
    ],
    savedSearches: [
      {query: "machine learning tutorials", saved: "2024-10-05T08:00:00Z"},
      {query: "web development best practices", saved: "2024-10-04T12:00:00Z"},
      {query: "AI research papers", saved: "2024-10-03T16:00:00Z"}
    ]
  },
  trendingSearches: [
    {query: "AI and machine learning", trend: "+45%", volume: "2.1M"},
    {query: "sustainable technology", trend: "+32%", volume: "890K"},
    {query: "blockchain applications", trend: "+28%", volume: "1.5M"},
    {query: "quantum computing", trend: "+67%", volume: "420K"},
    {query: "cloud security", trend: "+41%", volume: "780K"},
    {query: "neural networks", trend: "+55%", volume: "1.8M"},
    {query: "cybersecurity trends", trend: "+38%", volume: "1.2M"}
  ],
  searchSuggestions: [
    "How to implement neural networks",
    "Best practices for API design", 
    "Modern CSS techniques 2024",
    "Database optimization strategies",
    "Mobile app development frameworks",
    "Cloud computing architecture",
    "Cybersecurity threat detection",
    "Machine learning algorithms",
    "Web performance optimization",
    "Data visualization techniques"
  ],
  featuredContent: [
    {
      title: "Advanced Search Operators Guide",
      description: "Master complex search queries with advanced operators and filters",
      type: "tutorial",
      readTime: "8 min"
    },
    {
      title: "AI-Powered Search Analytics",
      description: "Understand how AI enhances search results and personalization",
      type: "article", 
      readTime: "12 min"
    },
    {
      title: "Privacy and Security in Search",
      description: "Learn about data protection and privacy features in modern search",
      type: "guide",
      readTime: "6 min"
    },
    {
      title: "Next-Gen Search Technologies",
      description: "Explore emerging technologies reshaping search experiences",
      type: "research",
      readTime: "15 min"
    }
  ],
  mockResults: {
    webResults: [
      {
        title: "Advanced Machine Learning Algorithms - MIT OpenCourseWare",
        url: "https://ocw.mit.edu/ml-algorithms",
        description: "Comprehensive course covering neural networks, deep learning, and advanced ML techniques with practical implementations and real-world applications.",
        domain: "ocw.mit.edu",
        type: "educational",
        rating: 4.8,
        timestamp: "2024-10-05"
      },
      {
        title: "The Complete Guide to Machine Learning - Stanford CS229",
        url: "https://cs229.stanford.edu/materials",
        description: "In-depth exploration of machine learning concepts, algorithms, and applications with mathematical foundations and coding examples.",
        domain: "stanford.edu", 
        type: "academic",
        rating: 4.9,
        timestamp: "2024-10-04"
      },
      {
        title: "Machine Learning Mastery - Practical Tutorials",
        url: "https://machinelearningmastery.com/tutorials",
        description: "Step-by-step tutorials and guides for implementing machine learning algorithms in Python with real datasets.",
        domain: "machinelearningmastery.com",
        type: "tutorial",
        rating: 4.7,
        timestamp: "2024-10-05"
      }
    ],
    newsResults: [
      {
        title: "Breakthrough in Quantum Machine Learning",
        source: "Tech Today",
        published: "2024-10-05T08:00:00Z",
        summary: "Researchers achieve 300% performance improvement in quantum ML algorithms",
        category: "Technology"
      },
      {
        title: "AI Ethics Guidelines Released by Major Tech Companies",
        source: "Digital News",
        published: "2024-10-04T14:30:00Z", 
        summary: "New framework addresses bias, transparency, and accountability in AI systems",
        category: "AI Ethics"
      }
    ]
  }
};

// Application State
let currentState = {
  activeSection: 'home',
  currentEngine: 'google',
  theme: 'light',
  isSearching: false,
  searchResults: [],
  aiAssistantOpen: false,
  notifications: []
};

// DOM Elements
const elements = {
  // Navigation
  navButtons: document.querySelectorAll('.nav-btn'),
  sections: document.querySelectorAll('.section'),
  themeToggle: document.getElementById('themeToggle'),
  
  // Search
  searchInput: document.getElementById('searchInput'),
  searchBtn: document.getElementById('searchBtn'),
  voiceSearchBtn: document.getElementById('voiceSearchBtn'),
  feelingLuckyBtn: document.getElementById('feelingLuckyBtn'),
  engineButtons: document.querySelectorAll('.engine-btn'),
  searchSuggestions: document.getElementById('searchSuggestions'),
  searchResults: document.getElementById('searchResults'),
  trendingTags: document.getElementById('trendingTags'),
  
  // Dashboard
  searchHistory: document.getElementById('searchHistory'),
  searchChart: document.getElementById('searchChart'),
  recommendations: document.getElementById('recommendations'),
  savedSearches: document.getElementById('savedSearches'),
  clearHistoryBtn: document.getElementById('clearHistoryBtn'),
  
  // Advanced
  languageSelect: document.getElementById('languageSelect'),
  regionSelect: document.getElementById('regionSelect'),
  safeSearchSelect: document.getElementById('safeSearchSelect'),
  aiStyleSelect: document.getElementById('aiStyleSelect'),
  personalizationRange: document.getElementById('personalizationRange'),
  trackingToggle: document.getElementById('trackingToggle'),
  analyticsToggle: document.getElementById('analyticsToggle'),
  personalizationToggle: document.getElementById('personalizationToggle'),
  exportDataBtn: document.getElementById('exportDataBtn'),
  
  // Analytics
  volumeChart: document.getElementById('volumeChart'),
  categoriesChart: document.getElementById('categoriesChart'),
  globalTrends: document.getElementById('globalTrends'),
  featuredContent: document.getElementById('featuredContent'),
  
  // Modals
  aiAssistant: document.getElementById('aiAssistant'),
  aiConversation: document.getElementById('aiConversation'),
  aiInput: document.getElementById('aiInput'),
  sendAiMessage: document.getElementById('sendAiMessage'),
  closeAssistant: document.getElementById('closeAssistant'),
  loadingModal: document.getElementById('loadingModal'),
  
  // Notifications
  notificationContainer: document.getElementById('notificationContainer')
};

// Initialize Application
function initializeApp() {
  setupEventListeners();
  loadUserPreferences();
  populateTrendingTags();
  populateDashboard();
  populateAdvancedSettings();
  populateAnalytics();
  initializeCharts();
  showNotification('Welcome to PersonaSearch! Your AI-powered search experience is ready.', 'success');
}

// Event Listeners Setup
function setupEventListeners() {
  // Navigation
  elements.navButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const section = e.currentTarget.dataset.section;
      navigateToSection(section);
    });
  });
  
  // Theme Toggle
  elements.themeToggle.addEventListener('click', toggleTheme);
  
  // Search
  elements.searchBtn.addEventListener('click', performSearch);
  elements.feelingLuckyBtn.addEventListener('click', feelingLucky);
  elements.voiceSearchBtn.addEventListener('click', startVoiceSearch);
  
  // Search Input
  elements.searchInput.addEventListener('input', handleSearchInput);
  elements.searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performSearch();
  });
  elements.searchInput.addEventListener('focus', showSearchSuggestions);
  elements.searchInput.addEventListener('blur', () => {
    setTimeout(() => hideSearchSuggestions(), 200);
  });
  
  // Search Engines
  elements.engineButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      selectSearchEngine(e.currentTarget.dataset.engine);
    });
  });
  
  // Dashboard
  if (elements.clearHistoryBtn) {
    elements.clearHistoryBtn.addEventListener('click', clearSearchHistory);
  }
  
  // Advanced Settings
  if (elements.languageSelect) {
    elements.languageSelect.addEventListener('change', updatePreferences);
  }
  if (elements.regionSelect) {
    elements.regionSelect.addEventListener('change', updatePreferences);
  }
  if (elements.safeSearchSelect) {
    elements.safeSearchSelect.addEventListener('change', updatePreferences);
  }
  if (elements.aiStyleSelect) {
    elements.aiStyleSelect.addEventListener('change', updatePreferences);
  }
  if (elements.personalizationRange) {
    elements.personalizationRange.addEventListener('input', updatePreferences);
  }
  if (elements.exportDataBtn) {
    elements.exportDataBtn.addEventListener('click', exportUserData);
  }
  
  // AI Assistant
  if (elements.closeAssistant) {
    elements.closeAssistant.addEventListener('click', closeAiAssistant);
  }
  if (elements.sendAiMessage) {
    elements.sendAiMessage.addEventListener('click', sendAiMessage);
  }
  if (elements.aiInput) {
    elements.aiInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendAiMessage();
    });
  }
  
  // Modal backdrop clicks
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-backdrop')) {
      closeModals();
    }
  });
}

// Navigation Functions
function navigateToSection(sectionName) {
  // Update nav buttons
  elements.navButtons.forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.section === sectionName) {
      btn.classList.add('active');
    }
  });
  
  // Update sections
  elements.sections.forEach(section => {
    section.classList.remove('active');
    if (section.id === sectionName) {
      section.classList.add('active');
    }
  });
  
  currentState.activeSection = sectionName;
  
  // Section-specific initialization
  if (sectionName === 'dashboard') {
    refreshDashboard();
  } else if (sectionName === 'analytics') {
    refreshAnalytics();
  }
}

// Theme Management
function toggleTheme() {
  const body = document.body;
  const currentTheme = body.getAttribute('data-color-scheme') || 'light';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  
  body.setAttribute('data-color-scheme', newTheme);
  currentState.theme = newTheme;
  
  // Save preference
  appData.user.preferences.theme = newTheme;
  saveUserPreferences();
  
  // Update theme icon
  elements.themeToggle.textContent = newTheme === 'light' ? '🌙' : '☀';
  
  showNotification(Switched to ${newTheme} theme, 'success');
}

// Search Functions
function selectSearchEngine(engine) {
  elements.engineButtons.forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.engine === engine) {
      btn.classList.add('active');
    }
  });
  
  currentState.currentEngine = engine;
  showNotification(Switched to ${appData.searchEngines[engine].name}, 'success');
}

function handleSearchInput(e) {
  const query = e.target.value.trim();
  if (query.length > 2) {
    showSearchSuggestions();
  } else {
    hideSearchSuggestions();
  }
}

function showSearchSuggestions() {
  const query = elements.searchInput.value.trim().toLowerCase();
  if (query.length < 2) return;
  
  const suggestions = appData.searchSuggestions.filter(suggestion => 
    suggestion.toLowerCase().includes(query)
  ).slice(0, 5);
  
  if (suggestions.length === 0) return;
  
  const html = suggestions.map(suggestion => `
    <div class="suggestion-item" onclick="selectSuggestion('${suggestion}')">
      <span>🔍</span>
      <span>${suggestion}</span>
    </div>
  `).join('');
  
  elements.searchSuggestions.innerHTML = html;
  elements.searchSuggestions.classList.add('show');
}

function hideSearchSuggestions() {
  elements.searchSuggestions.classList.remove('show');
}

function selectSuggestion(suggestion) {
  elements.searchInput.value = suggestion;
  hideSearchSuggestions();
  performSearch();
}

async function performSearch() {
  const query = elements.searchInput.value.trim();
  if (!query || currentState.isSearching) return;
  
  currentState.isSearching = true;
  showLoadingModal();
  
  // Add to search history
  addToSearchHistory(query);
  
  // Simulate API delay
  await delay(1500 + Math.random() * 1500);
  
  // Generate mock results
  const results = generateSearchResults(query);
  currentState.searchResults = results;
  
  hideLoadingModal();
  displaySearchResults(results, query);
  currentState.isSearching = false;
  
  hideSearchSuggestions();
  showNotification(Found ${results.length} results for "${query}", 'success');
}

function generateSearchResults(query) {
  const baseResults = appData.mockResults.webResults;
  const engineType = currentState.currentEngine;
  
  // Generate dynamic results based on query and engine
  return baseResults.map((result, index) => ({
    ...result,
    title: result.title.replace(/Machine Learning/g, query.charAt(0).toUpperCase() + query.slice(1)),
    description: result.description.replace(/machine learning/g, query.toLowerCase()),
    engine: engineType,
    relevanceScore: Math.random() * 100,
    timestamp: new Date().toISOString()
  })).concat([
    {
      title: ${query} - Comprehensive Guide and Best Practices,
      url: https://example.com/${query.replace(/\s+/g, '-').toLowerCase()},
      description: Detailed guide covering everything you need to know about ${query}, including practical examples, case studies, and expert insights.,
      domain: "example.com",
      type: "guide",
      rating: 4.6,
      engine: engineType,
      relevanceScore: Math.random() * 100,
      timestamp: new Date().toISOString()
    },
    {
      title: Latest ${query} News and Updates,
      url: https://news.example.com/${query.replace(/\s+/g, '-').toLowerCase()},
      description: Stay updated with the latest developments, trends, and news related to ${query} from industry experts and thought leaders.,
      domain: "news.example.com", 
      type: "news",
      rating: 4.4,
      engine: engineType,
      relevanceScore: Math.random() * 100,
      timestamp: new Date().toISOString()
    }
  ]);
}

function displaySearchResults(results, query) {
  const resultsHtml = `
    <div class="results-header">
      <div class="results-info">
        About ${results.length} results for "${query}" (${(Math.random() * 0.5 + 0.2).toFixed(2)} seconds)
      </div>
      <div class="results-filters">
        <button class="filter-btn active">All</button>
        <button class="filter-btn">Recent</button>
        <button class="filter-btn">Relevant</button>
        <button class="filter-btn">Popular</button>
      </div>
    </div>
    
    <div class="results-list">
      ${results.map(result => `
        <div class="result-item">
          <div class="result-header">
            <div>
              <div class="result-title">${result.title}</div>
              <div class="result-url">${result.domain}</div>
            </div>
            <div class="result-actions">
              <button class="result-action" onclick="saveResult('${result.title}')">💾 Save</button>
              <button class="result-action" onclick="shareResult('${result.title}')">📤 Share</button>
            </div>
          </div> 
          <div class="result-description">${result.description}</div>
          <div class="result-meta">
            <span>📊 Rating: ${result.rating}/5</span>
            <span>🕒 ${formatDate(result.timestamp)}</span>
            <span>🎯 ${result.relevanceScore.toFixed(1)}% relevant</span>
          </div>
        </div>
      `).join('')}
    </div>
  `;
  
  elements.searchResults.innerHTML = resultsHtml;
  elements.searchResults.classList.add('show');
  
  // Scroll to results
  elements.searchResults.scrollIntoView({ behavior: 'smooth' });
}

function feelingLucky() {
  const randomSuggestion = appData.searchSuggestions[Math.floor(Math.random() * appData.searchSuggestions.length)];
  elements.searchInput.value = randomSuggestion;
  performSearch();
}

function startVoiceSearch() {
  if ('webkitSpeechRecognition' in window) {
    const recognition = new webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = appData.user.preferences.language || 'en-US';
    
    recognition.onstart = () => {
      elements.voiceSearchBtn.textContent = '🔴';
      showNotification('Listening... Speak your search query', 'info');
    };
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      elements.searchInput.value = transcript;
      showNotification(Heard: "${transcript}", 'success');
      performSearch();
    };
    
    recognition.onerror = () => {
      showNotification('Voice recognition failed. Please try again.', 'error');
    };
    
    recognition.onend = () => {
      elements.voiceSearchBtn.textContent = '🎤';
    };
    
    recognition.start();
  } else {
    showNotification('Voice search not supported in this browser', 'warning');
  }
}

// Dashboard Functions
function populateDashboard() {
  populateSearchHistory();
  populateRecommendations();
  populateSavedSearches();
}

function populateSearchHistory() {
  if (!elements.searchHistory) return;
  
  const historyHtml = appData.user.searchHistory.map(item => `
    <div class="history-item" onclick="searchFromHistory('${item.query}')">
      <div>
        <div class="history-query">${item.query}</div>
        <div class="history-time">${formatDate(item.timestamp)}</div>
      </div>
      <div class="history-results">${item.results.toLocaleString()} results</div>
    </div>
  `).join('');
  
  elements.searchHistory.innerHTML = historyHtml;
}

function populateRecommendations() {
  if (!elements.recommendations) return;
  
  const recommendations = [
    "Based on your search history, you might be interested in 'Advanced AI Techniques'",
    "Trending in your field: 'Cybersecurity Automation Tools'",
    "Popular among similar users: 'Cloud Architecture Patterns'",
    "New content available: 'Machine Learning Ethics Guidelines'"
  ];
  
  const recommendationsHtml = recommendations.map(rec => `
    <div class="featured-item">
      <div class="featured-title">💡 AI Recommendation</div>
      <div class="featured-description">${rec}</div>
    </div>
  `).join('');
  
  elements.recommendations.innerHTML = recommendationsHtml;
}

function populateSavedSearches() {
  if (!elements.savedSearches) return;
  
  const savedHtml = appData.user.savedSearches.map(item => `
    <div class="history-item" onclick="searchFromHistory('${item.query}')">
      <div>
        <div class="history-query">⭐ ${item.query}</div>
        <div class="history-time">Saved ${formatDate(item.saved)}</div>
      </div>
      <div class="result-actions">
        <button class="result-action" onclick="removeSavedSearch('${item.query}')">🗑</button>
      </div>
    </div>
  `).join('');
  
  elements.savedSearches.innerHTML = savedHtml;
}

function refreshDashboard() {
  populateSearchHistory();
  if (elements.searchChart && typeof Chart !== 'undefined') {
    updateSearchChart();
  }
}

// Analytics Functions
function populateAnalytics() {
  populateGlobalTrends();
  populateFeaturedContent();
}

function populateGlobalTrends() {
  if (!elements.globalTrends) return;
  
  const trendsHtml = appData.trendingSearches.map(trend => `
    <div class="trend-item">
      <div class="trend-info">
        <div class="trend-topic">${trend.query}</div>
        <div class="trend-volume">${trend.volume} searches</div>
      </div>
      <div class="trend-change trend-up">${trend.trend}</div>
    </div>
  `).join('');
  
  elements.globalTrends.innerHTML = trendsHtml;
}

function populateFeaturedContent() {
  if (!elements.featuredContent) return;
  
  const contentHtml = appData.featuredContent.map(content => `
    <div class="featured-item">
      <div class="featured-title">${content.title}</div>
      <div class="featured-description">${content.description}</div>
      <div class="featured-meta">
        <span class="featured-type">${content.type}</span>
        <span>${content.readTime}</span>
      </div>
    </div>
  `).join('');
  
  elements.featuredContent.innerHTML = contentHtml;
}

function refreshAnalytics() {
  if (typeof Chart !== 'undefined') {
    updateVolumeChart();
    updateCategoriesChart();
  }
}

// Chart Functions
function initializeCharts() {
  if (typeof Chart === 'undefined') return;
  
  // Initialize search history chart
  if (elements.searchChart) {
    updateSearchChart();
  }
  
  // Initialize analytics charts
  if (elements.volumeChart) {
    updateVolumeChart();
  }
  
  if (elements.categoriesChart) {
    updateCategoriesChart();
  }
}

function updateSearchChart() {
  if (!elements.searchChart || typeof Chart === 'undefined') return;
  
  const ctx = elements.searchChart.getContext('2d');
  
  // Destroy existing chart
  if (elements.searchChart.chartInstance) {
    elements.searchChart.chartInstance.destroy();
  }
  
  const data = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Searches',
      data: [12, 19, 15, 25, 22, 18, 24],
      borderColor: '#1FB8CD',
      backgroundColor: 'rgba(31, 184, 205, 0.1)',
      tension: 0.4,
      fill: true
    }]
  };
  
  elements.searchChart.chartInstance = new Chart(ctx, {
    type: 'line',
    data: data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          }
        },
        x: {
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          }
        }
      }
    }
  });
}

function updateVolumeChart() {
  if (!elements.volumeChart || typeof Chart === 'undefined') return;
  
  const ctx = elements.volumeChart.getContext('2d');
  
  if (elements.volumeChart.chartInstance) {
    elements.volumeChart.chartInstance.destroy();
  }
  
  const data = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Search Volume',
      data: [1200, 1900, 1500, 2200, 1800, 2400],
      backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545'],
      borderWidth: 2,
      borderColor: '#ffffff'
    }]
  };
  
  elements.volumeChart.chartInstance = new Chart(ctx, {
    type: 'bar',
    data: data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}

function updateCategoriesChart() {
  if (!elements.categoriesChart || typeof Chart === 'undefined') return;
  
  const ctx = elements.categoriesChart.getContext('2d');
  
  if (elements.categoriesChart.chartInstance) {
    elements.categoriesChart.chartInstance.destroy();
  }
  
  const data = {
    labels: ['Technology', 'Science', 'Education', 'News', 'Entertainment'],
    datasets: [{
      data: [35, 25, 20, 12, 8],
      backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F', '#DB4545'],
      borderWidth: 2,
      borderColor: '#ffffff'
    }]
  };
  
  elements.categoriesChart.chartInstance = new Chart(ctx, {
    type: 'doughnut',
    data: data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    }
  });
}

// Trending Tags
function populateTrendingTags() {
  if (!elements.trendingTags) return;
  
  const tagsHtml = appData.trendingSearches.slice(0, 6).map(trend => `
    <div class="trending-tag" data-trend="${trend.trend}" onclick="searchTag('${trend.query}')">
      ${trend.query}
    </div>
  `).join('');
  
  elements.trendingTags.innerHTML = tagsHtml;
}

function searchTag(query) {
  elements.searchInput.value = query;
  performSearch();
}

// User Preferences
function loadUserPreferences() {
  const prefs = appData.user.preferences;
  
  // Apply theme
  document.body.setAttribute('data-color-scheme', prefs.theme);
  currentState.theme = prefs.theme;
  elements.themeToggle.textContent = prefs.theme === 'light' ? '🌙' : '☀';
  
  // Apply other preferences
  if (elements.languageSelect) elements.languageSelect.value = prefs.language;
  if (elements.regionSelect) elements.regionSelect.value = prefs.region;
  if (elements.safeSearchSelect) elements.safeSearchSelect.value = prefs.safeSearch ? 'strict' : 'moderate';
  if (elements.aiStyleSelect) elements.aiStyleSelect.value = prefs.aiStyle;
  if (elements.personalizationRange) elements.personalizationRange.value = prefs.personalization;
}

function updatePreferences() {
  const prefs = appData.user.preferences;
  
  if (elements.languageSelect) prefs.language = elements.languageSelect.value;
  if (elements.regionSelect) prefs.region = elements.regionSelect.value;
  if (elements.safeSearchSelect) prefs.safeSearch = elements.safeSearchSelect.value === 'strict';
  if (elements.aiStyleSelect) prefs.aiStyle = elements.aiStyleSelect.value;
  if (elements.personalizationRange) prefs.personalization = parseInt(elements.personalizationRange.value);
  
  saveUserPreferences();
  showNotification('Preferences updated successfully', 'success');
}

function saveUserPreferences() {
  // In a real app, this would save to backend/localStorage
  console.log('Preferences saved:', appData.user.preferences);
}

function populateAdvancedSettings() {
  // Populate form with current preferences
  loadUserPreferences();
}

// Utility Functions
function addToSearchHistory(query) {
  const historyItem = {
    query: query,
    timestamp: new Date().toISOString(),
    results: Math.floor(Math.random() * 500000) + 10000,
    engine: currentState.currentEngine
  };
  
  appData.user.searchHistory.unshift(historyItem);
  
  // Keep only last 20 searches
  if (appData.user.searchHistory.length > 20) {
    appData.user.searchHistory = appData.user.searchHistory.slice(0, 20);
  }
  
  // Update dashboard if visible
  if (currentState.activeSection === 'dashboard') {
    populateSearchHistory();
  }
}

function searchFromHistory(query) {
  elements.searchInput.value = query;
  navigateToSection('home');
  setTimeout(() => performSearch(), 100);
}

function clearSearchHistory() {
  appData.user.searchHistory = [];
  populateSearchHistory();
  showNotification('Search history cleared', 'success');
}

function saveResult(title) {
  showNotification("${title}" saved to your collection, 'success');
}

function shareResult(title) {
  if (navigator.share) {
    navigator.share({
      title: title,
      url: window.location.href
    });
  } else {
    // Fallback - copy to clipboard
    navigator.clipboard.writeText(window.location.href);
    showNotification('Link copied to clipboard', 'success');
  }
}

function removeSavedSearch(query) {
  appData.user.savedSearches = appData.user.savedSearches.filter(item => item.query !== query);
  populateSavedSearches();
  showNotification('Removed from saved searches', 'success');
}

function exportUserData() {
  const dataStr = JSON.stringify(appData.user, null, 2);
  const dataBlob = new Blob([dataStr], {type: 'application/json'});
  const url = URL.createObjectURL(dataBlob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = 'personasearch-data.json';
  link.click();
  
  URL.revokeObjectURL(url);
  showNotification('Data exported successfully', 'success');
}

function formatDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return ${diffDays} days ago;
  if (diffDays < 30) return ${Math.ceil(diffDays / 7)} weeks ago;
  
  return date.toLocaleDateString();
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// AI Assistant Functions
function openAiAssistant() {
  elements.aiAssistant.classList.remove('hidden');
  currentState.aiAssistantOpen = true;
  elements.aiInput.focus();
}

function closeAiAssistant() {
  elements.aiAssistant.classList.add('hidden');
  currentState.aiAssistantOpen = false;
}

function sendAiMessage() {
  const message = elements.aiInput.value.trim();
  if (!message) return;
  
  // Add user message
  addAiMessage(message, 'user');
  elements.aiInput.value = '';
  
  // Simulate AI response
  setTimeout(() => {
    const responses = [
      "I can help you find more specific information about that topic. Would you like me to run a targeted search?",
      "Based on your search history, I notice you're interested in this area. Here are some related suggestions...",
      "That's a great question! Let me search through the latest research and give you a comprehensive answer.",
      "I found several high-quality sources on this topic. Would you like me to summarize the key findings?"
    ];
    
    const response = responses[Math.floor(Math.random() * responses.length)];
    addAiMessage(response, 'assistant');
  }, 1500);
}

function addAiMessage(message, sender) {
  const messageDiv = document.createElement('div');
  messageDiv.className = ai-message ${sender};
  messageDiv.textContent = message;
  
  elements.aiConversation.appendChild(messageDiv);
  elements.aiConversation.scrollTop = elements.aiConversation.scrollHeight;
}

// Modal Functions
function showLoadingModal() {
  elements.loadingModal.classList.remove('hidden');
}

function hideLoadingModal() {
  elements.loadingModal.classList.add('hidden');
}

function closeModals() {
  elements.loadingModal.classList.add('hidden');
  elements.aiAssistant.classList.add('hidden');
  currentState.aiAssistantOpen = false;
}

// Notification System
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = notification ${type};
  
  notification.innerHTML = `
    <div class="notification-content">
      <div class="notification-message">${message}</div>
      <button class="notification-close" onclick="removeNotification(this)">×</button>
    </div>
  `;
  
  elements.notificationContainer.appendChild(notification);
  
  // Auto-remove after 5 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      removeNotification(notification.querySelector('.notification-close'));
    }
  }, 5000);
}

function removeNotification(button) {
  const notification = button.closest('.notification');
  if (notification) {
    notification.style.animation = 'notificationSlideOut 0.3s ease-in forwards';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }
}

// Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
  // Ctrl/Cmd + K to focus search
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    elements.searchInput.focus();
  }
  
  // Escape to close modals
  if (e.key === 'Escape') {
    closeModals();
    hideSearchSuggestions();
  }
  
  // Ctrl/Cmd + / to open AI assistant
  if ((e.ctrlKey || e.metaKey) && e.key === '/') {
    e.preventDefault();
    openAiAssistant();
  }
});

// Global Functions (for onclick handlers)
window.selectSuggestion = selectSuggestion;
window.searchTag = searchTag;
window.searchFromHistory = searchFromHistory;
window.saveResult = saveResult;
window.shareResult = shareResult;
window.removeSavedSearch = removeSavedSearch;
window.removeNotification = removeNotification;
window.openAiAssistant = openAiAssistant;

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', initializeApp);

// Add CSS for notification slide out animation
const style = document.createElement('style');
style.textContent = `
  @keyframes notificationSlideOut {
    from { 
      opacity: 1; 
      transform: translateX(0); 
    }
    to { 
      opacity: 0; 
      transform: translateX(100%); 
    }
  }
`;
document.head.appendChild(style);
