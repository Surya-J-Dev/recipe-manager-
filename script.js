const recipes = [
  {
    name: "Pasta",
    ingredients: ["Flour", "Water", "Eggs"],
    steps: [
      "Fill a large pot with water.",
      "Add salt to the boiling water.",
      "Add pasta to the boiling water.",
      "Cook until al dente.",
      "Drain the pasta in a colander"
    ]
  },
  {
    name: "Fruit Salad",
    ingredients: ["Grapes", "Apple", "Orange", "Banana"],
    steps: [
      "Make the sauce on the stove and let it cool",
      "Arrange the fruits in a container",
      "Pour the sauce over them",
      "Cover and refrigerate to allow the flavors to meld."
    ]
  },
  {
    name: "Carrot Cake",
    ingredients: ["Carrot", "Oil", "Eggs", "Flour", "Sugar", "Milk", "Cheese"],
    steps: [
      "Mix all cake ingredients together",
      "Bake at 350° for 50 minutes in 9x13-inch baking pan.",
      "Blend all icing ingredients well",
      "Cover cake generously."
    ]
  },
  {
    name: "Chicken Biryani",
    ingredients: ["Chicken", "Rice", "Yogurt", "Spices", "Onions", "Tomatoes"],
    steps: [
      "Marinate chicken in yogurt and spices",
      "Cook onions and tomatoes in a pot",
      "Add chicken and cook thoroughly",
      "Layer rice and chicken",
      "Steam cook and serve"
    ]
  },
  {
    name: "Paneer Butter Masala",
    ingredients: ["Paneer", "Tomato", "Cream", "Butter", "Spices"],
    steps: [
      "Saute spices and tomato puree in butter",
      "Add cream and paneer",
      "Cook for 10 minutes and serve"
    ]
  },
  {
    name: "Grilled Fish",
    ingredients: ["Fish", "Lemon", "Salt", "Pepper", "Olive Oil"],
    steps: [
      "Marinate fish with lemon juice and spices",
      "Grill for 5 - 7 minutes on each side",
      "Serve hot"
    ]
  },
  {
    name: "Vegetable Pulao",
    ingredients: ["Rice", "Carrot", "Beans", "Peas", "Spices"],
    steps: [
      "Heat oil and add spices",
      "Add vegetables and saute",
      "Add rice and water",
      "Cook until rice is soft"
    ]
  },
  {
    name: "Egg Curry",
    ingredients: ["Eggs", "Tomato", "Onion", "Spices", "Coconut Milk"],
    steps: [
      "Boil and peel eggs",
      "Prepare curry base with onion and tomato",
      "Add coconut milk and eggs",
      "Simmer and serve"
    ]
  },
  {
    name: "Mushroom Masala",
    ingredients: ["Mushroom", "Tomato", "Onion", "Spices", "Cream"],
    steps: [
      "Saute onions and mushrooms",
      "Add tomato puree and spices",
      "Finish with cream and serve"
    ]
  },
  {
    name: "Butter Chicken",
    ingredients: ["Chicken", "Butter", "Cream", "Tomato", "Spices"],
    steps: [
      "Grill marinated chicken",
      "Prepare butter tomato gravy",
      "Add chicken and cream",
      "Cook until tender and creamy"
    ]
  }
];


const container = document.getElementById("recipe-container");
const form = document.getElementById("recipe-form");

function displayRecipes() {
  container.innerHTML = "";
  for (let i = 0; i < recipes.length; i++) {
    const { name, ingredients, steps } = recipes[i];

    const card = document.createElement("div");
    card.className = "recipe-card";

    const title = document.createElement("h2");
    title.textContent = name;
    card.appendChild(title);

    const ingTitle = document.createElement("h4");
    ingTitle.textContent = "Ingredients:";
    card.appendChild(ingTitle);

    const ingList = document.createElement("ul");
    for (let j = 0; j < ingredients.length; j++) {
      const li = document.createElement("li");
      li.textContent = ingredients[j];
      ingList.appendChild(li);
    }
    card.appendChild(ingList);

    const stepsTitle = document.createElement("h4");
    stepsTitle.textContent = "Preparation Steps:";
    card.appendChild(stepsTitle);


    const stepsList = document.createElement("ol");
    for (let k = 0; k < steps.length; k++) {
      const li = document.createElement("li");
      li.textContent = steps[k];
      stepsList.appendChild(li);
    }
    card.appendChild(stepsList);

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = () => editRecipe(i);
    card.appendChild(editBtn);

    const dltBtn = document.createElement("button");
    dltBtn.textContent = "Delete";
    dltBtn.onclick = () => dltRecipe(i);
    card.appendChild(dltBtn);

    container.appendChild(card);
  }
}


