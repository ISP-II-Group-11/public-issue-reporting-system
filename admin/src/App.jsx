import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import "../src/services/api.js";

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}