# Recipe Management System

A modern, responsive web application for managing and organizing recipes. This project provides a user-friendly interface to add, edit, delete, and search recipes by ingredients.

## 🍳 Features

### Core Functionality
- **Recipe Management**: Add, edit, and delete recipes
- **Recipe Display**: View recipes in an organized card layout
- **Search Functionality**: Search recipes by ingredients
- **Responsive Design**: Works on desktop and mobile devices

### Recipe Information
Each recipe includes:
- Recipe name
- List of ingredients
- Step-by-step preparation instructions

### User Interface
- Clean, modern design with a fixed navigation bar
- Two-panel layout: recipe display and form section
- Grid-based recipe card layout
- Form validation for required fields

## 📁 Project Structure

```
Recipe/
├── index.html          # Main HTML file
├── script.js           # JavaScript functionality
├── style.css           # CSS styling
├── main.js             # React component (Todo app)
└── README.md           # Project documentation
```

## 🚀 Installation & Setup

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required

### Quick Start
1. Clone or download the project files
2. Open `index.html` in your web browser
3. Start managing your recipes!

### Local Development
```bash
# Navigate to the project directory
cd Recipe

# Open with a local server (optional)
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Then open http://localhost:8000 in your browser
```

## 📖 Usage Guide

### Adding a New Recipe
1. Fill in the recipe form on the right panel:
   - **Recipe Name**: Enter the name of your recipe
   - **Ingredients**: Enter ingredients separated by commas
   - **Preparation Steps**: Enter steps separated by commas
2. Click "Submit" to add the recipe

### Editing a Recipe
1. Click the "Edit" button on any recipe card
2. The form will be populated with the recipe's current data
3. Make your changes
4. Click "Submit" to save the changes

### Deleting a Recipe
1. Click the "Delete" button on any recipe card
2. The recipe will be removed immediately

### Searching Recipes
1. Enter an ingredient name in the search field
2. Click "Search" to filter recipes containing that ingredient
3. The display will show only matching recipes

## 🎨 Design Features

### Layout
- **Fixed Navigation**: Blue header bar with project title
- **Two-Panel Layout**: 
  - Left panel (70%): Recipe display area
  - Right panel (30%): Form and search controls
- **Responsive Grid**: Recipe cards automatically adjust to screen size

### Styling
- **Color Scheme**: Blue primary color (#4a90e2) with clean whites and grays
- **Typography**: Arial font family for consistency
- **Cards**: Bordered recipe cards with proper spacing
- **Buttons**: Styled buttons with hover effects

## 💻 Technical Details

### Technologies Used
- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with Flexbox and Grid
- **Vanilla JavaScript**: No frameworks, pure ES6+ JavaScript

### Key JavaScript Functions

#### `displayRecipes()`
- Renders all recipes in the container
- Creates recipe cards dynamically
- Handles edit and delete button functionality

#### `AddRecipe(e)`
- Validates form inputs
- Parses ingredients and steps from comma-separated strings
- Adds new recipe to the array
- Updates the display

#### `editRecipe(index)`
- Populates form with existing recipe data
- Handles form submission for updates
- Maintains recipe structure

#### `dltRecipe(index)`
- Removes recipe from array
- Updates display immediately

#### `searchByIngredient()`
- Filters recipes by ingredient name
- Case-insensitive search
- Updates display with filtered results

### Data Structure
```javascript
const recipe = {
  name: "Recipe Name",
  ingredients: ["ingredient1", "ingredient2", "..."],
  steps: ["step1", "step2", "..."]
}
```

## 📝 Sample Recipes

The application comes pre-loaded with 10 sample recipes including:
- Pasta
- Fruit Salad
- Carrot Cake
- Chicken Biryani
- Paneer Butter Masala
- Grilled Fish
- Vegetable Pulao
- Egg Curry
- Mushroom Masala
- Butter Chicken

## 🔧 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## 🚧 Future Enhancements

Potential improvements for future versions:
- Local storage for data persistence
- Recipe categories and tags
- Image upload for recipes
- Print-friendly recipe cards
- Recipe sharing functionality
- Nutritional information
- Cooking time and difficulty levels
- User accounts and favorites

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you encounter any issues or have questions, please open an issue in the project repository.

---

**Note**: The `main.js` file contains a separate React Todo application component that appears to be unrelated to the main Recipe Management System. This might be from a different project or exercise. 