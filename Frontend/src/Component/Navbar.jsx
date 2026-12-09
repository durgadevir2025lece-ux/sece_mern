
import React from 'react'
import './Navbar.css'
import {Link} from 'react-router-dom'
 const Navbar = () => {
  return (
    <div>
        <ul className='nav'>
          <h1 className='heading'>Frontend</h1>
            <li className="list">
            <Link to="">Home</Link>
            </li>
            <li className="list">
              <Link to="About">About</Link>
            </li>
            <li className="list">
               <Link to="Contact">Contact</Link>
            </li>
            <li className="list">
               <Link to="Service">Service</Link>
            </li>
             <li className="list">
            <Link to="State">State</Link>
            </li>
            <li className="list">
              <Link to="Effect">Effect</Link>
            </li>
            <li className="list">
               <Link to="userdata">Fetch User</Link>
            </li>
            <li className="list">
               <Link to="Props">Props</Link>
            </li>
             <li className="list">
               <Link to="Reducer">Reducer</Link>
            </li>
            <li className="list">
               <Link to="course">courser</Link>
               </li>
              <li className="list">
               <Link to="todo">todo</Link>
              </li>
              
              <li className="list">
               <Link to="todoapi">TodoApi</Link>
               </li>
              
              <li className="list">
               <Link to="socket">Socket Eg</Link>
               </li>
              <li className="list">
               <Link to="aichat">AI Chat</Link>
              </li>
             <li className="list">
               <Link to="/">Login</Link>
            </li>
        </ul>
    </div>
  )
}

export default Navbar