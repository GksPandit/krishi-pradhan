import { lazy, Suspense } from "react";
import Loader from "./components/common/Loader";

const AppRoutes = lazy(() => import("./routes/AppRoutes"));

function App() {
  return (
    <Suspense
      fallback={
        <Loader
          label="Loading Krishi Pradhan Bharat"
          className="min-h-screen"
        />
      }
    >
      <AppRoutes />
    </Suspense>
  );
}

export default App;
