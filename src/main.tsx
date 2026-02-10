import 'bootstrap/dist/css/bootstrap.min.css'
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { type Plant } from './types'

const plants: Plant[] = [
  {
    id: 1,
    name: "Snake Plant",
    scientific: "Sansevieria",
    difficulty: "Easy",
    light: "Low",
    water: "Low",
    rarity: "Common",
    description: "Very hardy indoor plant."
  },
  {
    id: 2,
    name: "Peace Lily",
    scientific: "Spathiphyllum",
    difficulty: "Medium",
    light: "Medium",
    water: "Moderate",
    rarity: "Uncommon",
    description: "Beautiful flowering plant."
  },
  {
    id: 3,
    name: "Monstera",
    scientific: "Monstera deliciosa",
    difficulty: "Easy",
    light: "Bright",
    water: "Moderate",
    rarity: "Rare",
    description: "Large leaf tropical plant."
  }
];

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App plants={plants} />
  </React.StrictMode>
)
