import { useState, useEffect, useRef } from "react";
import { getRecipeFromOllama } from "../api/llm";

type RecipeProps = {
  ingredients: string[];
  handleClick: () => void;
};

export function Recipe({ ingredients, handleClick }: RecipeProps) {

  const [recipeList, setRecipeList] = useState<string>("");
  const recipeSection = useRef<HTMLDivElement>(null);

  /* when an ingredient is added it call the API to fetch recipe */
  useEffect(() => {
    if (ingredients.length > 4) {
      getRecipeFromOllama(ingredients).then((response) => {
        setRecipeList(response);
        handleClick();
      }).catch((error) => {
        console.error("Error fetching recipe:", error);
      });
    }
  }, [ingredients]);

  useEffect(() => {
    if (recipeList !== "" && recipeSection.current) {
      recipeSection.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [recipeList]);

  /* this section is used to fetch recipe on click of Get a Recipe button
  const fetchRecipe = () => {
    console.log("Fetch recipe button clicked");

      getRecipeFromOllama(ingredients).then((response) => {
      console.log("Received recipe response:", response);
      setRecipeList(response);
      handleClick(); // handle click is used to show disclaimer
    });
  };*/

  return (
    <>
      <div className="recipe-container">
        <div className="recipe-section">
          <h3>Ready for a recipe</h3>
          <p>Generate a recipe from your list of ingredients</p>
          <button type="button" className="get-recipe-button" /*onClick={fetchRecipe}*/>Get a Recipe</button>
        </div>
        <h2>Your Recipe</h2>
        <div className="recipe-list" ref={recipeSection}>
          {recipeList.length > 0 ? (
            <ol>
              {recipeList.split("\n").map((step, index) => (
                <li key={index}>{step.replace(/^\d+\.\s*/, '')}</li>
              ))}
            </ol>
          ) : (
            <p>No recipe generated yet.</p>
          )}
        </div>
        <button type="button" className="show-disclaimer-button" onClick={handleClick}>Show Disclaimer</button>
      </div>

    </>
  );
}

export default Recipe;
