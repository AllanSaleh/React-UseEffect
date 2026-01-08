import { useState, useEffect } from "react"

const Basics = () => {

    const [counter, setCounter] = useState(0);
    const [message, setMessage] = useState("")

    // useEffect that runs on mount
    useEffect(() => {
        console.log("Component Mounted");
    },[])

    // useEffect that runs after every render
    useEffect(() => {
        console.log("Componenet re-rendered");
    })

    // useEffect that fires when a variable updates
    useEffect(() => {
        if (counter > 10){
            setMessage("We are over 10!")
        }
    }, [counter]);

  return (
    <>
        <h1>My Count is {counter}</h1>
        <button onClick={() => setCounter(counter + 1)}>Add to counter</button>
        {message ? <h3>{message}</h3> : <></>}
    </>
  )
}

export default Basics