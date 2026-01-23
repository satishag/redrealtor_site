// Search Results Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize search functionality
    initializeFilters();
    initializeSorting();
    initializeMapInteractions();
    initializeLoadMore();
});

// Filter Functionality
function initializeFilters() {
    const filterSelects = document.querySelectorAll('.filter-select');
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');

    // Handle filter changes
    filterSelects.forEach(select => {
        select.addEventListener('change', function() {
            applyFilters();
        });
    });

    // Handle search input
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }

    // Handle search button
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            performSearch();
        });
    }
}

function performSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchTerm = searchInput.value.trim();

    if (searchTerm) {
        console.log('Searching for:', searchTerm);
        // In a real application, this would make an API call
        alert(`Searching for properties in: ${searchTerm}`);
    } else {
        alert('Please enter a location to search');
        searchInput.focus();
    }
}

function applyFilters() {
    const filters = {
        price: document.querySelector('.filter-select:nth-child(1)').value,
        beds: document.querySelector('.filter-select:nth-child(2)').value,
        baths: document.querySelector('.filter-select:nth-child(3)').value,
        type: document.querySelector('.filter-select:nth-child(4)').value
    };

    console.log('Applied filters:', filters);
    // In a real application, this would filter the results
    // For now, just show which filters are active
    const activeFilters = Object.entries(filters).filter(([key, value]) => value !== '');
    if (activeFilters.length > 0) {
        alert(`Applied ${activeFilters.length} filter(s): ${activeFilters.map(([key, value]) => `${key}: ${value}`).join(', ')}`);
    }
}

// Sorting Functionality
function initializeSorting() {
    const sortSelect = document.querySelector('.sort-select');

    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            const sortBy = this.value;
            console.log('Sorting by:', sortBy);

            // In a real application, this would sort the property cards
            alert(`Sorting properties by: ${sortBy}`);
        });
    }
}

// Map Interactions
function initializeMapInteractions() {
    const mapPins = document.querySelectorAll('.map-pin');

    mapPins.forEach(pin => {
        pin.addEventListener('click', function() {
            const price = this.textContent;
            console.log('Map pin clicked:', price);

            // In a real application, this would highlight the corresponding property card
            alert(`Viewing property: ${price}`);
        });
    });

    const mapControls = document.querySelectorAll('.map-control-btn');

    mapControls.forEach(control => {
        control.addEventListener('click', function() {
            console.log('Map control clicked');
            // In a real application, this would control map zoom, fullscreen, etc.
            alert('Map control activated');
        });
    });
}

// Load More Functionality
function initializeLoadMore() {
    const loadMoreBtn = document.querySelector('.load-more .btn-primary');

    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            console.log('Loading more properties...');

            // In a real application, this would load more property cards
            // For now, simulate loading
            this.textContent = 'Loading...';
            this.disabled = true;

            setTimeout(() => {
                this.textContent = 'Load More Properties';
                this.disabled = false;
                alert('Loaded 6 more properties!');
            }, 1500);
        });
    }
}

// Property Card Interactions
document.addEventListener('click', function(e) {
    if (e.target.closest('.property-card')) {
        const card = e.target.closest('.property-card');
        const price = card.querySelector('.property-price').textContent;
        const address = card.querySelector('.property-address').textContent;

        console.log('Property card clicked:', price, address);
        // In a real application, this would open property details
        alert(`Viewing property details: ${price} - ${address}`);
    }
});

// Favorite Button Functionality
document.addEventListener('click', function(e) {
    if (e.target.closest('.favorite-btn')) {
        e.stopPropagation(); // Prevent card click
        const btn = e.target.closest('.favorite-btn');

        // Toggle favorite state
        if (btn.classList.contains('favorited')) {
            btn.classList.remove('favorited');
            btn.style.color = '#666';
        } else {
            btn.classList.add('favorited');
            btn.style.color = '#D92228';
        }

        console.log('Favorite button clicked');
    }
});

// Responsive adjustments
window.addEventListener('resize', function() {
    // Handle any responsive adjustments for the search page
    console.log('Window resized - search page adjustments applied');
});
