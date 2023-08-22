import { Navigate, Route, createBrowserRouter, createRoutesFromElements } from "react-router-dom";
// import StatusRouting from "./modules/status/StatusRouting";

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/meme" element={<Meme />} />
    // <Route>

    //   <Route path="status/*" element={<StatusRouting />} />
    //   <Route path="/*" element={<Navigate to="/status/404" />} />
    // </Route>
  )
);

