import React from 'react';
import { Recipe } from './Recipe';

interface IngredientListProps {
  ingredients: string[];
}

export function IngredientList({ ingredients }: IngredientListProps) {
  const [recipeShown, setRecipeShown] = React.useState(false);

  function toggleRecipeShown() {
    setRecipeShown((recipeShown) => !recipeShown);
  }

  return (
    <>
      <div className="ingredients-list">
        <h2>Ingredients on hand:</h2>
        <ul>
          {ingredients.map((ingredient) => <li key={ingredient}>{ingredient}</li>)}
        </ul>
      </div>
      { ingredients.length > 4 && <Recipe ingredients={ingredients} handleClick={toggleRecipeShown} /> }
      { recipeShown && <h1 style={{ textAlign: "center" }}>Disclaimer: Above response is generated from AI.</h1> }
    </>
  );
}

export default IngredientList;
