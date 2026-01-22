// Main JavaScript for Realtor.com Replica

document.addEventListener('DOMContentLoaded', function() {
    // Search Tab Functionality
    initializeSearchTabs();

    // Navigation Highlighting
    initializeNavigation();

    // Typewriter Animation
    initializeTypewriter();

    // Search Form Submission
    initializeSearchForm();

    // Card Interactions
    initializeCardInteractions();

    // Header Button Interactions
    initializeHeaderButtons();

    // Smooth Scrolling for anchor links
    initializeSmoothScrolling();
});

// Hero Tab Switching
function initializeSearchTabs() {
    const heroTabs = document.querySelectorAll('.hero-tab');

    heroTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            heroTabs.forEach(t => t.classList.remove('active'));

            // Add active class to clicked tab
            this.classList.add('active');

            // Update search placeholder based on tab
            const tabType = this.dataset.tab;
            updateSearchPlaceholder(tabType);

            console.log(`Switched to ${tabType} search`);
        });
    });
}

// Update search placeholder based on active tab
function updateSearchPlaceholder(tabType) {
    const searchInput = document.querySelector('.hero-search-input');
    if (!searchInput) return;

    const placeholders = {
        buy: 'City, Address, School, Agent, ZIP',
        rent: 'City, Neighborhood, Address, School, ZIP',
        sell: 'City, Address, School, Agent, ZIP',
        loans: 'Enter your location for home loan options',
        agents: 'City, ZIP or Agent Name',
        home: 'Enter your home address'
    };

    searchInput.placeholder = placeholders[tabType] || placeholders.buy;
}

// Navigation Highlighting and Active State
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateY(-1px)';
            }
        });

        link.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateY(0)';
            }
        });

        // Add click handler for navigation
        link.addEventListener('click', function(e) {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));

            // Add active class to clicked link
            this.classList.add('active');

            console.log('Navigation clicked:', this.textContent.trim());
            // In a real app, this would navigate to the appropriate page
        });
    });
}

// Typewriter Animation for Search Placeholder
function initializeTypewriter() {
    const searchInput = document.querySelector('.hero-search-input');
    if (!searchInput) return;

    const placeholderTexts = [
        "800k 4bed 3bath in Maricopa County",
        "Describe the type of home you want to search",
        "Single-story home under 700K in Texas",
        "Describe your dream home that you wish to live in"
    ];

    let currentTextIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;
    let typingSpeed = 60; // milliseconds

    function typeWriter() {
        const currentText = placeholderTexts[currentTextIndex];

        if (!isDeleting) {
            // Typing effect
            searchInput.placeholder = currentText.substring(0, currentCharIndex + 1);
            currentCharIndex++;

            if (currentCharIndex === currentText.length) {
                // Pause at end of text
                isDeleting = true;
                setTimeout(typeWriter, 2000); // Pause for 2 seconds
                return;
            }
        } else {
            // Deleting effect
            searchInput.placeholder = currentText.substring(0, currentCharIndex);
            currentCharIndex--;

            if (currentCharIndex < 0) {
                // Move to next text
                isDeleting = false;
                currentTextIndex = (currentTextIndex + 1) % placeholderTexts.length;
                currentCharIndex = 0;
                setTimeout(typeWriter, 500); // Pause before starting next text
                return;
            }
            typingSpeed = 30; // Faster when deleting
        }

        setTimeout(typeWriter, typingSpeed);
    }

    // Start the animation
    typeWriter();
}

// Search Form Submission
function initializeSearchForm() {
    const searchSubmitBtn = document.querySelector('.hero-search-btn');

    if (searchSubmitBtn) {
        searchSubmitBtn.addEventListener('click', handleSearchSubmit);
    }

    // Also handle Enter key in search input
    const searchInput = document.querySelector('.hero-search-input');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                handleSearchSubmit(e);
            }
        });
    }
}

function handleSearchSubmit(e) {
    e.preventDefault();

    const locationInput = document.querySelector('.hero-search-input');
    const activeTab = document.querySelector('.hero-tab.active');
    const searchType = activeTab ? activeTab.dataset.tab : 'buy';

    const location = locationInput ? locationInput.value.trim() : '';

    if (location) {
        console.log(`Searching for ${searchType} properties in:`, location);

        // Show loading state
        setSearchLoading(true);

        // Simulate search delay (in real app, this would be an API call)
        setTimeout(() => {
            setSearchLoading(false);
            alert(`Found properties for ${searchType} in: ${location}`);
        }, 1000);
    } else {
        alert('Please enter a location to search');
        if (locationInput) locationInput.focus();
    }
}

