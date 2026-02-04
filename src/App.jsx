

import './App.css'
import Counter from './counter'
import Batsman from './batsman'

function App() {
  function handleClick(){
    alert("i am clicked")
  }
const handleClick2 =() =>{
  alert("mara kha")
}
const handleAdd =(num) =>{
  const newNum =num +5;
  alert(newNum)
}
  return (
    <>
      <Batsman></Batsman>
     <Counter></Counter>
  
      <h1 className='font-bold'>Vite + React</h1>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={() => alert("kha")}>Click Me</button>
      <button onClick={handleClick2} className='bg-stone-800' >Click Me</button>
      {/* <button onClick="handleClick()">Click Me</button> */}
      <button onClick={() => alert (handleAdd(5))}>Click Me</button>
    </>
  )
}

export default App
