import React from "react";
import Home from "./pages/Home";
import History from "./pages/History";
import Editor from "./pages/Editor";
import Login from "./pages/Login";
import { Route, Routes } from "react-router";
const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route path="/login" element={<Login></Login>}></Route>
        <Route path="/history" element={<History></History>}></Route>
        <Route path="/Editor" element={<Editor></Editor>}></Route>
      </Routes>
    </>
  );
};

export default App;
