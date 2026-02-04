import { useState } from "react"

export default function Batsman (){
    let [run ,setRun ]=useState(0)
    const [sixes, setSixes] =useState(0)
    const [four, setFour] =useState(0)
const handleSingle=() =>{
    const upadetRun =run + 1;
   
    setRun(upadetRun);
}

const handleSingle4=() =>{
    const upadetRun =run + 4;

    const upadtedFour =four + 1 ;
    setFour(upadtedFour);
    setRun(upadetRun);
}

const handleSingle6=() =>{
    const upadetRun =run + 6;
     const upadtedSixe =sixes + 1 ;
    setSixes(upadtedSixe);
    setRun(upadetRun);
}
    return(
<div>

<h2 className="font-bold">Player: Bangla Batmast</h2>
<p>six:{sixes}</p>
<p>four:{four}</p>
{
    [run > 50 && <p>your run :50</p>,
    run > 100 && <p>your run :100</p>,
    run > 150 && <p>your run :150</p>]
}
<h1>Score: {run}</h1>
<button onClick={handleSingle}>singles</button>
<button onClick={handleSingle4}>Four</button>
<button onClick={handleSingle6}>Six</button>

</div>
    )
}