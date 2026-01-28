import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'
import CoinContextProvider from './context/CoinContext'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter> 
    <CoinContextProvider>
      <App /> 
      </CoinContextProvider>
    </BrowserRouter>
  </StrictMode>
)
