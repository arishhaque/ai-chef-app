

export async function getRecipeFromOpenAI(ingredients: string[]) {

  const ingredientsString = ingredients.join(", ");

  const OPEN_API_BASE_URL = "https://api.openai.com/v1/chat/completions";
  const OPEN_API_KEY = "sk-proj-xxx-bMA";
  const system_prompt = "You are a helpful assistant that creates recipes based on given ingredients.";
  const user_prompt = `Generate a simple recipe using the following ingredients: ${ingredientsString}. Provide the recipe in a numbered list format with clear steps.`;

  const requestBody = {
    model: "gpt-5-nano",
    messages: [
      { role: "system", content: system_prompt },
      { role: "user", content: user_prompt }
    ]
  };

  try {
    console.log("Requesting OpenAI..");
    const response = await fetch(OPEN_API_BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${OPEN_API_KEY}`
    },
    body: JSON.stringify(requestBody)
  })
  const data = await response.json();
  console.log("OpenAI response data:", data);
  return data.choices[0].message.content;
  } catch (error) {
    console.error("Error fetching recipe from OpenAI:", error);
    return "Sorry, there was an error generating the recipe.";
  }
}

export async function getRecipeFromOllama(ingredients: string[]) {

  const ingredientsString = ingredients.join(", ");

  const Ollama_API_BASE_URL = "http://127.0.0.1:11434/v1/chat/completions";
  const Ollama_API_KEY = "sk-llama";
  const system_prompt = "You are a helpful assistant that creates recipes based on given ingredients.";
  const user_prompt = `Generate a simple recipe using the following ingredients: ${ingredientsString}. Provide the recipe in a numbered list format with clear steps.`;

  const requestBody = {
    model: "llama3.2",
    messages: [
      { role: "system", content: system_prompt },
      { role: "user", content: user_prompt }
    ]
  };

  try {
    console.log("Requesting OLlama..");
    const response = await fetch(Ollama_API_BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${Ollama_API_KEY}`
      },
      body: JSON.stringify(requestBody)
    });

    const data = await response.json();
    console.log("Response received from Ollama");
    return data.choices[0].message.content;
  } catch (error) {
    console.error("Error fetching recipe from Ollama:", error);
    return "Sorry, there was an error generating the recipe.";
  }
}
