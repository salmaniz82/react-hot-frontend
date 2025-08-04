import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router";
import LayoutMain from "./layout/LayoutMain";
import Home from "./Home";
import Todo from "./Todo";
import DiceGame from "./DiceGame";
import DndNative from "./DndNative";
import Login from "./Login";
import Logout from "./Logout";
import Register from "./Register";
import Todoreducer from "./Todoreducer";
import Notfound from "./NotFound";
import Context from "./Context";
import Effect from "./Effect";
import "./App.css";

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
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
        <Route path="/todoreducer" element={<Todoreducer />} />
      </Route>
      <Route path="*" element={<Notfound />} />
    </>
  )
);

export default function App() {
  return <RouterProvider router={router} />;
}