// Card Interactions
function initializeCardInteractions() {
    // Home cards
    const homeCards = document.querySelectorAll('.home-card');
    homeCards.forEach(card => {
        card.addEventListener('click', function() {
            const price = this.querySelector('.home-price').textContent;
            const address = this.querySelector('.home-address').textContent;
            console.log('Home card clicked:', price, address);

            // Placeholder: Navigate to property details page
            alert(`Viewing details for ${address} - ${price}`);
        });
    });

    // Category cards
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const categoryName = this.querySelector('h3').textContent;
            const categoryCount = this.querySelector('.category-count').textContent;
            console.log('Category card clicked:', categoryName);

            // Placeholder: Navigate to category-specific search
            alert(`Viewing ${categoryCount} ${categoryName} in Kirkland`);
        });
    });

    // City cards
    const cityCards = document.querySelectorAll('.browse-cities .city-card');
    cityCards.forEach(card => {
        card.addEventListener('click', function() {
            const cityName = this.querySelector('h3').textContent;
            console.log('City card clicked:', cityName);

            // Placeholder: Navigate to city-specific search
            alert(`Searching homes in ${cityName}`);
        });
    });

    // Agent cards
    const agentCards = document.querySelectorAll('.agent-card');
    agentCards.forEach(card => {
        card.addEventListener('click', function() {
            const agentName = this.querySelector('h3').textContent;
            console.log('Agent card clicked:', agentName);

            // Placeholder: Navigate to agent profile
            alert(`Viewing profile for ${agentName}`);
        });
    });

    // Compare Agents button
    const compareBtn = document.querySelector('.compare-btn');
    if (compareBtn) {
        compareBtn.addEventListener('click', function() {
            console.log('Compare Agents button clicked');

            // Placeholder: Open agent comparison modal/page
            alert('Opening agent comparison tool...');
        });
    }

    // Help Tabs
    const helpTabs = document.querySelectorAll('.help-tab');
    helpTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            helpTabs.forEach(t => t.classList.remove('active'));

            // Add active class to clicked tab
            this.classList.add('active');

            // Hide all tab content
            const tabContents = document.querySelectorAll('.help-tab-content');
            tabContents.forEach(content => content.classList.remove('active'));

            // Show the corresponding tab content
            const tabType = this.dataset.tab;
            const targetContent = document.getElementById(`${tabType}-content`);
            if (targetContent) {
                targetContent.classList.add('active');
            }

            console.log(`Switched to ${tabType} help tab`);
        });
    });

    // Neighborhood cards
    const neighborhoodCards = document.querySelectorAll('.neighborhood-card');
    neighborhoodCards.forEach(card => {
        card.addEventListener('click', function() {
            const neighborhoodName = this.querySelector('h3').textContent;
            console.log('Neighborhood card clicked:', neighborhoodName);

            // Placeholder: Navigate to neighborhood page
            alert(`Exploring homes in ${neighborhoodName}`);
        });
    });

    // Parallax section button
    const parallaxBtn = document.querySelector('.parallax-content .btn-secondary');
    if (parallaxBtn) {
        parallaxBtn.addEventListener('click', function() {
            console.log('Read Latest News button clicked');

            // Placeholder: Navigate to news section
            alert('Opening latest real estate news...');
        });
    }

    // City selector functionality
    const citySelect = document.getElementById('city-select');
    const marketBtn = document.querySelector('.market-btn');
    const medianPriceEl = document.getElementById('median-price');
    const daysMarketEl = document.getElementById('days-market');
    const inventoryChangeEl = document.getElementById('inventory-change');
    const marketChartEl = document.getElementById('market-chart');

    // City data (static for now)
    const cityData = {
        seattle: {
            medianPrice: '+3.1%',
            daysMarket: '24 days',
            inventoryChange: '4.5%',
            chart: `<svg width="300" height="200" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 170 L50 150 L80 130 L110 110 L140 90 L170 70 L200 50 L230 40 L260 30 L280 35" stroke="#006AFF" stroke-width="3" fill="none"/>
                <circle cx="20" cy="170" r="4" fill="#006AFF"/>
                <circle cx="50" cy="150" r="4" fill="#006AFF"/>
                <circle cx="80" cy="130" r="4" fill="#006AFF"/>
                <circle cx="110" cy="110" r="4" fill="#006AFF"/>
                <circle cx="140" cy="90" r="4" fill="#006AFF"/>
                <circle cx="170" cy="70" r="4" fill="#006AFF"/>
                <circle cx="200" cy="50" r="4" fill="#006AFF"/>
                <circle cx="230" cy="40" r="4" fill="#006AFF"/>
                <circle cx="260" cy="30" r="4" fill="#006AFF"/>
                <circle cx="280" cy="35" r="4" fill="#006AFF"/>
            </svg>`
        },
        bellevue: {
            medianPrice: '+2.8%',
            daysMarket: '21 days',
            inventoryChange: '3.8%',
            chart: `<svg width="300" height="200" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 175 L50 155 L80 135 L110 115 L140 95 L170 75 L200 55 L230 45 L260 35 L280 40" stroke="#28a745" stroke-width="3" fill="none"/>
                <circle cx="20" cy="175" r="4" fill="#28a745"/>
                <circle cx="50" cy="155" r="4" fill="#28a745"/>
                <circle cx="80" cy="135" r="4" fill="#28a745"/>
                <circle cx="110" cy="115" r="4" fill="#28a745"/>
                <circle cx="140" cy="95" r="4" fill="#28a745"/>
                <circle cx="170" cy="75" r="4" fill="#28a745"/>
                <circle cx="200" cy="55" r="4" fill="#28a745"/>
                <circle cx="230" cy="45" r="4" fill="#28a745"/>
                <circle cx="260" cy="35" r="4" fill="#28a745"/>
                <circle cx="280" cy="40" r="4" fill="#28a745"/>
            </svg>`
        },
        kirkland: {
            medianPrice: '+2.3%',
            daysMarket: '28 days',
            inventoryChange: '3.2%',
            chart: `<svg width="300" height="200" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 180 L50 160 L80 140 L110 120 L140 100 L170 80 L200 60 L230 40 L260 20 L280 30" stroke="#006AFF" stroke-width="3" fill="none"/>
                <circle cx="20" cy="180" r="4" fill="#006AFF"/>
                <circle cx="50" cy="160" r="4" fill="#006AFF"/>
                <circle cx="80" cy="140" r="4" fill="#006AFF"/>
                <circle cx="110" cy="120" r="4" fill="#006AFF"/>
                <circle cx="140" cy="100" r="4" fill="#006AFF"/>
                <circle cx="170" cy="80" r="4" fill="#006AFF"/>
                <circle cx="200" cy="60" r="4" fill="#006AFF"/>
                <circle cx="230" cy="40" r="4" fill="#006AFF"/>
                <circle cx="260" cy="20" r="4" fill="#006AFF"/>
                <circle cx="280" cy="30" r="4" fill="#006AFF"/>
            </svg>`
        },
        redmond: {
            medianPrice: '+1.9%',
            daysMarket: '32 days',
            inventoryChange: '2.7%',
            chart: `<svg width="300" height="200" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 185 L50 165 L80 145 L110 125 L140 105 L170 85 L200 65 L230 45 L260 25 L280 35" stroke="#dc3545" stroke-width="3" fill="none"/>
                <circle cx="20" cy="185" r="4" fill="#dc3545"/>
                <circle cx="50" cy="165" r="4" fill="#dc3545"/>
                <circle cx="80" cy="145" r="4" fill="#dc3545"/>
                <circle cx="110" cy="125" r="4" fill="#dc3545"/>
                <circle cx="140" cy="105" r="4" fill="#dc3545"/>
                <circle cx="170" cy="85" r="4" fill="#dc3545"/>
                <circle cx="200" cy="65" r="4" fill="#dc3545"/>
                <circle cx="230" cy="45" r="4" fill="#dc3545"/>
                <circle cx="260" cy="25" r="4" fill="#dc3545"/>
                <circle cx="280" cy="35" r="4" fill="#dc3545"/>
            </svg>`
        },
        renton: {
            medianPrice: '+2.6%',
            daysMarket: '26 days',
            inventoryChange: '3.9%',
            chart: `<svg width="300" height="200" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 178 L50 158 L80 138 L110 118 L140 98 L170 78 L200 58 L230 38 L260 28 L280 33" stroke="#ffc107" stroke-width="3" fill="none"/>
                <circle cx="20" cy="178" r="4" fill="#ffc107"/>
                <circle cx="50" cy="158" r="4" fill="#ffc107"/>
                <circle cx="80" cy="138" r="4" fill="#ffc107"/>
                <circle cx="110" cy="118" r="4" fill="#ffc107"/>
                <circle cx="140" cy="98" r="4" fill="#ffc107"/>
                <circle cx="170" cy="78" r="4" fill="#ffc107"/>
                <circle cx="200" cy="58" r="4" fill="#ffc107"/>
                <circle cx="230" cy="38" r="4" fill="#ffc107"/>
                <circle cx="260" cy="28" r="4" fill="#ffc107"/>
                <circle cx="280" cy="33" r="4" fill="#ffc107"/>
            </svg>`
        }
    };

    function updateMarketData(city) {
        const data = cityData[city];
        if (data) {
            medianPriceEl.textContent = data.medianPrice;
            daysMarketEl.textContent = data.daysMarket;
            inventoryChangeEl.textContent = data.inventoryChange;
            marketChartEl.innerHTML = data.chart;
        }
    }

    // City selector change
    if (citySelect) {
        citySelect.addEventListener('change', function() {
            updateMarketData(this.value);
        });
    }

    // Market trends button
    if (marketBtn) {
        marketBtn.addEventListener('click', function() {
            const selectedCity = citySelect.value;
            const cityName = citySelect.options[citySelect.selectedIndex].text;
            console.log(`Viewing market trends for ${cityName}`);

            // Placeholder: Navigate to market trends page
            alert(`Loading market trends for ${cityName}...`);
        });
    }

    // Carousel functionality removed - now showing 4 static cards

    // News cards
    const newsCards = document.querySelectorAll('.news-card');
    newsCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h3, h5').textContent;
            console.log('News card clicked:', title);

            // Placeholder: Navigate to news article
            alert(`Reading: ${title}`);
        });
    });
}

