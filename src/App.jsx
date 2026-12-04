import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import Card from './components/Card/Card.jsx'
import Lista from './components/Lista/Lista.jsx'

const conceitos = [
  'Componentes funcionais',
  'Dados via props',
  'Listas com .map()',
]

function App() {
  return (
    <>
      <Header />

      <main className="page-content">
        <section className="intro" aria-labelledby="intro-title">
          <p className="eyebrow">MEU PRIMEIRO PROJETO REACT</p>
          <h2 id="intro-title">
            Interfaces feitas de <span>pequenas partes.</span>
          </h2>
          <p className="intro-copy">
            Cada componente tem uma responsabilidade e pode ser reutilizado
            sempre que a interface precisar dele.
          </p>
        </section>

        <section className="learning-section" aria-labelledby="cards-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">NA PRÁTICA</p>
              <h2 id="cards-title">O que estou aprendendo</h2>
            </div>
            <span className="section-count">03 conceitos</span>
          </div>

          <div className="card-grid">
            <Card
              number="01"
              title="Componentes"
              description="Blocos independentes de interface, escritos como funções JavaScript."
              label="Estrutura"
            />
            <Card
              number="02"
              title="Props"
              description="Informações que um componente recebe para apresentar conteúdos diferentes."
              label="Reutilização"
            />
            <Card
              number="03"
              title="JSX"
              description="Uma sintaxe familiar para descrever a interface junto da lógica do React."
              label="Sintaxe"
            />
          </div>
        </section>

        <section className="list-section" aria-labelledby="list-title">
          <div className="list-icon" aria-hidden="true">
            {'</>'}
          </div>
          <div className="list-content">
            <p className="eyebrow">RESUMO DA AULA</p>
            <h2 id="list-title">Conceitos praticados</h2>
            <Lista itens={conceitos} />
          </div>
          <span className="list-note">renderizado com .map()</span>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default App
