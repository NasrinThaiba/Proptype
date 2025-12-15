import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import UserCard from './UserCard.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App name={"Nasrin"}/>
    <UserCard name="Thaiba" age={24} isAllowed={true}/>
  </StrictMode>,
)
