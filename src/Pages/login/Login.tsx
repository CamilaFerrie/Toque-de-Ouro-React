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

                        <form onSubmit={logar}>
                            <div className="form_email">
                                <input
                                 className='input_login'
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
                                 className='input_login'
                                 type="password"
                                 id="senha"
                                 placeholder='Senha'
                                 onChange={evento => setSenha (evento.target.value)}
                                 required 
                                />
                            </div>
                            <div className="login_botao_wrap">
                              <button className="login_botao_submit" type="submit" disabled={enviando}>
                                {enviando ? 'Entrando...' : 'Login'}
                              </button>
                            </div>
                            {erro && <p className="login_erro">{erro}</p>}

                        </form>
                    </div>
                </section>
            </main>
        </>
    )
}

export default Login;