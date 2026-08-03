import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ThemeProviderWrapper } from './context/ThemeContext'
import { FinanceProvider } from './context/FinanceContext'
import GlobalStyles from './styles/GlobalStyles'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProviderWrapper>
      <FinanceProvider>
        <BrowserRouter>
          <GlobalStyles />
          <App />
        </BrowserRouter>
      </FinanceProvider>
    </ThemeProviderWrapper>
  </React.StrictMode>
)
