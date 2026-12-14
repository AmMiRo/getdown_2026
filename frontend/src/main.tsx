import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import isPropValid from '@emotion/is-prop-valid';
import { StyleSheetManager } from 'styled-components';
import './index.css';
import App from './App.tsx';
import { ScrollToHashElement } from 'global/utils.ts';

function shouldForwardProp(prop: string, target: unknown) {
    if (typeof target === 'string') {
        // Check if the target is a DOM element (e.g., 'div')
        return isPropValid(prop);
    }
    return true; // Forward all props to other React components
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
