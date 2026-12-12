// src/App.jsx
import 'react-toastify/dist/ReactToastify.css';
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { ParsingProvider } from './contexts/ParsingContext';
import { ToastContainer } from 'react-toastify';

function App() {
    const isLoggedIn = true;
    const router = createRouter({ routeTree });

    return (
        <>
            <ToastContainer /> {/* Контейнер доступен для всего приложения */}
            <ParsingProvider>
                <RouterProvider router={router} context={{ isLoggedIn }} />
            </ParsingProvider>
        </>
    );
}

export default App;
