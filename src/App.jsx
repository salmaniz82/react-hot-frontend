import { RouterProvider, createBrowserRouter } from "react-router";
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
import "./App.css";
import Profile from "./Context";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LayoutMain />,
    children: [
      { index: true, element: <Home /> },
      { path: "todo", element: <Todo /> },
      { path: "dice-game", element: <DiceGame /> },
      { path: "dnd-native", element: <DndNative /> },
      { path: "profile", element: <Profile /> },
      { path: "register", element: <Register /> },
      { path: "login", element: <Login /> },
      { path: "logout", element: <Logout /> },
      { path: "todoreducer", element: <Todoreducer /> },
    ],
  },
  {
    path: "*",
    element: <Notfound />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
