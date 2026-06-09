function Sobre() {
  const alunos = ['Aluno 1', 'Aluno 2', 'Aluno 3', 'Aluno 4', 'Aluno 5']
  const professores = ['Professora SESI', 'Professora SENAI', 'Professora SENAI']

  return (
    <>
      <main className="about-page">
        <h1>Criadores</h1>
        <div className="people-grid creators-grid">
          {alunos.map((nome) => (
            <article className="person-card" key={nome}>
              <div className="person-photo" aria-hidden="true">🙂</div>
              <h2>{nome}</h2>
            </article>
          ))}
        </div>

        <h1>Professores</h1>
        <div className="people-grid teachers-grid">
          {professores.map((nome, index) => (
            <article className="person-card" key={`${nome}-${index}`}>
              <div className="person-photo" aria-hidden="true">🙂</div>
              <h2>{nome}</h2>
            </article>
          ))}
        </div>
      </main>

      <footer>
        <p>© 2026 Suricateam</p>
      </footer>
    </>
  )
}

export default Sobre
