//functional component
// function App(){
//   return(
//     <h1>APP</h1>
//   )
// }
// export default App;
  
// const App=()=>{
//   return(
//     <h1>Hello</h1>
//   )
// }
// export default App;

// import {Component} from  "react";                //class component
// class App extends Component{
//   render(){
//     return(
//       <h1>Hello</h1>
//     )
//   }
// }
// export default App;

import React from "react";
import Navbar from './Component/Navbar';
import Home from './Pages/Home';
import About from './Pages/About';
import Service from './Pages/Service';
import Contact from './Pages/Contact';
import Parent from './Component/Parent';
import Counter from './Component/Counter';
import Login from "./Auth/Login";
import Effect from "./Hooks/Effect"
import Reducer from "./Hooks/Reducer";
import { Routes, Route } from "react-router-dom";
import FetchApi from "./Hooks/FetchApi";
import CourseDetails from "./Component/CourseDetails";
import Dashboard from "./Component/Dashboard";
import Course from "./Component/Course";
import NotFound from "./Pages/NotFound"
import ErrorBoundary from "./Component/ErrorBoundary";
import Todo from"./Component/Todo";
import TodoApi from"./Component/TodoApi";
import AIChat from"./Pages/AIChat";
import SocketEg from "./Pages/SocketEg";
const App=()=>{
  // const message = "<script>alert('Hacked!!!')</script1>"
  
  return(
    
       
      <Routes>
        <Route path='/dashboard' element ={<Dashboard/>}>
        <Route path='home'element={<Home name="viky" />} />
        <Route path='about' element={<About name="viky" />} />
        <Route path='contact' element={
          <ErrorBoundary>
             <Contact />
             </ErrorBoundary>
          }
           />

        <Route path='service' element={
          <ErrorBoundary>
          <Service/>
          </ErrorBoundary>
        } />

        <Route path='state' element={<Counter />} />
        <Route path='effect' element={<Effect />} />
        <Route path='userdata' element={<FetchApi />} />
        <Route path='props' element={<Parent />} />
        <Route path='reducer' element={<Reducer />} />
        <Route path='todo' element={<Todo />} />
        <Route path='todoapi' element={<TodoApi />} />
        <Route path='user' element={<user />} />
        <Route path='socket' element={<SocketEg />} />
        <Route path='aichat' element={<AIChat />} />
        <Route path='course' element={ <Course />}>
        <Route path='course/:id' element={<CourseDetails/>}></Route>
        </Route>
        </Route>
      
      <Route path='/' element={<Login/>} />
      <Route path="*" element={<NotFound/>}/>
        </Routes>
    
  )
}
export default App
