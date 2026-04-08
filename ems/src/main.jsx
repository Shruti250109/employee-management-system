import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { setLocalStorage } from './utils/LocalStorage'
import AuthProvider from './context/AuthProvider.jsx'

setLocalStorage()
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
     <App />
    </AuthProvider>

      
      
    
  </StrictMode>,
)
