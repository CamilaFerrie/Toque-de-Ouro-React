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
                <form className="busca">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.3-4.3" />
                    </svg>
                    <input
                     type="text" 
                     id="busca"
                     placeholder="Buscar produtos..."
                     value={busca}
                     onChange={evento => setBusca(evento.target.value)}
                    />
                </form>



                <button onClick={ExpRecMenu} className="icone_xicara">
                    <a href="index.html" aria-label="Início">
                        <svg viewBox="0 0 512 512" fill="none" stroke="currentColor" stroke-width="22" stroke-linecap="round" stroke-linejoin="round">

                            <ellipse cx="254" cy="118" rx="205" ry="42" transform="rotate(-17 254 118)" />
                            <path d="M64 184C72 215 86 238 100 254" />
                            <path d="M449 64C455 112 450 160 435 205C428 225 415 240 402 254" />

                            <path d="M46 228C46 212 56 204 70 202" />
                            <path d="M440 200C458 206 466 216 466 228" />
                            <path d="M46 228C150 285 362 285 466 228" />
                            <path d="M46 228C48 330 110 408 155 415" />
                            <path d="M466 228C464 330 402 408 357 415" />
                            <path d="M155 415H357" />

                            <path d="M160 415C160 445 175 457 195 457H317C337 457 352 445 352 415" />
                        </svg>
                    </a>
                </button>
            </div>
        </header>
    )
}

export default Header;