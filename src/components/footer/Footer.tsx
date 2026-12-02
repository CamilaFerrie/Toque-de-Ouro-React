import './Footer.css';
import logo from '../../assets/img/Logo.png';
import { Link } from 'react-router-dom';

function Footer() {
    return(
    <footer>
      <div className="footer_rodape">
        <Link to="/login">
          <img src={logo} alt="Logo escrito Toque de Ouro" />
        </Link>

        <p className="traco">©2026 Toque de Ouro. Todos os direitos reservados.</p>

        <div className="redes_sociais">
          <ul>
            <li>
              <Link to="https://instagram.com" target="_blank" rel="noreferrer">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" fill="currentColor">
                  {}
                </svg>
              </Link>
            </li>

            <li>
              <Link to="https://wa.me" target="_blank" rel="noreferrer">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" fill="currentColor">
                  {/* SVG path(s) */}
                </svg>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
    )
}

export default Footer;