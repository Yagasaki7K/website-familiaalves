import { useEffect, useMemo, useRef, useState } from 'react'
import { familia } from '../data/familia'
import Reveal from '../components/Reveal'

const nomes = (lista) => (lista || []).map((p) => p?.nome).filter(Boolean).join(', ')

// Monta o ramo de um dos 16 filhos só com o que está registrado:
// filhos dele, netos ligados pelo nome entre parênteses (o pai ou a mãe
// daquele neto) e bisnetos ligados da mesma forma. Quem não casa com
// nenhum nome do nível anterior não é descartado nem inventado: fica no
// nível do ramo, com a anotação original visível.
function montarRamo(filho) {
  const filhos = (filho.filhos || []).map((f) => ({ ...f, filhos: [] }))
  const porNome = new Map(filhos.filter((f) => f.nome).map((f) => [f.nome, f]))
  const netosSoltos = []
  for (const neto of filho.netos || []) {
    const pai = porNome.get(neto.anotacaoEntreParenteses)
    const no = { ...neto, filhos: [] }
    if (pai) pai.filhos.push(no)
    else netosSoltos.push(no)
  }
  const todosNetos = [...filhos.flatMap((f) => f.filhos), ...netosSoltos]
  const netoPorNome = new Map(todosNetos.filter((n) => n.nome).map((n) => [n.nome, n]))
  const bisnetosSoltos = []
  for (const bisneto of filho.bisnetos || []) {
    const pai = netoPorNome.get(bisneto.anotacaoEntreParenteses)
    const no = { ...bisneto, filhos: [] }
    if (pai) pai.filhos.push(no)
    else bisnetosSoltos.push(no)
  }
  return [...filhos, ...netosSoltos, ...bisnetosSoltos]
}

function contarDescendentes(filho) {
  return (filho.filhos?.length || 0) + (filho.netos?.length || 0) + (filho.bisnetos?.length || 0)
}

function NoDescendente({ no, profundidade, indice }) {
  const destaque = no.nome === 'Anderson' && no.anotacaoEntreParenteses === 'Filomena'
  return (
    <li>
      <div
        className={`tnode small${destaque ? ' destaque' : ''}`}
        style={{ '--d': `${profundidade * 90 + indice * 45}ms` }}
        title={destaque ? 'Anderson Marlon Tomaz Alves, vínculo provado pela certidão de nascimento' : undefined}
      >
        <strong>{no.nome || 'Nome a confirmar'}</strong>
        {no.anotacaoEntreParenteses && <span className="tnode-anotacao">({no.anotacaoEntreParenteses})</span>}
        {destaque && <span className="tnode-badge">Anderson Marlon</span>}
      </div>
      {no.filhos.length > 0 && (
        <ul className="ramo">
          {no.filhos.map((f, i) => (
            <NoDescendente key={`${f.nome || 'sem-nome'}-${i}`} no={f} profundidade={profundidade + 1} indice={i} />
          ))}
        </ul>
      )}
    </li>
  )
}

