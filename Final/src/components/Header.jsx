import { Link } from 'react-router-dom'
import './Header.css'


function Header({ menuItems }) {
  return (
    <header className="header">
      <nav className="container">
        <div className="nav-content">
          <div className="logo">
            <h2>ISIL - Aprende a tu Manera</h2>
          </div>
          <ul className="nav-menu">
            {}
            {menuItems.map((item, index) => (
              <li key={index}>
                <Link to="/">{item}</Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  )
}

export default Header
