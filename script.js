const apiKey = 'YOUR_API_KEY'; // Replace with your Spoonacular API key
const searchBtn = document.getElementById('search-btn');
const searchInput = document.getElementById('search-input');
const resultsDiv = document.getElementById('results');

searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) {
        fetchRecipes(query);
    }
});

async function fetchRecipes(query) {
    const url = `https://api.spoonacular.com/recipes/complexSearch?query=${query}&number=10&apiKey=${apiKey}`;
    try {
        const response = await fetch(url);
        const data = await response.json();
        displayRecipes(data.results);
    } catch (error) {
        resultsDiv.innerHTML = '<p>Error fetching recipes. Please try again.</p>';
        console.error(error);
    }
}

function displayRecipes(recipes) {
    resultsDiv.innerHTML = '';
    if (recipes.length === 0) {
        resultsDiv.innerHTML = '<p>No recipes found.</p>';
        return;
    }
    recipes.forEach(recipe => {
        const recipeDiv = document.createElement('div');
        recipeDiv.className = 'recipe';
        recipeDiv.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.title}">
            <div class="recipe-content">
                <h3>${recipe.title}</h3>
                <a href="https://spoonacular.com/recipes/${recipe.title.replace(/\s+/g, '-').toLowerCase()}-${recipe.id}" target="_blank">View Recipe</a>
            </div>
        `;
        resultsDiv.appendChild(recipeDiv);
    });
}