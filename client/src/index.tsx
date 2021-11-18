import { Web3ReactProvider } from "@web3-react/core";
import React from "react";
import ReactDOM from "react-dom";
import { CommonGoodContextProvider } from "context/CommonGoodContext";
import {SafeProvider} from "context/SafeContext";

import App from "./App";
import "./index.css";
import "./fonts.css";
import reportWebVitals from "./reportWebVitals";
import { getLibrary, Web3ContextProvider } from "./web3";

ReactDOM.render(
    <React.StrictMode>
        <Web3ReactProvider getLibrary={getLibrary}>
            <Web3ContextProvider>
                <SafeProvider>
                    <CommonGoodContextProvider>
                        <App />
                    </CommonGoodContextProvider>
                </SafeProvider>
            </Web3ContextProvider>
        </Web3ReactProvider>
    </React.StrictMode>,
    document.getElementById("root")
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
