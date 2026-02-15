import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const name = "Serhii Leushkin"
const imageUrl = "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/RAN_squirrel_helicopter_at_melb_GP_08.jpg/1280px-RAN_squirrel_helicopter_at_melb_GP_08.jpg"
const imageDescription = "Helicopter"

const favoriteWebSite = [{ name: "YouTube", url: "https://www.youtube.com" }]


const firstNum = 10
const secondNum = 5
const sum = firstNum + secondNum

const colors = ["red", "green", "blue"]


function App() {
  return (
    <>
      <h1>{name}</h1>
      <p>Ласкаво просимо до нашого сайту!</p>
      <img src={imageUrl} alt={imageDescription} />
      <p>{sum}</p>
      <a href={favoriteWebSite.url}>{favoriteWebSite.name}</a>
      <ul>
        {colors.map((color, index) => (<li key={index}>{color}</li>))}
      </ul>
    </>
  )
}

export default App
