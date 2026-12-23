import React, { useEffect, useState } from 'react'

const CleanUp = () => {
     useEffect(()=>{
        const timer = setTimeout(()=>{
            console.log(count)
        } ,1000);
        return (
            clearTimeout(timer)
        )
    })
    const [count , setCount] = useState(0);
   
  return (
    <div>
        <button onClick={()=>{
            setCount(count+1)
        }}>Click Me</button>
        <h1>{count}</h1>
    </div>
  )
}

export default CleanUp