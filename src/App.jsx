import './App.css'
import { NavLink, Outlet } from 'react-router-dom'

function App() {
  return (
    <>
      <nav className="navbar">
        <NavLink to="/">DragonBall</NavLink>
        <NavLink to="/about">Pokemon</NavLink>
        <NavLink to="/contact">Naruto</NavLink>
      </nav>

      <Outlet />
    </>
  )
}

export default App
