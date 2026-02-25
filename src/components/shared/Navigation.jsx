import { NavLink } from 'react-router-dom';
import { personal } from '../../data/portfolio';
import './Navigation.css';

export default function Navigation() {
  return (
    <nav className="main-navigation">
      <div className="nav-container">
        <NavLink to="/" className="nav-brand">
          <span className="nav-brand-text">{personal.name}</span>
          <span className="nav-brand-dot">●</span>
        </NavLink>

        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} end>
            Home
          </NavLink>
          <NavLink to="/skills" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Skills
          </NavLink>
          <NavLink to="/projects" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Projects
          </NavLink>
          <NavLink to="/education" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Education
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