// Header Button Interactions
function initializeHeaderButtons() {
    const signInBtn = document.querySelector('.btn-secondary');
    const joinBtn = document.querySelector('.btn-primary');
    const linkBtns = document.querySelectorAll('.btn-link');

    if (signInBtn) {
        signInBtn.addEventListener('click', function() {
            console.log('Sign In button clicked');
            // Placeholder: Open sign in modal or navigate to sign in page
            alert('Sign In functionality would open here');
        });
    }

    if (joinBtn) {
        joinBtn.addEventListener('click', function() {
            console.log('Join button clicked');
            // Placeholder: Open join modal or navigate to registration page
            alert('Join functionality would open here');
        });
    }

    linkBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.textContent.trim();
            console.log(`${action} button clicked`);
            alert(`${action} functionality would open here`);
        });
    });
}

// Smooth Scrolling for Anchor Links
function initializeSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Market Stats Animation (simple hover effects)
function initializeMarketStats() {
    const stats = document.querySelectorAll('.stat');

    stats.forEach(stat => {
        stat.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });

        stat.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// Initialize market stats interactions
initializeMarketStats();

// Window resize handling for responsive design
window.addEventListener('resize', function() {
    // Handle any responsive adjustments if needed
    console.log('Window resized, width:', window.innerWidth);
});

// Utility functions
function safeQuerySelector(selector) {
    try {
        return document.querySelector(selector);
    } catch (error) {
        console.warn(`Element not found: ${selector}`);
        return null;
    }
}

function safeQuerySelectorAll(selector) {
    try {
        return document.querySelectorAll(selector);
    } catch (error) {
        console.warn(`Elements not found: ${selector}`);
        return [];
    }
}

// Add loading state to search button
function setSearchLoading(loading) {
    const searchBtn = document.querySelector('.hero-search-btn');
    if (searchBtn) {
        if (loading) {
            searchBtn.textContent = 'Searching...';
            searchBtn.disabled = true;
        } else {
            searchBtn.textContent = 'Search';
            searchBtn.disabled = false;
        }
    }
}
