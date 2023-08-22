import { Navigate, Route, Routes } from "react-router-dom";
import TodoComponent from "./TodoComponent";
import TodoIndex from "./pages/TodoIndex";
import { TodoShow } from "./pages/TodoShow";
import { TodoUpdate } from "./pages/TodoUpdate";
import TodoCreate from "./pages/TodoCreate";

const TodoRouting = () => {
  return (
    <Routes>
      <Route path="/" element={<TodoComponent />}>
        <Route path="/" element={<TodoIndex />} />
        <Route path="/create" element={<TodoCreate />} />
        <Route path="/show/:id" element={<TodoShow />} />
        <Route path="/update/:id" element={<TodoUpdate />} />
      </Route>

      <Route path="/*" element={<Navigate to="/status/404" />} />
    </Routes>
  );
};

export default TodoRouting;
