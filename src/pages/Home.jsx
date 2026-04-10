import { useMemo, useState } from 'react'

function Home() {
  const [darkMode, setDarkMode] = useState(false)

  const greeting = useMemo(() => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Bom dia'
    if (hour < 18) return 'Boa tarde'
    return 'Boa noite'
  }, [])

  const today = useMemo(() => {
    return new Date().toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    })
  }, [])

  return (
    <div className={darkMode ? 'home-screen dark-mode' : 'home-screen'}>
      <button className="emergency-btn" type="button">
        🆘 SOS
      </button>

      <header className="home-header">
        <div className="logo-area">
          <div className="logo-icon">💚</div>
          <div>
            <h1 className="logo-title">NOC Health</h1>
            <p className="logo-sub">Cuidado e Bem-Estar</p>
          </div>
        </div>

        <button
          className="dark-toggle"
          type="button"
          onClick={() => setDarkMode(prev => !prev)}
          title="Alternar tema"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </header>

      <section className="card welcome-card">
        <p className="welcome-greeting">{greeting}</p>
        <p className="welcome-name">Bem-vindo ao NOC Health</p>
        <p className="welcome-date">{today}</p>
      </section>

      <section className="card status-card">
        <h3>📊 Resumo de Hoje</h3>
        <div className="status-grid">
          <div className="status-item">
            <span className="status-icon">💉</span>
            <div>
              <p className="status-label">Pressão</p>
              <p className="status-val">—</p>
            </div>
          </div>
          <div className="status-item">
            <span className="status-icon">🩸</span>
            <div>
              <p className="status-label">Glicemia</p>
              <p className="status-val">—</p>
            </div>
          </div>
          <div className="status-item">
            <span className="status-icon">💊</span>
            <div>
              <p className="status-label">Remédios</p>
              <p className="status-val">—</p>
            </div>
          </div>
          <div className="status-item">
            <span className="status-icon">😊</span>
            <div>
              <p className="status-label">Humor</p>
              <p className="status-val">—</p>
            </div>
          </div>
        </div>
        <div className="tudo-certo hidden">✅ Tudo certo! Todos os dados de hoje estão normais.</div>
      </section>

      <h3 className="section-title">⚡ Atalhos Rápidos</h3>
      <div className="shortcuts-grid">
        <button className="shortcut-card" type="button">💉<span>Registrar Pressão</span></button>
        <button className="shortcut-card" type="button">🩸<span>Registrar Glicemia</span></button>
        <button className="shortcut-card" type="button">💊<span>Meus Remédios</span></button>
        <button className="shortcut-card" type="button">📝<span>Diário de Saúde</span></button>
        <button className="shortcut-card" type="button">📍<span>Localização</span></button>
        <button className="shortcut-card" type="button">📞<span>Contatos</span></button>
      </div>

      <nav className="bottom-nav">
        <button className="nav-btn active" type="button">🏠<span>Início</span></button>
        <button className="nav-btn" type="button">👤<span>Cadastro</span></button>
        <button className="nav-btn" type="button">💊<span>Remédios</span></button>
        <button className="nav-btn" type="button">❤️<span>Saúde</span></button>
        <button className="nav-btn" type="button">📋<span>Histórico</span></button>
      </nav>
    </div>
  )
}

export default Home
