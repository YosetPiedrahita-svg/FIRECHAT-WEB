import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { firebaseConfig } from "./config/firebase.config.ts";
import FirebaseServices from "./config/firebase-services.tsx";
import { FirebaseAppProvider } from "reactfire";

import { BrowserRouter } from "react-router";

import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FirebaseAppProvider firebaseConfig={firebaseConfig}>
      <FirebaseServices>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </FirebaseServices>
    </FirebaseAppProvider>
  </StrictMode>,
);
