import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

const data = [
  {
    "name": "Classic Grilled Cheese",
    "ingredients": [
      { "name": "Sliced Bread", "amount": 2, "measurement": "slices" },
      { "name": "Cheddar Cheese", "amount": 2, "measurement": "slices" },
      { "name": "Butter", "amount": 1, "measurement": "tbsp" }
    ],
    "steps": [
      "Butter one side of each slice of bread.",
      "Place one slice, butter-side down, in a skillet over medium heat.",
      "Top with the cheese slices and the second slice of bread, butter-side up.",
      "Grill until golden brown on both sides and the cheese is melted, about 3-4 minutes per side."
    ]
  },
  {
    "name": "Simple Oatmeal",
    "ingredients": [
      { "name": "Rolled Oats", "amount": 0.5, "measurement": "cup" },
      { "name": "Water or Milk", "amount": 1, "measurement": "cup" },
      { "name": "Honey", "amount": 1, "measurement": "tsp" },
      { "name": "Salt", "amount": 1, "measurement": "pinch" }
    ],
    "steps": [
      "Combine the oats, liquid, and a pinch of salt in a small saucepan.",
      "Bring to a boil, then reduce heat to low and simmer for 5 minutes, stirring occasionally.",
      "Remove from heat, let sit for a minute, and drizzle with honey before serving."
    ]
  },
  {
    "name": "Easy Guacamole",
    "ingredients": [
      { "name": "Ripe Avocados", "amount": 2, "measurement": "pieces" },
      { "name": "Lime Juice", "amount": 1, "measurement": "tbsp" },
      { "name": "Salt", "amount": 0.5, "measurement": "tsp" },
      { "name": "Diced Onion", "amount": 2, "measurement": "tbsp" }
    ],
    "steps": [
      "Slice the avocados, remove the pits, and scoop the flesh into a bowl.",
      "Mash the avocado with a fork until it reaches your desired consistency.",
      "Stir in the lime juice, salt, and diced onion until well combined."
    ]
  }
]


function RecipeApp({ name, ingredients, steps}) {
    return (<section id={name}>
        <h1>{name}</h1>
        <ul className="ingredients">
          {ingredients.map((ingredient, i)=>(
            <li key={i}>{ingredient.name}</li>
          ))}
        </ul>
        <section className="ingredients">
          <h2>Cooking Instructions</h2>
          {steps.map((step,i)=>(
            <p key={i}>-  {step}</p>
          ))}

        </section>
    </section>);
}

export default function App() {
  return (
    <div>
      {data.map((recipe, i) => (
        <RecipeApp
          key={i}
          name={recipe.name}
          ingredients={recipe.ingredients}
          steps={recipe.steps}
        />
      ))}
    </div>
  );
}  
