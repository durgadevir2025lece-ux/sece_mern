import React from 'react'

const Chilid =({name, email, mobile , mark , dept , isActive })=> {
  return (
    <div>
        <h1>NAME : {name}</h1>
        <p> Email : {email}</p>
        <p> Mobile  : {mobile }</p>
        <h2> Department </h2>
        <p> Programming Language : {dept.PL}</p>
        <p> Stack : {dept.Stack}</p>
        {mark.map((m,i) => 
        <p key={i}> Mark : {m}</p>)}
        <p> Is Active : {isActive ? "Yes" : "No"}</p>
    </div>
  )
}

export default Chilid