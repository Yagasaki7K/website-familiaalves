import Reveal from '../components/Reveal'
const marcos = [
  ['Pompílio e Lourdes', 'O casal que dá origem à família registrada: ele bombeiro, ela dona da frase Ebenézer a cada terreno novo ou conquista. Casaram-se em 05/01/1950, em Mogi Mirim, SP, segundo Marcos. Cidades de origem ainda em pesquisa.'],
  ['Chácara Primavera, Campinas', 'Uma das primeiras casas da família, em bairro nascido como região de chácaras, de ruas com nome de flores, perto do Taquaral. A casa dura até hoje.'],
  ['16 filhos', 'Nascidos entre 1952 e 1990 segundo os registros da família, vários seguindo a vida militar: bombeiros, Exército e Polícia Militar.'],
  ['Campinas e Mato Grosso', 'Azul e branco do brasão: parte da família se cultivou em Mato Grosso e vive lá até hoje.'],
  ['Quatro gerações', 'Filhos, netos, bisnetos e tataranetos - as quatro estrelas do brasão.'],
  ['Pesquisa em andamento', 'Cada passo da árvore vai ganhar nota: provado, certo, provável, memória da família ou pista. Documento primeiro, conclusão depois.'],
]
export default function Historia() {
  return (
    <main className="wrap">
      <Reveal><h1>História de Pompílio e Lourdes</h1></Reveal>
      <div className="timeline">
        {marcos.map(([t, d], i) => <Reveal key={t} delay={i * 80}><article><h3>{t}</h3><p>{d}</p></article></Reveal>)}
      </div>
    </main>
  )
}
