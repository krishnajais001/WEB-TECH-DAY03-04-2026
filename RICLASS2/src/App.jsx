import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./App.css";
import Home from "./components/Home";
import About from "./components/About";
import Labs from "./components/Labs";
import NOtFound from "./components/NOtFound";


import { Route, Routes } from "react-router-dom";
import Support from "./components/Support";
import MainHeader from "./components/MainHeader";

function App() {
  return (
    <div className="app">

      <nav>
        <ul>
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/labs">Labs</NavLink></li>
          <li><NavLink to="/support">Support</NavLink></li>
        </ul>
      </nav>
      
      <Routes>
        <Route path="/" element={<MainHeader/>}>
        <Route index element={<Home/>}/>
        
        <Route path="/about"   element={<About/>}></Route>
        <Route path="/support"   element={<Support/>}></Route>
        <Route path="/labs" element={<Labs/>}></Route>
        <Route path="*" element={<NOtFound />}></Route>
        
        
        </Route>
        

      </Routes>


    </div>
  );
}

export default App;