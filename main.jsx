import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

/* ── Login simples ── */
const USUARIOS = [
  { usuario: 'diogo', senha: 'ejdd2024', nome: 'Diogo' },
  { usuario: 'admin', senha: 'alugueis2024', nome: 'Administrador' },
]

const estilo = `
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Montserrat', sans-serif; background: #0b0d14; color: #e2e4f0; }
`

function Login({ onLogin }) {
  const [usuario, setUsuario] = useState('')
  const [senha, setSenha]     = useState('')
  const [erro, setErro]       = useState('')

  const entrar = () => {
    const user = USUARIOS.find(u => u.usuario === usuario.trim().toLowerCase() && u.senha === senha)
    if (user) { onLogin(user) }
    else { setErro('Usuário ou senha incorretos.') }
  }

  const inp = {
    width: '100%',
    background: '#1a1d2e',
    border: '1px solid #2a2d40',
    borderRadius: 12,
    padding: '13px 16px',
    color: '#e2e4f0',
    fontSize: 14,
    fontFamily: 'inherit',
    outline: 'none',
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0b0d14' }}>
      <div style={{ width: 360, background: '#13151f', border: '1px solid #1e2235', borderRadius: 24, padding: 40 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🏢</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#fff' }}>Gestão de Aluguéis</div>
          <div style={{ fontSize: 11, color: '#3b4fd8', fontWeight: 700, marginTop: 4, letterSpacing: 1 }}>EJDD · EDEVALDO</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label style={{ fontSize: 10, color: '#667799', fontWeight: 700, letterSpacing: 0.8, textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>Usuário</label>
            <input
              style={inp}
              value={usuario}
              onChange={e => { setUsuario(e.target.value); setErro('') }}
              onKeyDown={e => e.key === 'Enter' && entrar()}
              placeholder="seu usuário"
              autoComplete="username"
            />
          </div>
          <div>
            <label style={{ fontSize: 10, color: '#667799', fontWeight: 700, letterSpacing: 0.8, textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>Senha</label>
            <input
              style={inp}
              type="password"
              value={senha}
              onChange={e => { setSenha(e.target.value); setErro('') }}
              onKeyDown={e => e.key === 'Enter' && entrar()}
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>

          {erro && (
            <div style={{ color: '#f87171', fontSize: 12, fontWeight: 600, textAlign: 'center' }}>⚠ {erro}</div>
          )}

          <button
            onClick={entrar}
            style={{ background: '#3b4fd8', color: '#fff', border: 'none', borderRadius: 12, padding: '14px', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', marginTop: 4 }}
          >
            Entrar
          </button>
        </div>

        <div style={{ marginTop: 24, padding: 16, background: '#0d0f18', borderRadius: 10, fontSize: 11, color: '#445566', lineHeight: 1.8 }}>
          <div style={{ fontWeight: 700, color: '#667799', marginBottom: 4 }}>ACESSOS:</div>
          <div>👤 <strong style={{ color: '#7b8ff0' }}>diogo</strong> / ejdd2024</div>
          <div>👤 <strong style={{ color: '#7b8ff0' }}>admin</strong> / alugueis2024</div>
          <div style={{ marginTop: 6, color: '#3a3f55', fontSize: 10 }}>Altere as senhas no arquivo src/main.jsx</div>
        </div>
      </div>
    </div>
  )
}

/* ── Root ── */
function Root() {
  const [user, setUser] = useState(null)

  if (!user) return <Login onLogin={setUser} />

  return (
    <div>
      {/* Barra de usuário logado */}
      <div style={{
        position: 'fixed', top: 0, right: 0, zIndex: 999,
        padding: '8px 16px',
        background: '#0d1018',
        borderLeft: '1px solid #1a1d2e',
        borderBottom: '1px solid #1a1d2e',
        borderBottomLeftRadius: 12,
        display: 'flex', alignItems: 'center', gap: 12,
        fontSize: 12, color: '#667799',
      }}>
        <span>👤 <strong style={{ color: '#e2e4f0' }}>{user.nome}</strong></span>
        <button
          onClick={() => setUser(null)}
          style={{ background: 'transparent', border: '1px solid #2a2d40', color: '#f87171', borderRadius: 8, padding: '4px 10px', fontSize: 11, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}
        >
          Sair
        </button>
      </div>
      <App />
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <style>{estilo}</style>
    <Root />
  </StrictMode>
)
