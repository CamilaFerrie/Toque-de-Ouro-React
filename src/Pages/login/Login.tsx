import './Login.css'
import { useState, type FormEvent } from 'react';
import { useNavigate } from "react-router-dom"
import authService from "../../services/authService"

function Login() {
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [erro, setErro] = useState('')
    const [enviando, setEnviando] = useState(false)

    const navegate = useNavigate();

    const logar = async (evento: FormEvent<HTMLFormElement>) => {
        evento.preventDefault();
        setEnviando(true);
        setErro('');

        try{
            await authService.logar(email, senha);
            navegate('/admprodutos')
        } catch {
            setErro('Não foi possível entrar. Email ou senha incorretos!')
        } finally {
            setEnviando(false);
        }
    }

    return (
        <>
            <main className='login'>
                <section className="login_sessão">
                    <div className="form_container">
                        <h2>Login</h2>

                        <form action="#">
                            <div className="form_email">
                                <input
                                 type="text"
                                 id='email'
                                 placeholder='Email'
                                 value={email}
                                 onChange={evento => setEmail(evento.target.value)}
                                 required 
                                  />
                            </div>

                            <div className="form_email">
                                <input
                                 type="password"
                                 id="senha"
                                 placeholder='Senha'
                                 
                                 required 
                                />
                            </div>

                            <button type="submit">Login</button>
                        </form>
                    </div>
                </section>
            </main>
        </>
    )
}

export default Login;