function AddRecipe(e) {
  e.preventDefault();

  const nameInput = document.getElementById("name").value.trim();
  console.log(nameInput);
  const ingredientsInput = document.getElementById("ingredients").value.trim();
  console.log(ingredientsInput);
  const stepsInput = document.getElementById("steps").value.trim();
  console.log(stepsInput);

  if (!nameInput || !ingredientsInput || !stepsInput) {
    alert("Fill all the details");
    return;
  }

  const name = nameInput;
  console.log(name);
  const ingredients = ingredientsInput.split(",").map(item => item.trim());
  console.log(ingredients);
  const steps = stepsInput.split(",").map(item => item.trim());
  console.log(steps);

  const newRecipe = { name, ingredients, steps };
  console.log(newRecipe);
  recipes.push(newRecipe);

  displayRecipes();
  form.reset();
}


function editRecipe(index) {
  const recipe = recipes[index];

  document.getElementById("name").value = recipe.name;
  document.getElementById("ingredients").value = recipe.ingredients.join(",");
  document.getElementById("steps").value = recipe.steps.join(",");

  form.onsubmit = function(e) {
    e.preventDefault();

    const nameInput = document.getElementById("name").value.trim();
    console.log(nameInput);
    const ingredientsInput = document.getElementById("ingredients").value.trim();
    console.log(ingredientsInput);
    const stepsInput = document.getElementById("steps").value.trim();
    console.log(stepsInput);

    if (!nameInput || !ingredientsInput || !stepsInput) {
      alert("Fill all the details");
      return;
    }

    recipe.name = nameInput;
    console.log(recipe.name);
    recipe.ingredients = ingredientsInput.split(",").map(i => i.trim());
    console.log(recipe.ingredients);
    recipe.steps = stepsInput.split(",").map(i => i.trim());
    console.log(recipe.steps);

    form.onsubmit = AddRecipe;
    form.reset();
    displayRecipes();
  };
}

function dltRecipe(index) {
  recipes.splice(index, 1);
  displayRecipes();
}


form.onsubmit = AddRecipe;
displayRecipes();

function searchByIngredient(){
  const input = document.getElementById("ingredient-filter").value.trim().toLowerCase();

  const filteredRecipes = recipes.filter(recipes =>
    recipes.ingredients.some(ing => ing.toLowerCase().includes(input))
  );

  container.innerHTML = "";
  
  for(let i =0; i<  filteredRecipes.length;i++){
    const{ name, ingredients, steps} = filteredRecipes[i];

    const card = document.createElement("div");
    card.className = "recipe-card";

    const title = document.createElement("h2");
    title.textContent = name;
    card.appendChild(title);

    const ingTitle = document.createElement("h4");
    ingTitle.textContent = "Ingredients:";
    card.appendChild(ingTitle);

    const ingList = document.createElement("ul");
    for (let j = 0; j < ingredients.length; j++) {
      const li = document.createElement("li");
      li.textContent = ingredients[j];
      ingList.appendChild(li);
    }
    card.appendChild(ingList);

    const stepsTitle = document.createElement("h4");
    stepsTitle.textContent = "Preparation Steps:";
    card.appendChild(stepsTitle);

    
    const stepsList = document.createElement("ol");
    for (let k = 0; k < steps.length; k++) {
      const li = document.createElement("li");
      li.textContent = steps[k];
      stepsList.appendChild(li);
    }
    card.appendChild(stepsList);

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = () => editRecipe(recipes.indexOf(filteredRecipes[i]));
    card.appendChild(editBtn);

    const dltBtn = document.createElement("button");
    dltBtn.textContent = "Delete";
    dltBtn.onclick = () => dltRecipe(recipes.indexOf(filteredRecipes[i]));
    card.appendChild(dltBtn);

    container.appendChild(card);   
  }
}