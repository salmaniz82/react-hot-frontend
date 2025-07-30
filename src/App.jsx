import "./App.css";

import Notfound from "./NotFound";
import Context from "./Context";
import Effect from "./Effect";

import { Routes, Route } from "react-router";

import LayoutMain from "./layout/LayoutMain";
import Home from "./Home";
import Todo from "./Todo";
import DiceGame from "./DiceGame";
import DndNative from "./DndNative";
import Login from "./Login";
import Test from "./Test";
import ParentToChild from "./Ptc";
import Logout from "./Logout";
import Register from "./Register";
import Optimax from "./Optimax";

export default function App() {
  return (
    <Routes>
      <Route element={<LayoutMain />}>
        <Route path="/" element={<Home />} />
        <Route path="/todo" element={<Todo />} />
        <Route path="/dice-game" element={<DiceGame />} />
        <Route path="/dnd-native" element={<DndNative />} />
        <Route path="/context" element={<Context />} />
        <Route path="/effect" element={<Effect />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/test" element={<Test />} />
        <Route path="/p2c" element={<ParentToChild />} />
        <Route path="/optimax" element={<Optimax />} />
      </Route>
      <Route path="*" element={<Notfound />} />
    </Routes>
  );
}
