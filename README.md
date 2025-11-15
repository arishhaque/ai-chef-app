# AI Chef

![AI Chef](https://img.shields.io/badge/AI--Chef-v0.1-blue)
![Vite](https://img.shields.io/badge/Vite-⚡️-purple)
![React](https://img.shields.io/badge/React-19.0-61DAFB)

AI Chef is a small React + Vite application that generates simple, step-by-step recipes from a list of ingredients using an AI model (OpenAI or a local Ollama instance).

**Purpose:** demo how to combine a React UI with an LLM backend to generate usable recipe instructions from user-provided ingredients.

**Status:** Prototype — for learning and experimentation.

## Table of contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Quick Start](#quick-start)
- [Getting Started](#getting-started)
- [Project Requirements](#project-requirements)
- [Setup and Installation](#setup-and-installation)
- [Adding Ingredients](#adding-ingredients)
- [Recipe Generation](#recipe-generation)
- [API / LLM Configuration](#api--llm-configuration)

## Features

- Enter ingredients and get a short, numbered recipe.
- Supports calling either OpenAI's API or a local Ollama server (see `src/api/llm.ts`).
- Minimal, component-based React UI (see `src/components`).

## Tech Stack

- React 19
- Vite (development server + build)
- Plain JavaScript/TypeScript mixed in the codebase
- Fetch-based API calls to LLM endpoints

## Quick Start

Prerequisites:

- Node 18+ and npm/yarn/pnpm
- (Optional) An OpenAI API key if you want to use OpenAI, or a running Ollama instance for local models.

This README focuses on using Yarn + Vite. If you prefer npm or pnpm, swap the commands accordingly.

## Getting Started

To get started with this project, you'll need to have the following dependencies installed:

- Node.js (14.x or higher)
- npm (6.x or higher)
- Yarn (1.x or higher)
- React (17.x or higher)
- Vite (2.x or higher)

## Project Requirements

The following libraries and services are used in this project:

- `react`: For building the user interface
- `vite`: For compiling and running the application
- `yarn`: For managing dependencies and package management
- `openai`: For accessing the OpenAI API to generate recipes

## Setup and Installation

To set up and install this project, follow these steps:

```bash
# clone the repository (replace URL with your repo)
git clone https://github.com/your-username/recipe-builder.git
cd recipe-builder

# install dependencies
yarn install

# run the development server
yarn dev
```

## Running & Build scripts

```bash
yarn dev       # run development server (Vite)
yarn build     # build production assets
yarn preview   # locally preview the production build
yarn lint      # run ESLint
```

## Adding Ingredients

Open the application in your browser by navigating to `http://localhost:3000` (or the URL shown by Vite).

- Enter ingredients into the input field
- Click the **Get Recipe** button to generate a recipe based on the inputted ingredients

## Recipe Generation

The application uses the OpenAI API to generate recipes based on user inputted ingredients. The generated recipe includes:

- Ingredients
- Instructions
- Cooking time

## API / LLM Configuration

The project includes `src/api/llm.ts` which contains helper functions to call LLM endpoints. Typical setup notes:

- The file may contain placeholder/hard-coded API keys and endpoints. **Do not commit real keys**.
- For production use, move API keys and endpoints to environment variables (e.g. `.env`) and read them in at runtime.

Suggested environment variables (example):

```ini
OPENAI_API_KEY=sk-...
OPENAI_BASE_URL=https://api.openai.com/v1/chat/completions
OLLAMA_URL=http://127.0.0.1:11434/v1/chat/completions
```

In Vite, variables prefixed with `VITE_` are exposed to the client. For secrets you must proxy requests through a server (recommended) or use a safe server-side component. This project is a demo and currently calls the LLM directly from the client.

## Notes

- Never commit API keys or secrets to the repository. Add `.env` to `.gitignore`.
- If you plan to deploy, implement a server-side proxy to keep keys secret and enforce usage limits.

---

If you'd like, I can also:

- Convert `src/api/llm.ts` to read from `import.meta.env.VITE_*` variables.
- Add a `.env.example` and update `.gitignore` automatically.

Ingredients
Instructions
Cooking time
