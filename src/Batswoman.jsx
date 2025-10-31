import { useState } from "react"

export default function Batswoman(){
    const [runs, setRuns] = useState(0);

const handleSingle = () =>{
    const updatedRuns = runs + 1;
    setRuns(updatedRuns);
}

const handleSix = () =>{
    const updatedRuns = runs + 6;
    setRuns(updatedRuns);
}

    return(
        <div>
            <h3>English Batswoman</h3>
            <p>Score: {runs}</p>
            <button onClick={handleSingle}>single</button>
            <button>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}