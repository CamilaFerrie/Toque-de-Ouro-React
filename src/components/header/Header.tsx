import './Header.css';
import logo from '../../assets/img/Logo.png';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

function Header() {
    const navigate = useNavigate();
    const [busca, setBusca] = useState('');

    function ExpRecMenu() {
        const header = document.querySelector('header');

        if (!header) return;

        header.classList.add('animado');

        header.classList.toggle('menu_aberto');

        setTimeout(() => {
            header.classList.remove('animando');
        }, 250);
    }

    return (
        <header>
            <div className="container">
                <div className="logo">
                    <img src={logo} alt="Logo escrito Toque de Ouro" />
                </div>
            </div>
        </header>
    )
}

export default Header;