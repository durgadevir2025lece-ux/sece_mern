import React, { useEffect, useState } from "react";

const FetchApi = () =>{
    const [users,setUsers]=useState([]);
    const [count,setcount]=useState(0);

     useEffect(()=>{
       fetch('https://jsonplaceholder.typicode.com/users')
     .then((res)=>res.json())
         .then((data)=>setUsers(data))
         .catch((error)=>console.log(err)) 
      },[])
    // useEffect(()=>{
    //     setInterval(()=>{
    //         setCount(count+1)
    //     },2000)
    //     return(
    //         clearInterval(count)
    //     )
    // },[count])

      return (
        <div>
            <h1> Count</h1>
        </div>
      )
      }     
      export default FetchApi