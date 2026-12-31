import { familia } from './data/familia'
import Reveal from './components/Reveal'
import logo from './assets/logo.png'

const simbolos = [
  ['Coroas', 'O Rei Pompílio e a Rainha Lourdes.'],
  ['Flor de primavera', 'O bairro de Campinas, uma das primeiras casas da família, e o rejuvenescimento.'],
  ['Café', 'O início do bairro Primavera, antes grandes áreas de plantio em Campinas.'],
  ['Cachorro', 'Presente desde o início: Rex, Toquinho e Leão.'],
  ['Fogão a lenha', 'O almoço de domingo, a união e a comida que nunca faltou.'],
  ['Materiais de bombeiro', 'A profissão de Pompílio e os filhos militares: bombeiros, Exército e Polícia Militar.'],
  ['Bananeira', 'Fartura da casa da família, em sobremesas e no prato.'],
  ['Ebenézer', 'Frase de Lourdes a cada conquista: "Até aqui nos ajudou o Senhor", mantida em hebraico no brasão.'],
  ['Quatro estrelas', 'Filhos, netos, bisnetos e tataranetos de Pompílio.'],
  ['Azul e branco', 'Campinas e Mato Grosso, onde boa parte da família vive até hoje.'],
]

export default function App() {
  const filhos = familia.filhos || []
  return (
    <main>
      <section className="hero">
        <div>
          <img className="hero-logo" src={logo} alt="Logo oficial da Família Alves" />
          <p className="flutua">אבנעזר</p>
          <h1>Família Alves</h1>
          <p className="lema">Ebenézer - até aqui nos ajudou o Senhor</p>
          <p>Pompílio Alves Filho e Lourdes Tomaz Alves, {filhos.length} filhos, quatro gerações.</p>
          <div className="stats">
            <span><b>{filhos.length}</b>filhos</span>
            <span><b>4</b>gerações</span>
            <span><b>2</b>estados: SP e MT</span>
          </div>
        </div>
      </section>
      <section className="wrap">
        <Reveal><h2>Identidade visual</h2><p>Cada elemento do brasão guarda um pedaço da história.</p></Reveal>
        <div className="grid">
          {simbolos.map(([t, d], i) => (
            <Reveal key={t} delay={i * 70}><article className="card"><h3>{t}</h3><p className="card-text">{d}</p></article></Reveal>
          ))}
        </div>
      </section>
    </main>
  )
}
