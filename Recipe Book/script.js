const form = document.getElementById("recipe-form");
const recipeList = document.getElementById("recipes-list");
const recipeIdInput = document.getElementById("recipe-id");
const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");
const formTitle = document.getElementById("form-title");

document.addEventListener("DOMContentLoaded", loadRecipes);

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("recipe-name").value;
    const desc = document.getElementById("recipe-desc").value;
    const ingredients = document.getElementById("recipe-ingredients").value;
    const imageFile = document.getElementById("recipe-image").files[0];
    let imageUrl = "";

    if (imageFile) {
        imageUrl = URL.createObjectURL(imageFile);
    }

    const recipeId = recipeIdInput.value;

    if (recipeId) {
        updateRecipe(recipeId, name, desc, ingredients, imageUrl);
    } else {
        const recipe = {
            id: Date.now(),
            name,
            desc,
            ingredients,
            image: imageUrl
        };
        saveRecipe(recipe);
        displayRecipe(recipe);
    }

    resetForm();
});

// Save recipe to localStorage
function saveRecipe(recipe) {
    let recipes = JSON.parse(localStorage.getItem("recipes")) || [];
    recipes.push(recipe);
    localStorage.setItem("recipes", JSON.stringify(recipes));
}

// Load recipes from localStorage
function loadRecipes() {
    recipeList.innerHTML = "";
    let recipes = JSON.parse(localStorage.getItem("recipes")) || [];
    recipes.forEach(displayRecipe);
}

// Display recipe
function displayRecipe(recipe) {
    const recipeCard = document.createElement("div");
    recipeCard.classList.add("recipe-card");

    recipeCard.innerHTML = `
        <img src="${recipe.image || "https://via.placeholder.com/200"}" class="recipe-image" alt="Recipe Image">
        <div class="recipe-details">
            <h3>${recipe.name}</h3>
            <p><strong>Description:</strong> ${recipe.desc}</p>
            <p><strong>Ingredients:</strong> ${recipe.ingredients}</p>
            <div class="recipe-actions">
                <button class="edit-btn" onclick="editRecipe(${recipe.id})">Edit</button>
                <button class="delete-btn" onclick="deleteRecipe(${recipe.id})">Delete</button>
            </div>
        </div>
    `;

    recipeList.appendChild(recipeCard);
}

// Edit recipe
function editRecipe(id) {
    let recipes = JSON.parse(localStorage.getItem("recipes")) || [];
    const recipe = recipes.find(r => r.id === id);

    document.getElementById("recipe-name").value = recipe.name;
    document.getElementById("recipe-desc").value = recipe.desc;
    document.getElementById("recipe-ingredients").value = recipe.ingredients;

    recipeIdInput.value = recipe.id;

    formTitle.textContent = "Edit Recipe";
    submitBtn.textContent = "Update Recipe";
    cancelBtn.style.display = "inline-block";
}

// Update recipe in localStorage
function updateRecipe(id, name, desc, ingredients, imageUrl) {
    let recipes = JSON.parse(localStorage.getItem("recipes")) || [];
    const index = recipes.findIndex(r => r.id == id);

    if (index !== -1) {
        recipes[index].name = name;
        recipes[index].desc = desc;
        recipes[index].ingredients = ingredients;
        if (imageUrl) recipes[index].image = imageUrl;
    }

    localStorage.setItem("recipes", JSON.stringify(recipes));
    loadRecipes();
}

// Delete recipe
function deleteRecipe(id) {
    let recipes = JSON.parse(localStorage.getItem("recipes")) || [];
    recipes = recipes.filter(recipe => recipe.id !== id);
    localStorage.setItem("recipes", JSON.stringify(recipes));
    loadRecipes();
}

// Reset form
function resetForm() {
    form.reset();
    recipeIdInput.value = "";
    formTitle.textContent = "Add a New Recipe";
    submitBtn.textContent = "Add Recipe";
    cancelBtn.style.display = "none";
}
