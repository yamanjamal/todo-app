import { Navigate, Route, createBrowserRouter, createRoutesFromElements } from "react-router-dom";
import { SplashPage } from "./pages/SplashPage";
import { Suspense } from "react";
import StatusRouting from "./modules/status/StatusRouting";
import TodoRouting from "./modules/todo/TodoRouting";

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route>
      <Route path="todos/*" element={<Suspense fallback={<SplashPage />} children={<TodoRouting />} />} />

      <Route path="status/*" element={<StatusRouting />} />
      <Route path="/*" element={<Navigate to="/status/404" />} />
    </Route>
  )
);

