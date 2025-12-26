// import { createRoot } from 'react-dom/client'
import "@fortawesome/fontawesome-free/css/all.min.css";
import React from 'react';
import { BrowserRouter } from "react-router-dom";
import ReactDOM from 'react-dom/client'
import App from './App.jsx'



// createRoot(document.getElementById('root')).render(
ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        {/* MuiRootProvider (Emotion Cache/Theme) must wrap everything */}
        {/* <MuiRootProvider>  */}
            <BrowserRouter>
                {/* <AnalyticsTracker /> */}
                <App />
            </BrowserRouter>
        {/* </MuiRootProvider> */}
    </React.StrictMode>
)
