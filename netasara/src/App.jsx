import { useState } from "react";
import "./App.css";
import Register from "./register";
import Login from "./login";
import { BrowserRouter, Routes, Route, Link } from "react-router";
import Posts from "./posts";
import Todos from "./todo";
import Albums from "./album";
import Info from "./info";

// import { routes } from "react-router";

function App() {
  //
  return (
    <>
      <Login />
      <Register />

      <BrowserRouter>
        <nav>
          <Link to="/posts">posts</Link>
          <Link to="/info">info</Link>
          <Link to="/album">album</Link>
          <Link to="/todo">todo</Link>
        </nav>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/info" element={<Info />} />
          <Route path="/album" element={<Albums />} />
          <Route path="/todo" element={<Todos />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
