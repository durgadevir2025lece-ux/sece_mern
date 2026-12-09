import React from 'react'

const Service = () => {
  const message = null;
  return (
    <>
    <h1>Service</h1>
    <div>{message.map(n=>(
      <p>{n}</p>
    ))}</div>
    <div>{message}</div>
    </>
  )
}

export default Service