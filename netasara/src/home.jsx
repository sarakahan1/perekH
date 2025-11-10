// import React from "react";

// function Home() {
//   return (
//     <BrowserRoutes>
//       <Routes>
//         <Route path="/posts" element={<posts />} />
//         <Route path="/info" element={<info />} />
//         <Route path="/album" element={<album />} />
//         <Route path="/todo" element={<todo />} />
//       </Routes>
//     </BrowserRoutes>
//   );import { BrowserRoutes, Routes, Route, Link } from "react-router";

// }

// export default Home;
// routes;

import { BrowserRouter, Routes, Route, Link } from "react-router";
import Posts from "./posts";
import Todos from "./todo";
import Albums from "./album";
import Info from "./info";

function Home() {
  <BrowserRouter>
    <nav>
      <Link to="/posts">posts</Link>
      <Link to="/info">info</Link>
      <Link to="/album">album</Link>
      <Link to="/todo">todo</Link>
    </nav>
    <Routes>
      {/* <Route path="/" element={<App />} /> */}
      <Route path="/posts" element={<Posts />} />
      <Route path="/info" element={<Info />} />
      <Route path="/album" element={<Albums />} />
      <Route path="/todo" element={<Todos />} />
    </Routes>
  </BrowserRouter>;
}

export default Home;
