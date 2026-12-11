
import { useState } from 'react';

function Acesso({ entrar }) {
  const [modo, setModo] = useState('login');
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  function criarConta(e) {
    e.preventDefault();

    if (senha.length < 6) {
      setErro('A senha precisa ter pelo menos 6 caracteres.');
      return;
    }

    const conta = { nome, email, senha };

    localStorage.setItem(
      'clinica_conta',
      JSON.stringify(conta)
    );

    setErro('Conta criada com sucesso! Faça seu login.');
    setModo('login');
    setSenha('');
  }

  function fazerLogin(e) {
    e.preventDefault();

    const contaSalva = localStorage.getItem('clinica_conta');

    if (!contaSalva) {
      setErro('Você precisa criar uma conta primeiro.');
      return;
    }

    const conta = JSON.parse(contaSalva);

    if (
      email === conta.email &&
      senha === conta.senha
    ) {
      entrar({
        nome: conta.nome,
        email: conta.email
      });
    } else {
      setErro('E-mail ou senha incorretos.');
    }
  }

  return (
    <div className="tela-acesso">
      <div className="cartao-acesso">
        <h1 className="logo-acesso">
          ✚ Clínica BemViver
        </h1>

        <p className="descricao-acesso">
          {modo === 'login'
            ? 'Entre na sua conta'
            : 'Crie sua conta'}
        </p>

        <form onSubmit={modo === 'login' ? fazerLogin : criarConta}>
          {modo === 'cadastro' && (
            <input
              type="text"
              placeholder="Seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Sua senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />

          <button type="submit">
            {modo === 'login'
              ? 'Entrar'
              : 'Criar minha conta'}
          </button>
        </form>

        {erro && (
          <p className="erro-acesso">{erro}</p>
        )}

        <p
          className="trocar-modo"
          onClick={() => {
            setModo(modo === 'login' ? 'cadastro' : 'login');
            setErro('');
          }}
        >
          {modo === 'login'
            ? 'Não tem conta? Criar conta'
            : 'Já tem conta? Fazer login'}
        </p>
      </div>
    </div>
  );
}

export default Acesso;
