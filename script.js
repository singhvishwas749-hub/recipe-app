const searchBox = document.querySelector(".search-box");
const submitBtn = document.querySelector(".submit-btn");
const recipesContainer = document.querySelector(".recipes-container");
const recipeDetailsContent = document.querySelector(".recipe-details-content");
const recipeCloseBtn = document.querySelector(".recipe-close-btn");

const fetchRecipe = async (query) => {
    recipesContainer.innerHTML = "<h2>Fetching Recipes...</h2>";

    const data = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );

    const response = await data.json();

    recipesContainer.innerHTML = "";

    if (!response.meals) {
        recipesContainer.innerHTML = "<h2>No recipes found.</h2>";
        return;
    }

    response.meals.forEach((meal) => {
        const recipeDiv = document.createElement("div");
        recipeDiv.classList.add("recipe");

        recipeDiv.innerHTML = `
            <img src="${meal.strMealThumb}">
            <h3>${meal.strMeal}</h3>
            <p>${meal.strArea} Dish</p>
            <p>${meal.strCategory} Category</p>
        `;

        const button = document.createElement("button");
        button.textContent = "View Recipe";

        button.addEventListener("click", () => {
            openRecipePopup(meal);
        });

        recipeDiv.appendChild(button);
        recipesContainer.appendChild(recipeDiv);
    });
};

const openRecipePopup = (meal) => {
    recipeDetailsContent.innerHTML = `
        <h2>${meal.strMeal}</h2>
    `;
};

submitBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const searchInput = searchBox.value.trim();

    if (searchInput !== "") {
        fetchRecipe(searchInput);
    }
});