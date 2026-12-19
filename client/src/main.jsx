import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import App from "./App.jsx";
import "./i18n/i18n.js";
import "./index.css";
import { AuthProvider } from "./context/AuthContext.jsx";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <App />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3600,
              style: {
                fontFamily: '"Times New Roman", Times, Georgia, serif',
                background: "rgba(250, 253, 249, 0.92)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                color: "#172517",
                border: "1px solid rgba(200, 219, 197, 0.95)",
                borderRadius: "9999px",
                padding: "10px 18px",
                fontSize: "0.9375rem",
                fontWeight: 600,
                boxShadow: "0 12px 30px -10px rgba(24, 55, 36, 0.22)",
              },
              success: {
                iconTheme: { primary: "#234E34", secondary: "#F2F7F1" },
              },
              error: {
                iconTheme: { primary: "#A84A3E", secondary: "#F8EAE8" },
              },
            }}
          />
        </AuthProvider>
      </QueryClientProvider>
    </BrowserRouter>
  </React.StrictMode>
);
