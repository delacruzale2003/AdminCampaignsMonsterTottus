
import logo from '/monster.png';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';


import Tiendas from './pages/Tiendas';
import Registros from './pages/Registros';

import PillNav from './components/ui/PillNav';




function App() {
  return (
    <Router>
      <div>
        {/* FloatingDock siempre se mantendrá visible en todas las páginas */}
        
        <PillNav
  logo={logo}
  logoAlt="Company Logo"
  items={[
    
    { label: 'Tiendas', href: '/tiendas' },
    { label: 'Registros', href: '/registros' },
    
  ]}
  activeHref="/"
  className="custom-nav"
  ease="power2.easeOut"
  baseColor="#000000"
  pillColor="#ffffffff"
  hoveredPillTextColor="#ffffff"
  pillTextColor="#000000"
/>
        {/* Definición de rutas */}
        <Routes>
          <Route path="/" element={<Tiendas />} />
          <Route path="/tiendas" element={<Tiendas />} />
          <Route path="/registros" element={<Registros />} />
          
          
          
        </Routes>
        
      </div>
    </Router>
  );
}
export default App
