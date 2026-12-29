import { useState } from 'react'
import { familia } from '../data/familia'
import Reveal from '../components/Reveal'

const nomes = (lista) => (lista || []).map((p) => p?.nome).filter(Boolean).join(', ')

export default function Arvore() {
  const [sel, setSel] = useState(null)
  return (
    <main className="wrap">
      <Reveal><h1>Árvore Genealógica</h1>
      <p>Pompílio Alves Filho e Lourdes Tomaz Alves. Selecione um filho para ver a família dele. Dados registrados pela família, sem documento anexado por enquanto - a pesquisa em andamento vai provar cada passo.</p></Reveal>
      <div className="grid">
        {(familia.filhos || []).map((f, i) => (
          <Reveal key={f.id} delay={i * 50}>
            <button className={`card ${f.falecimento || f.falecida ? 'death' : ''}`} onClick={() => setSel(f)}>
              <h3>{f.nome}</h3>
              <p className="card-dates">{f.nascimento ? `☆ ${f.nascimento}` : 'Nascimento a confirmar'}{f.falecimento ? ` · ✝ ${f.falecimento}` : ''}</p>
            </button>
          </Reveal>
        ))}
      </div>
      {sel && (
        <Reveal><section className="card" style={{ marginTop: '2rem' }}>
          <h2>{sel.nome}</h2>
          {sel.conjuge && <p><strong>Cônjuge:</strong> {sel.conjuge}</p>}
          {nomes(sel.filhos) && <p><strong>Filhos:</strong> {nomes(sel.filhos)}</p>}
          {nomes(sel.netos) && <p><strong>Netos:</strong> {nomes(sel.netos)}</p>}
          {nomes(sel.bisnetos) && <p><strong>Bisnetos:</strong> {nomes(sel.bisnetos)}</p>}
          <p><em>Qualidade do dado: {sel.qualidade}. {sel.notaQualidade || ''}</em></p>
        </section></Reveal>
      )}
    </main>
  )
}
