import React from "react";
import { Web3Provider } from "./context/Web3Context";
import { SafeProvider } from "./context/SafeContext";
import AppRouter from "./router";
import "./App.css";
import { AccountProvider } from "./context/AccountContext";
import { Footer } from "./components/Footer";

export const App = () => {
  return (
    <Web3Provider>
      <SafeProvider>
        <AccountProvider>
          <AppRouter />
          <Footer />
        </AccountProvider>
      </SafeProvider>
    </Web3Provider>
  );
};
