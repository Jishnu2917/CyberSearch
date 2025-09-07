class CyberSearch {
    constructor() {
        this.currentTheme = 'cyberpunk';
        this.soundEnabled = true;
        this.searchHistory = [];
        this.newsPreferences = ['cybersecurity', 'artificial-intelligence', 'technology', 'privacy'];
        this.currentPage = 'homepage';
        
        this.searchSuggestions = [
            "SQL injection vulnerability",
            "Zero-day exploit",
            "Advanced persistent threat",
            "Machine learning security",
            "Penetration testing tools",
            "Cybersecurity frameworks",
            "Incident response plan",
            "Network security monitoring",
            "Threat intelligence",
            "Security automation",
            "Cloud security best practices",
            "Cryptocurrency security",
            "IoT security risks",
            "GDPR compliance",
            "Ransomware protection",
            "Social engineering attacks",
            "Vulnerability assessment",
            "Security awareness training",
            "Digital forensics tools",
            "Secure coding practices"
        ];

        this.sampleNewsData = [
            {
                title: "New Critical Vulnerability Discovered in Popular Web Framework",
                description: "Security researchers have identified a critical remote code execution vulnerability affecting millions of applications worldwide. The vulnerability allows attackers to execute arbitrary code on affected systems.",
                category: "cybersecurity",
                source: "Security Today",
                publishedAt: "2025-01-07T15:30:00Z",
                url: "#"
            },
            {
                title: "AI-Powered Threat Detection Reduces Security Incidents by 75%",
                description: "Enterprise organizations report significant improvements in threat detection and response times using machine learning algorithms. The technology can identify patterns that traditional security tools miss.",
                category: "artificial-intelligence",
                source: "TechCrunch",
                publishedAt: "2025-01-07T12:45:00Z",
                url: "#"
            },
            {
                title: "Quantum Computing Threatens Current Encryption Standards",
                description: "Experts warn that advances in quantum computing could render current cryptographic methods obsolete within the next decade. Organizations need to prepare for quantum-safe encryption.",
                category: "technology",
                source: "MIT Technology Review",
                publishedAt: "2025-01-07T09:15:00Z",
                url: "#"
            },
            {
                title: "Major Data Breach Exposes 50 Million User Records",
                description: "A sophisticated attack on a major cloud provider has resulted in the exposure of sensitive customer data. The breach highlights the importance of robust security measures.",
                category: "cybersecurity",
                source: "InfoSec Daily",
                publishedAt: "2025-01-07T08:20:00Z",
                url: "#"
            },
            {
                title: "New Privacy Regulations Coming to Digital Platforms",
                description: "Governments worldwide are implementing stricter privacy regulations that will impact how tech companies handle user data. Compliance deadlines are approaching rapidly.",
                category: "privacy",
                source: "Privacy Today",
                publishedAt: "2025-01-07T07:15:00Z",
                url: "#"
            },
            {
                title: "Blockchain Technology Revolutionizes Supply Chain Security",
                description: "Companies are adopting blockchain solutions to enhance supply chain transparency and security. The technology provides immutable records of transactions.",
                category: "technology",
                source: "Blockchain News",
                publishedAt: "2025-01-06T16:30:00Z",
                url: "#"
            }
        ];

        this.init();
    }

    init() {
        console.log('Initializing CyberSearch...');
        this.setupMatrixRain();
        this.setupCursorTrail();
        this.setupEventListeners();
        this.setupKeyboardShortcuts();
        this.setupVoiceSearch();
        this.setupGoogleCSE();
        this.showHomePage();
        console.log('CyberSearch initialized successfully');
    }

    setupMatrixRain() {
        const canvas = document.getElementById('matrix-rain');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        
        resizeCanvas();

        const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
        const columns = Math.floor(canvas.width / 20);
        const drops = new Array(columns).fill(0);

        const drawMatrix = () => {
            ctx.fillStyle = this.currentTheme === 'matrix' ? 'rgba(0, 17, 0, 0.05)' : 'rgba(0, 0, 17, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            const primaryColor = this.currentTheme === 'matrix' ? '#00FF41' : '#00D4FF';
            ctx.fillStyle = primaryColor;
            ctx.font = '15px Share Tech Mono';

            for (let i = 0; i < drops.length; i++) {
                const text = chars[Math.floor(Math.random() * chars.length)];
                ctx.fillText(text, i * 20, drops[i] * 20);

                if (drops[i] * 20 > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        };

        setInterval(drawMatrix, 35);
        window.addEventListener('resize', resizeCanvas);
    }

    setupCursorTrail() {
        const trail = [];
        let mouseX = 0, mouseY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            trail.push({ x: mouseX, y: mouseY, life: 20 });
            if (trail.length > 10) trail.shift();
        });

        const animateTrail = () => {
            const trailContainer = document.getElementById('cursor-trail');
            if (trailContainer) {
                trailContainer.innerHTML = '';

                trail.forEach((point, index) => {
                    const dot = document.createElement('div');
                    dot.style.position = 'fixed';
                    dot.style.left = point.x + 'px';
                    dot.style.top = point.y + 'px';
                    dot.style.width = '4px';
                    dot.style.height = '4px';
                    dot.style.backgroundColor = this.currentTheme === 'matrix' ? '#00FF41' : '#00D4FF';
                    dot.style.borderRadius = '50%';
                    dot.style.pointerEvents = 'none';
                    dot.style.opacity = (point.life / 20) * 0.7;
                    dot.style.transform = `scale(${point.life / 20})`;
                    dot.style.transition = 'all 0.1s ease';
                    dot.style.zIndex = '9998';
                    trailContainer.appendChild(dot);

                    point.life--;
                });
            }

            requestAnimationFrame(animateTrail);
        };
        animateTrail();
    }

    setupEventListeners() {
        console.log('Setting up event listeners...');

        // Theme toggle
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Theme toggle clicked');
                this.toggleTheme();
            });
        }

        // Settings modal
        const settingsBtn = document.getElementById('settings-btn');
        const closeSettings = document.getElementById('close-settings');
        if (settingsBtn) {
            settingsBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Settings button clicked');
                this.showModal('settings-modal');
            });
        }
        if (closeSettings) {
            closeSettings.addEventListener('click', () => {
                this.hideModal('settings-modal');
            });
        }

        // Shortcuts modal
        const shortcutsBtn = document.getElementById('shortcuts-btn');
        const closeShortcuts = document.getElementById('close-shortcuts');
        if (shortcutsBtn) {
            shortcutsBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Shortcuts button clicked');
                this.showModal('shortcuts-modal');
            });
        }
        if (closeShortcuts) {
            closeShortcuts.addEventListener('click', () => {
                this.hideModal('shortcuts-modal');
            });
        }

        // Search functionality
        const searchBtn = document.getElementById('search-btn');
        const searchInput = document.getElementById('search-input');
        
        if (searchBtn) {
            searchBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Search button clicked');
                this.performSearch();
            });
        }

        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    console.log('Search input enter pressed');
                    this.performSearch();
                }
            });

            // Search input focus/blur for suggestions and history
            searchInput.addEventListener('input', (e) => {
                this.showSuggestions(e.target.value);
            });

            searchInput.addEventListener('focus', () => {
                this.showSearchHistory();
            });

            searchInput.addEventListener('blur', () => {
                setTimeout(() => {
                    this.hideSuggestions();
                    this.hideSearchHistory();
                }, 200);
            });
        }

        // Discover button
        const discoverBtn = document.getElementById('discover-btn');
        if (discoverBtn) {
            discoverBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Discover button clicked');
                this.showNewsPage();
            });
        }

        // Back buttons
        const backToHome = document.getElementById('back-to-home');
        const backToHomeNews = document.getElementById('back-to-home-news');
        
        if (backToHome) {
            backToHome.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Back to home clicked');
                this.showHomePage();
            });
        }
        
        if (backToHomeNews) {
            backToHomeNews.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Back to home from news clicked');
                this.showHomePage();
            });
        }

        // News filters
        document.querySelectorAll('.news-filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('News filter clicked:', btn.dataset.category);
                document.querySelectorAll('.news-filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.filterNews(btn.dataset.category);
            });
        });

        // Modal overlays
        document.querySelectorAll('.modal-overlay').forEach(overlay => {
            overlay.addEventListener('click', (e) => {
                e.preventDefault();
                const modal = overlay.parentElement;
                if (modal) {
                    modal.classList.add('hidden');
                }
            });
        });

        // Sound toggle
        const soundToggle = document.getElementById('sound-toggle');
        if (soundToggle) {
            soundToggle.addEventListener('change', (e) => {
                this.soundEnabled = e.target.checked;
                console.log('Sound toggle changed:', this.soundEnabled);
            });
        }

        // Clear history
        const clearHistoryBtn = document.getElementById('clear-history-btn');
        if (clearHistoryBtn) {
            clearHistoryBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.clearSearchHistory();
            });
        }

        // Voice search button
        const voiceBtn = document.getElementById('voice-btn');
        if (voiceBtn) {
            voiceBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Voice button clicked');
                this.startVoiceSearch();
            });
        }

        // Results page search
        const searchBtnResults = document.getElementById('search-btn-results');
        const searchInputResults = document.getElementById('search-input-results');
        
        if (searchBtnResults) {
            searchBtnResults.addEventListener('click', (e) => {
                e.preventDefault();
                const query = document.getElementById('search-input-results').value;
                if (query.trim()) {
                    this.executeGoogleSearch(query);
                }
            });
        }

        if (searchInputResults) {
            searchInputResults.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    const query = e.target.value;
                    if (query.trim()) {
                        this.executeGoogleSearch(query);
                    }
                }
            });
        }

        console.log('Event listeners setup complete');
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Focus search with '/'
            if (e.key === '/' && !e.target.matches('input, textarea')) {
                e.preventDefault();
                const searchInput = document.getElementById('search-input');
                if (searchInput) {
                    searchInput.focus();
                }
            }

            // Clear search/go home with 'Escape'
            if (e.key === 'Escape') {
                if (this.currentPage === 'homepage') {
                    const searchInput = document.getElementById('search-input');
                    if (searchInput) {
                        searchInput.value = '';
                        searchInput.blur();
                    }
                } else {
                    this.showHomePage();
                }
            }

            // Voice search with Ctrl+K
            if (e.ctrlKey && e.key === 'k') {
                e.preventDefault();
                this.startVoiceSearch();
            }

            // Show shortcuts with '?'
            if (e.key === '?' && !e.target.matches('input, textarea')) {
                e.preventDefault();
                this.showModal('shortcuts-modal');
            }

            // Discover news with Ctrl+D
            if (e.ctrlKey && e.key === 'd') {
                e.preventDefault();
                this.showNewsPage();
            }

            // Search history with Ctrl+H
            if (e.ctrlKey && e.key === 'h') {
                e.preventDefault();
                this.showSearchHistory();
                const searchInput = document.getElementById('search-input');
                if (searchInput) {
                    searchInput.focus();
                }
            }

            // Settings with Ctrl+,
            if (e.ctrlKey && e.key === ',') {
                e.preventDefault();
                this.showModal('settings-modal');
            }
        });
    }

    setupVoiceSearch() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.lang = 'en-US';

            this.recognition.onstart = () => {
                console.log('Voice recognition started');
                const voiceBtn = document.getElementById('voice-btn');
                if (voiceBtn) {
                    voiceBtn.classList.add('active');
                }
            };

            this.recognition.onresult = (event) => {
                const result = event.results[0][0].transcript;
                console.log('Voice recognition result:', result);
                const searchInput = document.getElementById('search-input');
                if (searchInput) {
                    searchInput.value = result;
                    this.performSearch();
                }
            };

            this.recognition.onerror = (event) => {
                console.log('Voice recognition error:', event.error);
            };

            this.recognition.onend = () => {
                console.log('Voice recognition ended');
                const voiceBtn = document.getElementById('voice-btn');
                if (voiceBtn) {
                    voiceBtn.classList.remove('active');
                }
            };
        }
    }

    setupGoogleCSE() {
        // Wait for Google CSE to load
        const checkCSE = () => {
            if (window.google && window.google.search) {
                console.log('Google CSE loaded successfully');
                this.customizeGoogleCSE();
            } else {
                setTimeout(checkCSE, 100);
            }
        };
        checkCSE();
    }

    customizeGoogleCSE() {
        // Apply custom styling to Google CSE elements
        const observer = new MutationObserver(() => {
            const cseElements = document.querySelectorAll('.gsc-control-cse');
            cseElements.forEach(element => {
                if (!element.hasAttribute('data-customized')) {
                    element.setAttribute('data-customized', 'true');
                    this.applyCSECustomization();
                }
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    applyCSECustomization() {
        // Hide the default search box since we have our own
        const searchBoxes = document.querySelectorAll('.gsc-search-box');
        searchBoxes.forEach(box => {
            box.style.display = 'none';
        });
    }

    startVoiceSearch() {
        if (this.recognition) {
            try {
                this.recognition.start();
                console.log('Starting voice recognition');
            } catch (error) {
                console.log('Voice recognition error:', error);
                alert('Voice search is not available. Please try again.');
            }
        } else {
            alert('Voice search is not supported in your browser.');
        }
    }

    toggleTheme() {
        console.log('Toggling theme from:', this.currentTheme);
        this.currentTheme = this.currentTheme === 'cyberpunk' ? 'matrix' : 'cyberpunk';
        document.body.setAttribute('data-theme', this.currentTheme);
        
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            themeIcon.textContent = this.currentTheme === 'matrix' ? '🔋' : '🌙';
        }
        
        console.log('Theme toggled to:', this.currentTheme);
    }

    performSearch() {
        const searchInput = document.getElementById('search-input');
        if (!searchInput) return;
        
        const query = searchInput.value.trim();
        console.log('Performing search for:', query);
        
        if (!query) {
            console.log('Empty search query, returning');
            return;
        }

        this.addToSearchHistory(query);
        this.showSearchPage();
        this.executeGoogleSearch(query);
    }

    executeGoogleSearch(query) {
        console.log('Executing Google search for:', query);
        this.showLoading();
        
        // Update the results search input
        const resultsInput = document.getElementById('search-input-results');
        if (resultsInput) {
            resultsInput.value = query;
        }
        
        // Trigger Google CSE search
        if (window.google && window.google.search && window.google.search.cse) {
            try {
                window.google.search.cse.element.clearAllResults();
                window.google.search.cse.element.execute(query);
                console.log('Google CSE search executed');
            } catch (error) {
                console.log('Google CSE error, trying fallback method:', error);
                // Fallback: programmatically set the search query
                setTimeout(() => {
                    const searchInput = document.querySelector('.gsc-input');
                    if (searchInput) {
                        searchInput.value = query;
                        const searchButton = document.querySelector('.gsc-search-button');
                        if (searchButton) {
                            searchButton.click();
                        }
                    }
                }, 500);
            }
        } else {
            console.log('Google CSE not available, showing demo results');
            this.showDemoResults(query);
        }

        // Hide loading after a delay
        setTimeout(() => {
            this.hideLoading();
            this.updateResultsCount(query);
        }, 2000);
    }

    showDemoResults(query) {
        const resultsContainer = document.querySelector('.gcse-search');
        if (resultsContainer) {
            resultsContainer.innerHTML = `
                <div class="demo-results">
                    <div class="gsc-result">
                        <div class="gs-title"><a href="#" target="_blank">${query} - Cybersecurity Framework Guide</a></div>
                        <div class="gs-snippet">Comprehensive guide to implementing ${query} in modern cybersecurity frameworks. Learn about best practices, tools, and methodologies for enhanced security posture.</div>
                        <div class="gs-visibleUrl">cybersec-guide.com/frameworks/${query.toLowerCase().replace(' ', '-')}</div>
                    </div>
                    <div class="gsc-result">
                        <div class="gs-title"><a href="#" target="_blank">${query} - Latest Threat Intelligence</a></div>
                        <div class="gs-snippet">Recent developments and threat intelligence reports related to ${query}. Stay updated with the latest security trends and vulnerabilities in the cybersecurity landscape.</div>
                        <div class="gs-visibleUrl">threat-intel.io/reports/${query.toLowerCase().replace(' ', '-')}</div>
                    </div>
                    <div class="gsc-result">
                        <div class="gs-title"><a href="#" target="_blank">${query} - Security Tools & Solutions</a></div>
                        <div class="gs-snippet">Discover cutting-edge security tools and solutions for ${query}. Compare features, pricing, and implementation strategies for your organization.</div>
                        <div class="gs-visibleUrl">sectools.net/solutions/${query.toLowerCase().replace(' ', '-')}</div>
                    </div>
                </div>
            `;
        }
    }

    showLoading() {
        const loadingSpinner = document.getElementById('loading-spinner');
        if (loadingSpinner) {
            loadingSpinner.classList.remove('hidden');
        }
    }

    hideLoading() {
        const loadingSpinner = document.getElementById('loading-spinner');
        if (loadingSpinner) {
            loadingSpinner.classList.add('hidden');
        }
    }

    updateResultsCount(query) {
        const resultsCount = document.getElementById('results-count');
        if (resultsCount) {
            resultsCount.textContent = `Results for "${query}"`;
        }
    }

    addToSearchHistory(query) {
        if (!this.searchHistory.includes(query)) {
            this.searchHistory.unshift(query);
            if (this.searchHistory.length > 10) {
                this.searchHistory.pop();
            }
        }
        console.log('Search history updated:', this.searchHistory);
    }

    showSuggestions(query) {
        if (!query.trim()) {
            this.hideSuggestions();
            return;
        }

        const suggestions = this.searchSuggestions.filter(s => 
            s.toLowerCase().includes(query.toLowerCase())
        ).slice(0, 5);

        if (suggestions.length === 0) {
            this.hideSuggestions();
            return;
        }

        const dropdown = document.getElementById('suggestions-dropdown');
        const list = dropdown.querySelector('.suggestions-list');
        
        if (dropdown && list) {
            list.innerHTML = '';
            suggestions.forEach(suggestion => {
                const item = document.createElement('div');
                item.className = 'suggestion-item';
                item.textContent = suggestion;
                item.addEventListener('click', () => {
                    const searchInput = document.getElementById('search-input');
                    if (searchInput) {
                        searchInput.value = suggestion;
                        this.performSearch();
                    }
                });
                list.appendChild(item);
            });

            dropdown.classList.remove('hidden');
        }
    }

    hideSuggestions() {
        const dropdown = document.getElementById('suggestions-dropdown');
        if (dropdown) {
            dropdown.classList.add('hidden');
        }
    }

    showSearchHistory() {
        if (this.searchHistory.length === 0) return;

        const dropdown = document.getElementById('history-dropdown');
        const list = dropdown.querySelector('.history-list');
        
        if (dropdown && list) {
            list.innerHTML = '';
            this.searchHistory.forEach(query => {
                const item = document.createElement('div');
                item.className = 'history-item';
                item.textContent = query;
                item.addEventListener('click', () => {
                    const searchInput = document.getElementById('search-input');
                    if (searchInput) {
                        searchInput.value = query;
                        this.performSearch();
                    }
                });
                list.appendChild(item);
            });

            dropdown.classList.remove('hidden');
        }
    }

    hideSearchHistory() {
        const dropdown = document.getElementById('history-dropdown');
        if (dropdown) {
            dropdown.classList.add('hidden');
        }
    }

    clearSearchHistory() {
        this.searchHistory = [];
        this.hideSearchHistory();
        console.log('Search history cleared');
    }

    showHomePage() {
        console.log('Showing homepage');
        this.currentPage = 'homepage';
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        const homepage = document.getElementById('homepage');
        if (homepage) {
            homepage.classList.add('active');
        }
    }

    showSearchPage() {
        console.log('Showing search page');
        this.currentPage = 'search';
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        const searchPage = document.getElementById('search-page');
        if (searchPage) {
            searchPage.classList.add('active');
        }
    }

    showNewsPage() {
        console.log('Showing news page');
        this.currentPage = 'news';
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        const newsPage = document.getElementById('news-page');
        if (newsPage) {
            newsPage.classList.add('active');
            this.loadNews();
        }
    }

    loadNews() {
        console.log('Loading news...');
        const loading = document.getElementById('news-loading');
        const content = document.getElementById('news-content');
        
        if (loading) loading.classList.remove('hidden');
        if (content) content.innerHTML = '';

        // Simulate loading
        setTimeout(() => {
            this.displayNews(this.sampleNewsData);
            if (loading) loading.classList.add('hidden');
            console.log('News loaded successfully');
        }, 1500);
    }

    displayNews(newsData) {
        const content = document.getElementById('news-content');
        if (!content) return;
        
        content.innerHTML = '';

        newsData.forEach(article => {
            const card = this.createNewsCard(article);
            content.appendChild(card);
        });

        console.log('News displayed:', newsData.length, 'articles');
    }

    createNewsCard(article) {
        const card = document.createElement('div');
        card.className = 'news-card';
        card.setAttribute('data-category', article.category);

        const publishedDate = new Date(article.publishedAt).toLocaleDateString();
        
        card.innerHTML = `
            <div class="news-card-title">${article.title}</div>
            <div class="news-card-description">${article.description}</div>
            <div class="news-card-meta">
                <span class="news-card-category">${this.formatCategory(article.category)}</span>
                <span>${article.source} • ${publishedDate}</span>
            </div>
        `;

        card.addEventListener('click', () => {
            if (article.url && article.url !== '#') {
                window.open(article.url, '_blank');
            }
        });

        return card;
    }

    formatCategory(category) {
        return category.split('-').map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
    }

    filterNews(category) {
        console.log('Filtering news by category:', category);
        const cards = document.querySelectorAll('.news-card');
        
        cards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    showModal(modalId) {
        console.log('Showing modal:', modalId);
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('hidden');
        }
    }

    hideModal(modalId) {
        console.log('Hiding modal:', modalId);
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('hidden');
        }
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing CyberSearch...');
    window.cyberSearch = new CyberSearch();
});

// Terminal Easter Egg
let terminalSequence = '';
document.addEventListener('keydown', (e) => {
    terminalSequence += e.key;
    if (terminalSequence.includes('cyberterminal')) {
        terminalSequence = '';
        showTerminalEasterEgg();
    }
    if (terminalSequence.length > 20) {
        terminalSequence = terminalSequence.slice(-10);
    }
});

function showTerminalEasterEgg() {
    const terminal = document.createElement('div');
    terminal.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.95);
        color: #00ff41;
        padding: 2rem;
        border-radius: 10px;
        font-family: 'Share Tech Mono', monospace;
        z-index: 10000;
        border: 1px solid #00ff41;
        box-shadow: 0 0 20px rgba(0, 255, 65, 0.5);
        min-width: 400px;
    `;
    
    const messages = [
        'SYSTEM ACCESS GRANTED...',
        'INITIALIZING NEURAL LINK...',
        'CONNECTING TO THE GRID...',
        'CYBERSEARCH PROTOCOL ACTIVE',
        'WELCOME TO THE MATRIX, NEO.',
        '',
        'Type "cyberterminal" to access this terminal again.',
        '',
        'Press any key to continue...'
    ];
    
    let messageIndex = 0;
    const messageContainer = document.createElement('div');
    terminal.appendChild(messageContainer);
    
    const typeMessage = () => {
        if (messageIndex < messages.length) {
            messageContainer.innerHTML += messages[messageIndex] + '<br>';
            messageIndex++;
            setTimeout(typeMessage, 800);
        }
    };
    
    document.body.appendChild(terminal);
    typeMessage();
    
    const closeTerminal = () => {
        document.body.removeChild(terminal);
        document.removeEventListener('keydown', closeTerminal);
        document.removeEventListener('click', closeTerminal);
    };
    
    setTimeout(() => {
        document.addEventListener('keydown', closeTerminal);
        document.addEventListener('click', closeTerminal);
    }, messages.length * 800);
    
    console.log('Terminal easter egg activated');
}