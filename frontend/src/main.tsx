import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import isPropValid from '@emotion/is-prop-valid';
import { StyleSheetManager } from 'styled-components';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './index.css';
import App from './App.tsx';

function shouldForwardProp(prop: string, target: unknown) {
    if (typeof target === 'string') {
        // Check if the target is a DOM element (e.g., 'div')
        return isPropValid(prop);
    }
    return true; // Forward all props to other React components
}

function ScrollToHashElement() {
    const { hash } = useLocation();

    useEffect(() => {
        if (hash) {
            const id = hash.replace('#', '');
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }, [hash]);

    return null;
}

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <StyleSheetManager shouldForwardProp={shouldForwardProp}>
            <BrowserRouter>
                <App />

                <ScrollToHashElement />
            </BrowserRouter>
        </StyleSheetManager>
    </StrictMode>
);
