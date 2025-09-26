import './Navbar.css';
import { Plus } from 'lucide-react';
import {  } from 'lucide-react';

function Navbar(){  
    return(
        <header>
            <nav className="navbar">
                <button className="navbar-logo">
                    <img src="./src/assets/Icone_BillyFazendas.png" alt="Logo" />
                </button>
                <div className='buttons-container'>
                    <button className="navbar-button">
                        <Plus />
                        <span>Adicionar</span>
                    </button>
                    <button className="navbar-button">
                        <Plus />
                        <span>Adicionar</span>
                    </button>
                </div>
                
                <button className="github-button">
                    <img src="./src/assets/github.svg" alt="Logo" />
                </button>
            </nav>
        </header>
    );
}

export default Navbar;