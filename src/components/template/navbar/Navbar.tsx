import './Navbar.css';
import { Plus } from 'lucide-react';

function Navbar(){  
    return(
        <header>
            <nav className="navbar">
                <div className="navbar-logo">
                    <img src="./src/assets/Icone_BillyFazendas.png" alt="Logo" />
                </div>
                <button className="navbar-button">
                    <Plus />
                    <span>Adicionar</span>
                </button>
            </nav>
        </header>
    );
}

export default Navbar;