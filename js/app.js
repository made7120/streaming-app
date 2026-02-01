const API_BASE_URL = 'https://zeldvorik.ru/apiv3/api.php';

const fetchData = async (endpoint, params = {}) => {
    try {
        const url = new URL(`${API_BASE_URL}${endpoint}`);
        Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));
        const response = await fetch(url);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching data:', error);
        return null;
    }
};

const renderTrending = (trending) => {
    const heroBanner = document.getElementById('hero-banner');
    let sliderHTML = '';

    trending.forEach(item => {
        sliderHTML += `
            <div class="slide">
                <img src="${item.poster}" alt="${item.title}">
                <div class="details">
                    <h2>${item.title}</h2>
                    <p>${item.year}</p>
                </div>
            </div>
        `;
    });

    heroBanner.innerHTML = `<div class="slider">${sliderHTML}</div>`;
};

const renderContentGrid = (items) => {
    const contentGrid = document.getElementById('content-grid');
    let gridHTML = '';

    items.forEach(item => {
        gridHTML += `
            <div class="content-card">
                <img src="${item.poster}" alt="${item.title}">
                <h3>${item.title}</h3>
                <p>${item.genre}</p>
            </div>
        `;
    });

    contentGrid.innerHTML = gridHTML;
};

const loadTrendingContent = async () => {
    const data = await fetchData('/api.php', { action: 'trending', page: 1 });
    if (data && data.success) {
        renderTrending(data.items);
    }
};

const loadSearchResults = async (query) => {
    const data = await fetchData('/api.php', { action: 'search', q: query });
    if (data && data.success) {
        renderContentGrid(data.items);
    }
};

// Event listener for search
const searchInput = document.getElementById('search-bar');
searchInput.addEventListener('input', (e) => {
    const query = e.target.value;
    if (query) {
        loadSearchResults(query);
    } else {
        loadTrendingContent();
    }
});

// Initial load
loadTrendingContent();
