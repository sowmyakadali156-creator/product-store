import { useEffect, useRef, useState } from "react";

function App1(){
    const inputRef=useRef();
    const [cnt,setCount]=useState(0);
    const precount=useRef();
    useEffect(()=>{
        prevcount.current=cnt;
    },[cnt]);
    return(
        <>
        <h1>{cnt}</h1>
        <h2>{prevcount.current}</h2>
        <button onClick={()=>setCount(ctn+1)}>increment</button>
        </>

    )
}
export default App1;