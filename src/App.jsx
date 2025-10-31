import Counter from './Counter';
import './App.css'
import Batswoman from './Batswoman';

function App() {
  

  function handleClick() {
    alert('I am clicked.')
  }

const handleClick3 = () => {
  alert('Do not connect')
}

  return (
    <>
      
      <h1>Vite + React</h1>
      
     <Batswoman></Batswoman>

      <Counter></Counter>


      <button onClick={handleClick}>Click Me</button>
      <button onClick={function handleClick(){
        alert('Connect me')
      }}>Click Me2</button>

      <button onClick={handleClick3}>Click me 3</button>
    </>
  )
}

export default App
