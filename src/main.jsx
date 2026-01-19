import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ClerkProvider } from "@clerk/clerk-react";
import { Provider } from "react-redux";
import App from "./App";
import "./index.css";
import { DataProvider } from "./context/DataContext";
import store from "./store/store";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Clerk Publishable Key");
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
          <DataProvider>
            <App />
          </DataProvider>
        </ClerkProvider>
      </BrowserRouter>
    </Provider>
  </StrictMode>
);
