import { RouterProvider } from "react-router-dom";
import router from "./routes/router.jsx";
import { StockContextProvider } from "./contexts/StockContext.jsx";

function App() {
  return (
    <StockContextProvider>
      <RouterProvider router={router} />
    </StockContextProvider>
  );
}

export default App;