export default function Arvore() {
  const filhos = familia.filhos || []
  const patriarcas = familia.patriarcas || []
  const [sel, setSel] = useState(null)
  const [abertos, setAbertos] = useState(() => new Set())
  const [escala, setEscala] = useState(1)
  const [dims, setDims] = useState(null)
  const viewportRef = useRef(null)
  const conteudoRef = useRef(null)
  const ajustouRef = useRef(false)
  const arrastoRef = useRef(null)

  const ramos = useMemo(() => new Map(filhos.map((f) => [f.id, montarRamo(f)])), [filhos])

  // Mede o tamanho natural da árvore para o zoom não quebrar a rolagem:
  // o espaço reservado acompanha a escala, o desenho escala por dentro.
  useEffect(() => {
    const el = conteudoRef.current
    if (!el) return
    const medir = () => setDims({ w: el.offsetWidth, h: el.offsetHeight })
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const ajustar = () => {
    const vp = viewportRef.current
    if (!vp || !dims?.w) return
    setEscala(Math.max(0.18, Math.min(1, (vp.clientWidth - 32) / dims.w)))
    vp.scrollTo({ left: 0, top: 0 })
  }

  // Primeira abertura já mostra a árvore inteira enquadrada.
  useEffect(() => {
    if (dims?.w && !ajustouRef.current) {
      ajustouRef.current = true
      ajustar()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dims])

  const alternarRamo = (id) =>
    setAbertos((atual) => {
      const proximo = new Set(atual)
      if (proximo.has(id)) proximo.delete(id)
      else proximo.add(id)
      return proximo
    })

  const expandirTodos = () =>
    setAbertos(new Set(filhos.filter((f) => contarDescendentes(f) > 0).map((f) => f.id)))

  // Arrastar com o mouse para navegar; no toque vale a rolagem nativa.
  const aoPressionar = (e) => {
    if (e.pointerType !== 'mouse' || e.target.closest('button')) return
    const vp = viewportRef.current
    arrastoRef.current = { x: e.clientX, y: e.clientY, left: vp.scrollLeft, top: vp.scrollTop }
    vp.classList.add('arrastando')
  }
  const aoMover = (e) => {
    const a = arrastoRef.current
    if (!a) return
    const vp = viewportRef.current
    vp.scrollLeft = a.left - (e.clientX - a.x)
    vp.scrollTop = a.top - (e.clientY - a.y)
  }
  const aoSoltar = () => {
    arrastoRef.current = null
    viewportRef.current?.classList.remove('arrastando')
  }

  return (
    <main className="wrap arvore-wrap">
      <Reveal>
        <h1>Árvore Genealógica</h1>
        <p>
          Pompílio Alves Filho e Lourdes Tomaz Alves no topo, ligados aos {filhos.length} filhos.
          Abra o ramo de cada filho para ver filhos, netos e bisnetos registrados. Arraste para
          navegar, use o zoom ou role para o lado. Dados registrados pela família, sem documento
          anexado por enquanto - a pesquisa em andamento vai provar cada passo.
        </p>
      </Reveal>

      <div className="tree-controls" role="group" aria-label="Controles da árvore">
        <button type="button" onClick={() => setEscala((s) => Math.max(0.18, +(s - 0.1).toFixed(2)))} aria-label="Diminuir zoom">-</button>
        <span className="tree-zoom">{Math.round(escala * 100)}%</span>
        <button type="button" onClick={() => setEscala((s) => Math.min(1.6, +(s + 0.1).toFixed(2)))} aria-label="Aumentar zoom">+</button>
        <button type="button" onClick={ajustar}>Ajustar à tela</button>
        <button type="button" onClick={expandirTodos}>Expandir todos os ramos</button>
        <button type="button" onClick={() => setAbertos(new Set())}>Recolher</button>
      </div>

      <div
        className="tree-viewport"
        ref={viewportRef}
        onPointerDown={aoPressionar}
        onPointerMove={aoMover}
        onPointerUp={aoSoltar}
        onPointerLeave={aoSoltar}
      >
        <div
          className="tree-spacer"
          style={dims ? { width: dims.w * escala, height: dims.h * escala } : undefined}
        >
          <div className="tree-scale" ref={conteudoRef} style={{ transform: `scale(${escala})` }}>
            <ul className="tree">
              <li>
                <div className="couple">
                  {patriarcas.map((p, i) => (
                    <div key={p.id} className="couple-item">
                      {i > 0 && <span className="couple-link" aria-hidden="true"><span className="couple-heart">♥</span></span>}
                      <div className="tnode patriarca" style={{ '--d': `${i * 120}ms` }}>
                        <span className="tnode-papel">{p.papel}</span>
                        <strong>{p.nome}</strong>
                        <span className="tnode-datas">
                          {p.nascimento ? `☆ ${p.nascimento}` : 'Nascimento a confirmar'}
                          {p.falecimento ? ` · ✝ ${p.falecimento}` : ''}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <ul>
                  {filhos.map((f, i) => {
                    const total = contarDescendentes(f)
                    const aberto = abertos.has(f.id)
                    return (
                      <li key={f.id}>
                        <div
                          className={`tnode${f.falecimento || f.falecida ? ' death' : ''}${sel?.id === f.id ? ' selecionado' : ''}`}
                          style={{ '--d': `${200 + i * 55}ms` }}
                        >
                          <button type="button" className="tnode-main" onClick={() => setSel(f)}>
                            <strong>{f.nome}</strong>
                            <span className="tnode-datas">
                              {f.nascimento ? `☆ ${f.nascimento}` : 'Nascimento a confirmar'}
                              {f.falecimento ? ` · ✝ ${f.falecimento}` : f.falecida ? ' · ✝ data a confirmar' : ''}
                            </span>
                            {f.conjuge && (
                              <span className="tnode-conjuge">♥ {f.conjuge}{f.conjugeFalecido ? ' ✝' : ''}</span>
                            )}
                          </button>
                          {total > 0 && (
                            <button
                              type="button"
                              className="tnode-toggle"
                              aria-expanded={aberto}
                              onClick={() => alternarRamo(f.id)}
                            >
                              {aberto ? 'Recolher ramo' : `Ver descendentes (${total})`}
                              <span aria-hidden="true">{aberto ? ' -' : ' +'}</span>
                            </button>
                          )}
                        </div>
                        {aberto && total > 0 && (
                          <ul className="ramo">
                            {ramos.get(f.id).map((no, j) => (
                              <NoDescendente
                                key={`${no.nome || 'sem-nome'}-${j}`}
                                no={no}
                                profundidade={2}
                                indice={j}
                              />
                            ))}
                          </ul>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <p className="tree-legenda">
        <span>☆ nascimento</span>
        <span>✝ falecimento</span>
        <span>♥ cônjuge</span>
        <span>Nome entre parênteses: anotação exatamente como registrada no site antigo.</span>
      </p>

      {sel && (
        <Reveal>
          <section className="card tree-detail">
            <h2>{sel.nome}</h2>
            {sel.conjuge && <p><strong>Cônjuge:</strong> {sel.conjuge}{sel.conjugeFalecido ? ' (falecido)' : ''}</p>}
            {nomes(sel.filhos) && <p><strong>Filhos:</strong> {nomes(sel.filhos)}</p>}
            {nomes(sel.netos) && <p><strong>Netos:</strong> {nomes(sel.netos)}</p>}
            {nomes(sel.bisnetos) && <p><strong>Bisnetos:</strong> {nomes(sel.bisnetos)}</p>}
            <p><em>Qualidade do dado: {sel.qualidade}. {sel.notaQualidade || ''}</em></p>
          </section>
        </Reveal>
      )}
    </main>
  )
}
