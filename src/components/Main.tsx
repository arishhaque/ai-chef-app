import React from 'react';
import { Recipe } from './Recipe';
import IngredientList from './IngredientList';

export function Main() {

  const [ingredients, setIngredients] = React.useState<string[]>([]);
  const [inputValue, setInputValue] = React.useState("");


  /* old way of form handling in react
  function handleSubmit(event : React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const ingredient = inputValue.trim();
    if (ingredient) {
      setIngredients((prevIngredients) => [...prevIngredients, ingredient]);
    }
    setInputValue(""); // Clear input after submit
  }*/

  function addIngredient(formData: FormData) {
    const ingredient = formData.get("ingredient") as string;
    if (ingredient) {
      setIngredients((prevIngredients) => [...prevIngredients, ingredient]);
    }
    setInputValue("");
  }

  function showIngredients() {
    return ingredients.length > 0 ? true : false;
  }

  return (
    <>
      <main className="main">
        <form className="main-form" action={addIngredient}>
          <input
            type="text"
            name="ingredient"
            aria-label="Add ingredient"
            placeholder="e.g. oregano"
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
          />
          <button type="submit">Add Ingredient</button>
        </form>
        {showIngredients() && <IngredientList ingredients={ingredients} />}
      </main>
    </>
  )
}

export default Main;
