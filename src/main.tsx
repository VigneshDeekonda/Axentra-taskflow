// Mounts the React app with routing, theme support, and global styles.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client"; //create the root where react displays the application
import { BrowserRouter } from "react-router-dom"; //navigation between differnt pages
import { ThemeProvider } from "./context/ThemeContext"; //used for applcaion themes
import App from "./App"; //Main app load
import "./index.css";//Main globa css files

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);