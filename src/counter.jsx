import { useState } from "react";

export default function Counter(){
const [state, setState] = useState(0);
 
    const handleAdd =() =>{
        const newCount =state + 1;
       setState(newCount);
    }
    const counterStyle={
        border: "3px solid red"
      
       
    }
    return(
        <div style={counterStyle}>
            <h3>Count: {state}</h3>
            <button onClick={handleAdd}>Add</button>
        </div>
    )
}
