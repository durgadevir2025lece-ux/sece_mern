import React from 'react'
import Chilid from './Chilid'
const Parent = () => {
  return (
    <div>
        <Chilid name="durga"
        email = "durga@gmail.com"
        mobile no= {9788815557}
        mark = {[99,98,97,96,95]}
        dept= {[
          {PL:"MERN"},
          {STack:"MERN"}
        ]}
        isActive = {true}
        />
        <Chilid name="Aruj" 
        email="Aruj@example.com"
        mobile = {1234567890}
        mark = {[99,98,97,96,95]}
         dept= {[
          {PL:"MERN"},
          {STack:"MERN"}
        ]}
        isActive = {false}
        />
    </div>
  )
}

export default Parent