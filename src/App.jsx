import { useState } from 'react'
import './App.css'
function App() {
  const bulbOff = 'https://cdn1.byjus.com/wp-content/uploads/2021/05/word-image7.png';
  const bulbOn = 'https://cdn5.vectorstock.com/i/1000x1000/69/09/glowing-lightbulb-realistic-concept-idea-vector-22966909.jpg';

  let [img, setImg] = useState(bulbOff);

  function handleOn() {
    if (img === bulbOff) {
      setImg(bulbOn);
    } else {
      setImg(bulbOff);
    }
  }

  return (
    <>
      <div>
        <img id='img' src={img} alt="" />
        <br /><br />
        <hr />
        <button onClick={handleOn}>On / Off</button>
      </div>
    </>
  )
}

export default App
