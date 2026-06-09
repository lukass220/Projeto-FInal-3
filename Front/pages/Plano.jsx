function Plano() {
  return (
    <>
      <section className="page-hero">
        <h1>Plano de estudos</h1>
      </section>

      <main className="study-page">
        <div className="pill-search">
          <input type="text" placeholder="Escreva sua busca" />
        </div>

        <section className="study-content">
          <h2>Plano de Estudo de Química (2h por dia)</h2>

          <h3>Segunda - Ligações Químicas</h3>
          <ul>
            <li>Tipos: iônica, covalente e metálica</li>
            <li>Regra do octeto</li>
            <li>Polaridade das ligações</li>
            <li>Onde estudar: aulas no YouTube + resumo no caderno</li>
          </ul>

          <h3>Terça - Estequiometria</h3>
          <ul>
            <li>Mol e massa molar</li>
            <li>Balanceamento de equações</li>
            <li>Cálculos simples (regra de 3)</li>
            <li>Prática: exercícios</li>
          </ul>

          <h3>Quarta - Termoquímica</h3>
          <ul>
            <li>Conceito de calor (endo e exotérmica)</li>
            <li>Entalpia</li>
            <li>Lei de Hess (básico)</li>
            <li>Onde estudar: teoria + exercícios leves</li>
          </ul>

          <h3>Quinta - Soluções</h3>
          <ul>
            <li>Concentração (g/L, mol/L)</li>
            <li>Diluição</li>
            <li>Misturas</li>
            <li>Prática: exercícios</li>
          </ul>

          <h3>Sexta - Equilíbrio Químico</h3>
          <ul>
            <li>Conceito de equilíbrio</li>
            <li>Constante (Kc)</li>
            <li>Princípio de Le Chatelier</li>
            <li>Onde estudar: teoria + exemplos</li>
          </ul>

          <h3>Sábado - Eletroquímica</h3>
          <ul>
            <li>Pilhas e baterias</li>
            <li>Ânodo e cátodo</li>
            <li>Oxidação e redução</li>
            <li>Prática: exercícios</li>
          </ul>

          <h3>Domingo - Revisão + Temas Teóricos</h3>
          <ul>
            <li>Química Orgânica: cadeias carbônicas, funções orgânicas</li>
            <li>Ciclo do Carbono: etapas e importância</li>
            <li>Química Inorgânica: ácidos, bases, sais e óxidos</li>
            <li>Revisão geral da semana</li>
          </ul>

          <h3>Dica</h3>
          <ul>
            <li>Estude 1h de teoria e 1h de exercícios</li>
            <li>Revise o conteúdo anterior por 10 minutos</li>
            <li>Foque mais em exercícios nas matérias de cálculo</li>
          </ul>
        </section>
      </main>

      <footer>
        <p>© 2026 Suricateam</p>
      </footer>
    </>
  )
}

export default Plano

