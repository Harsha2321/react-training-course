import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Assignment1 from './assignments/assignment1/Assignment1.jsx'
import ToDoList from './assignments/assignment2_ToDoList/ToDoList.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}

    {/* <Assignment1 /> */}
    <ToDoList />
  </StrictMode>,
)
