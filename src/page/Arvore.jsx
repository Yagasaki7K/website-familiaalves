import { useEffect, useMemo, useRef, useState } from 'react'
import { familia } from '../data/familia'
import Reveal from '../components/Reveal'

const nomes = (lista) => (lista || []).map((p) => p?.nome).filter(Boolean).join(', ')

// Rótulo do outro genitor quando a anotação entre parênteses nomeia a mãe
// ou o pai da criança. Só onde os dados registram isso, sem inventar:
// Marcos e João têm filhos anotados pelas mães, Raquel pelo pai.
const ROTULO_OUTRO_GENITOR = {
  'marcos-alves-ceneme': 'Mãe',
  'joao-alves': 'Mãe',
  'raquel-alves-dos-santos': 'Pai',
}

// Agrupa os filhos de um dos 16 pelo outro genitor, para esposas, ex-esposas
// e semelhantes entrarem na árvore como nós ligados, com os filhos de cada
// uma separados sob ela. Filho sem anotação fica sob o cônjuge registrado;
// sem cônjuge nem anotação, sob "outro genitor não registrado".
function gruposPorOutroGenitor(filho) {
  const grupos = []
  const porChave = new Map()
  const obter = (chave, dados) => {
    if (!porChave.has(chave)) {
      const grupo = { chave, filhos: [], ...dados }
      porChave.set(chave, grupo)
      grupos.push(grupo)
    }
    return porChave.get(chave)
  }
  const rotulo = ROTULO_OUTRO_GENITOR[filho.id] || 'Outro genitor'
  for (const crianca of filho.filhos || []) {
    const anotacao = crianca.anotacaoEntreParenteses
    if (anotacao && anotacao !== 'Desconhecida') {
      const uniao = (filho.unioes || []).find((u) => u.nome.startsWith(anotacao) || u.nome.includes(anotacao))
      const conjugeAnotado = filho.conjuge?.startsWith(anotacao) ? filho.conjuge : null
      obter(`anotacao:${anotacao}`, {
        parceiro: uniao?.nome || conjugeAnotado || anotacao,
        rotuloParceiro: uniao?.rotulo || (conjugeAnotado ? `Cônjuge, ${rotulo.toLowerCase()}` : rotulo),
        ex: Boolean(uniao?.ex),
        casamento: uniao?.casamento || (conjugeAnotado ? filho.casamento : null),
        localCasamento: uniao?.localCasamento || (conjugeAnotado ? filho.localCasamento : null),
        divorcio: uniao?.divorcio || null,
        separacao: uniao?.separacao || null,
        falecido: Boolean(uniao?.falecimento),
        falecimento: uniao?.falecimento || null,
        localFalecimento: uniao?.localFalecimento || null,
        sepultamento: uniao?.sepultamento || null,
        nascimento: uniao?.nascimento || (conjugeAnotado ? filho.conjugeNascimento : null),
        localNascimento: uniao?.localNascimento || (conjugeAnotado ? filho.conjugeLocalNascimento : null),
        falecido: Boolean(filho.conjugeFalecido && conjugeAnotado),
      }).filhos.push(crianca)
    } else if (anotacao === 'Desconhecida') {
      obter('desconhecida', {
        parceiro: `${rotulo} desconhecida`,
        rotuloParceiro: 'Sem registro nos dados',
        desconhecido: true,
      }).filhos.push(crianca)
    } else if (filho.conjuge) {
      obter(`conjuge:${filho.conjuge}`, {
        parceiro: filho.conjuge,
        rotuloParceiro: 'Cônjuge',
        casamento: filho.casamento,
        localCasamento: filho.localCasamento,
        nascimento: filho.conjugeNascimento,
        localNascimento: filho.conjugeLocalNascimento,
        falecido: Boolean(filho.conjugeFalecido),
      }).filhos.push(crianca)
    } else if ((filho.unioes || []).length === 1) {
      const uniao = filho.unioes[0]
      obter(`uniao:${uniao.nome}`, {
        parceiro: uniao.nome,
        rotuloParceiro: uniao.rotulo || rotulo,
        ex: Boolean(uniao.ex),
        casamento: uniao.casamento,
        localCasamento: uniao.localCasamento,
        divorcio: uniao.divorcio,
        separacao: uniao.separacao,
        falecido: Boolean(uniao.falecimento),
        falecimento: uniao.falecimento || null,
        localFalecimento: uniao.localFalecimento || null,
        sepultamento: uniao.sepultamento || null,
        nascimento: uniao.nascimento,
        localNascimento: uniao.localNascimento,
      }).filhos.push(crianca)
    } else {
      obter('sem-registro', {
        parceiro: 'Outro genitor não registrado',
        rotuloParceiro: 'Sem registro nos dados',
        desconhecido: true,
      }).filhos.push(crianca)
    }
  }
  // Cônjuge ou união registrada sem filhos anotados também vira nó ligado.
  if (filho.conjuge && !grupos.some((g) => g.parceiro === filho.conjuge)) {
    obter(`conjuge:${filho.conjuge}`, {
      parceiro: filho.conjuge,
      rotuloParceiro: 'Cônjuge',
      casamento: filho.casamento,
      localCasamento: filho.localCasamento,
      nascimento: filho.conjugeNascimento,
      localNascimento: filho.conjugeLocalNascimento,
      falecido: Boolean(filho.conjugeFalecido),
    })
  }
  for (const uniao of filho.unioes || []) {
    const jaTem = grupos.some((g) => g.parceiro === uniao.nome)
    if (!jaTem) {
      obter(`uniao:${uniao.nome}`, {
        parceiro: uniao.nome,
        rotuloParceiro: uniao.rotulo || rotulo,
        ex: Boolean(uniao.ex),
        casamento: uniao.casamento,
        localCasamento: uniao.localCasamento,
        divorcio: uniao.divorcio,
        separacao: uniao.separacao,
        falecido: Boolean(uniao.falecimento),
        falecimento: uniao.falecimento || null,
        localFalecimento: uniao.localFalecimento || null,
        sepultamento: uniao.sepultamento || null,
        nascimento: uniao.nascimento,
        localNascimento: uniao.localNascimento,
      })
    }
  }
  return grupos
}

// Liga netos e bisnetos pelo nome entre parênteses, que neles indica o pai
// ou a mãe. Quem não casa com nenhum nome do nível anterior não é
// descartado nem inventado: fica no nível do ramo, com a anotação visível.
function montarDescendentes(filho) {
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
  return { porNome, soltos: [...netosSoltos, ...bisnetosSoltos] }
}

function contarDescendentes(filho) {
  return (filho.filhos?.length || 0) + (filho.netos?.length || 0) + (filho.bisnetos?.length || 0)
}

// Estrela (nascimento) e cruz (falecimento), cada um em sua linha.
function Datas({ pessoa }) {
  const partes = [pessoa.nascimento ? `☆ ${pessoa.nascimento}` : 'Nascimento a confirmar']
  if (pessoa.falecimento) partes.push(`✝ ${pessoa.falecimento}`)
  else if (pessoa.falecida) partes.push('✝ data a confirmar')
  return (
    <span className="tnode-datas">
      {partes.map((parte) => (
        <span key={parte} style={{ display: 'block' }}>{parte}</span>
      ))}
    </span>
  )
}

// Nó de descendente: todos iguais, ninguém tem destaque na árvore.
function NoDescendente({ no, profundidade, indice, mostrarAnotacao = false }) {
  return (
    <li>
      <div className="tnode small" style={{ '--d': `${profundidade * 90 + indice * 45}ms` }}>
        <strong>{no.nome || 'Nome a confirmar'}</strong>
        {no.aniversario && <span className="tnode-anotacao">☆ {no.aniversario}</span>}
        {mostrarAnotacao && no.anotacaoEntreParenteses && (
          <span className="tnode-anotacao">({no.anotacaoEntreParenteses})</span>
        )}
      </div>
      {no.filhos.length > 0 && (
        <ul className="ramo">
          {no.filhos.map((f, i) => (
            <NoDescendente
              key={`${f.nome || 'sem-nome'}-${i}`}
              no={f}
              profundidade={profundidade + 1}
              indice={i}
            />
          ))}
        </ul>
      )}
    </li>
  )
}

// Uniões de um dos 16: cada esposa, ex-esposa ou semelhante é um nó ligado
// a ele, e os filhos dela descem separados sob esse nó.
function Unioes({ filho, descendentes, profundidade = 2 }) {
  const grupos = gruposPorOutroGenitor(filho)
  if (grupos.length === 0 && descendentes.soltos.length === 0) return null
  return (
    <ul className="ramo unioes">
      {grupos.map((grupo, gi) => (
        <li key={grupo.chave}>
          <div
            className={`tnode parceiro${grupo.ex ? ' ex' : ''}${grupo.desconhecido ? ' desconhecido' : ''}`}
            style={{ '--d': `${profundidade * 90 + gi * 60}ms` }}
          >
            <span className="tnode-papel">
              {grupo.ex ? 'Ex-esposa' : grupo.desconhecido ? 'Sem registro' : <span className="heart-icon">♥</span>}
            </span>
            <strong>{grupo.parceiro}{grupo.falecido ? ' ✝' : ''}</strong>
            <span className="tnode-anotacao">{grupo.rotuloParceiro}</span>
            {grupo.falecimento && (
              <span className="tnode-anotacao">
                ✝ {grupo.falecimento}{grupo.localFalecimento ? `, ${grupo.localFalecimento}` : ''}
              </span>
            )}
            {grupo.casamento && (
              <span className="tnode-anotacao">
                ♥ {grupo.casamento}{grupo.localCasamento ? `, ${grupo.localCasamento}` : ''}
              </span>
            )}
          </div>
          {grupo.filhos.length > 0 && (
            <ul className="ramo">
              {grupo.filhos.map((crianca, i) => {
                const no = descendentes.porNome.get(crianca.nome) || { ...crianca, filhos: [] }
                return (
                  <NoDescendente
                    key={`${crianca.nome || 'sem-nome'}-${i}`}
                    no={no}
                    profundidade={profundidade + 1}
                    indice={i}
                  />
                )
              })}
            </ul>
          )}
        </li>
      ))}
      {descendentes.soltos.map((no, i) => (
        <NoDescendente
          key={`solto-${no.nome || 'sem-nome'}-${i}`}
          no={no}
          profundidade={profundidade}
          indice={i}
          mostrarAnotacao
        />
      ))}
    </ul>
  )
}

function NoPatriarcas({ patriarcas, aoClicar }) {
  return (
    <div className="couple">
      {patriarcas.map((p, i) => (
        <div key={p.id} className="couple-item">
          {i > 0 && (
            <span className="couple-link" aria-hidden="true">
              <span className="couple-heart">♥</span>
            </span>
          )}
          <button
            type="button"
            className="tnode patriarca tnode-botao"
            style={{ '--d': `${i * 120}ms` }}
            onClick={() => aoClicar?.(p)}
          >
            <span className="tnode-papel">{p.papel}</span>
            <strong>{p.nome}</strong>
            <Datas pessoa={p} />
          </button>
        </div>
      ))}
    </div>
  )
}

function NoFilho({ filho, indice, selecionado, aoClicar, aberto, aoAlternarRamo }) {
  const total = contarDescendentes(filho)
  const grupos = gruposPorOutroGenitor(filho)
  return (
    <div
      className={`tnode${filho.falecimento || filho.falecida ? ' death' : ''}${selecionado ? ' selecionado' : ''}`}
      style={{ '--d': `${200 + indice * 55}ms` }}
    >
      <button type="button" className="tnode-main" onClick={() => aoClicar(filho)}>
        <strong>{filho.nome}</strong>
        <Datas pessoa={filho} />
      </button>
      {aoAlternarRamo && (total > 0 || grupos.length > 0) && (
        <button
          type="button"
          className="tnode-toggle"
          aria-expanded={aberto}
          onClick={() => aoAlternarRamo(filho.id)}
        >
          {aberto ? 'Recolher ramo' : `Ver família (${total})`}
          <span aria-hidden="true">{aberto ? ' -' : ' +'}</span>
        </button>
      )}
    </div>
  )
}

export default function Arvore() {
  const filhos = familia.filhos || []
  const patriarcas = familia.patriarcas || []
  const [modo, setModo] = useState('simples')
  const [focoId, setFocoId] = useState(filhos[0]?.id || null)
  const [sel, setSel] = useState(null)
  const [abertos, setAbertos] = useState(() => new Set())
  const [escala, setEscala] = useState(1)
  const [dims, setDims] = useState(null)
  const viewportRef = useRef(null)
  const conteudoRef = useRef(null)
  const enquadramentoRef = useRef('')
  const arrastoRef = useRef(null)

  const descendentes = useMemo(
    () => new Map(filhos.map((f) => [f.id, montarDescendentes(f)])),
    [filhos],
  )
  const foco = filhos.find((f) => f.id === focoId) || null
  const focoPatriarca = patriarcas.find((p) => p.id === focoId) || null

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
  }, [modo, focoId])

  const ajustar = () => {
    const vp = viewportRef.current
    if (!vp || !dims?.w) return
    setEscala(Math.max(0.18, Math.min(1, (vp.clientWidth - 32) / dims.w)))
    vp.scrollTo({ left: 0, top: 0 })
  }

  // Trocar de modo ou de pessoa no modo simples reenquadra a árvore única.
  useEffect(() => {
    const chave = `${modo}:${focoId}`
    if (dims?.w && enquadramentoRef.current !== chave) {
      enquadramentoRef.current = chave
      ajustar()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dims, modo, focoId])

  const alternarRamo = (id) =>
    setAbertos((atual) => {
      const proximo = new Set(atual)
      if (proximo.has(id)) proximo.delete(id)
      else proximo.add(id)
      return proximo
    })

  const expandirTodos = () =>
    setAbertos(
      new Set(
        filhos
          .filter((f) => contarDescendentes(f) > 0 || gruposPorOutroGenitor(f).length > 0)
          .map((f) => f.id),
      ),
    )

  const verNoSimples = (pessoa) => {
    setFocoId(pessoa.id)
    setSel(pessoa)
    setModo('simples')
  }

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

  const detalhe = sel && filhos.some((f) => f.id === sel.id) ? sel : null

  return (
    <main className="wrap arvore-wrap">
      <Reveal>
        <h1>Árvore Genealógica</h1>
        <p>
          Pompílio Alves Filho e Lourdes Tomaz Alves no topo, ligados aos {filhos.length} filhos.
          Esposas, ex-esposas e semelhantes também estão na árvore, com os filhos separados por
          mãe ou pai. No modo simples, clique num nome e veja a árvore única daquela família. No
          modo avançado, veja a árvore completa. Arraste para navegar e use o zoom.
        </p>
      </Reveal>

      <div className="tree-modos" role="group" aria-label="Modo de visualização">
        <button
          type="button"
          className={modo === 'simples' ? 'ativo' : ''}
          aria-pressed={modo === 'simples'}
          onClick={() => setModo('simples')}
        >
          Simples
        </button>
        <button
          type="button"
          className={modo === 'avancada' ? 'ativo' : ''}
          aria-pressed={modo === 'avancada'}
          onClick={() => setModo('avancada')}
        >
          Avançada
        </button>
      </div>

      {modo === 'simples' && (
        <div className="tree-nomes" role="group" aria-label="Escolher pessoa">
          {[...patriarcas, ...filhos].map((p) => (
            <button
              key={p.id}
              type="button"
              className={focoId === p.id ? 'ativo' : ''}
              aria-pressed={focoId === p.id}
              onClick={() => verNoSimples(p)}
            >
              {p.nome}
            </button>
          ))}
        </div>
      )}

      <div className="tree-controls" role="group" aria-label="Controles da árvore">
        <button type="button" onClick={() => setEscala((s) => Math.max(0.18, +(s - 0.1).toFixed(2)))} aria-label="Diminuir zoom">-</button>
        <span className="tree-zoom">{Math.round(escala * 100)}%</span>
        <button type="button" onClick={() => setEscala((s) => Math.min(1.6, +(s + 0.1).toFixed(2)))} aria-label="Aumentar zoom">+</button>
        <button type="button" onClick={ajustar}>Ajustar à tela</button>
        {modo === 'avancada' && (
          <>
            <button type="button" onClick={expandirTodos}>Expandir todos os ramos</button>
            <button type="button" onClick={() => setAbertos(new Set())}>Recolher</button>
          </>
        )}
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
            {modo === 'avancada' ? (
              <ul className="tree">
                <li>
                  <NoPatriarcas patriarcas={patriarcas} aoClicar={verNoSimples} />
                  <ul>
                    {filhos.map((f, i) => (
                      <li key={f.id}>
                        <NoFilho
                          filho={f}
                          indice={i}
                          selecionado={sel?.id === f.id}
                          aoClicar={setSel}
                          aberto={abertos.has(f.id)}
                          aoAlternarRamo={alternarRamo}
                        />
                        {abertos.has(f.id) && (
                          <Unioes filho={f} descendentes={descendentes.get(f.id)} />
                        )}
                      </li>
                    ))}
                  </ul>
                </li>
              </ul>
            ) : (
              <ul className="tree">
                <li>
                  <NoPatriarcas patriarcas={patriarcas} aoClicar={verNoSimples} />
                  {focoPatriarca ? (
                    <ul>
                      {filhos.map((f, i) => (
                        <li key={f.id}>
                          <NoFilho
                            filho={f}
                            indice={i}
                            selecionado={false}
                            aoClicar={verNoSimples}
                          />
                        </li>
                      ))}
                    </ul>
                  ) : foco ? (
                    <ul>
                      <li>
                        <NoFilho
                          filho={foco}
                          indice={0}
                          selecionado
                          aoClicar={setSel}
                        />
                        <Unioes filho={foco} descendentes={descendentes.get(foco.id)} />
                      </li>
                    </ul>
                  ) : null}
                </li>
              </ul>
            )}
          </div>
        </div>
      </div>

      <p className="tree-legenda">
        <span>☆ nascimento</span>
        <span>✝ falecimento</span>
        <span><span className="heart-icon">♥</span> cônjuge, esposa ou semelhante ligada à família</span>
        <span>Filhos separados por mãe ou pai, conforme o registro.</span>
      </p>

      {modo === 'simples' && foco && (
        <p className="tree-irmaos">
          <strong>Irmãos de {foco.nome}:</strong>{' '}
          {filhos
            .filter((f) => f.id !== foco.id)
            .map((f, i, lista) => (
              <span key={f.id}>
                <button type="button" className="tree-link-nome" onClick={() => verNoSimples(f)}>
                  {f.nome}
                </button>
                {i < lista.length - 1 ? ', ' : '.'}
              </span>
            ))}
        </p>
      )}

      {detalhe && (
        <Reveal>
          <section className="card tree-detail">
            <h2>{detalhe.nome}</h2>
            {detalhe.localNascimento && (
              <p><strong>Nascimento:</strong> {detalhe.nascimento ? `${detalhe.nascimento}, ` : ''}{detalhe.localNascimento}</p>
            )}
            {gruposPorOutroGenitor(detalhe).map((grupo) => (
              <p key={grupo.chave}>
                <strong>{grupo.parceiro}</strong>
                {grupo.ex ? ' (ex)' : ''}
                {grupo.falecido ? ' (falecido)' : ''} - {grupo.rotuloParceiro}
                {grupo.nascimento && (
                  <>
                    <br />
                    Nascimento: {grupo.nascimento}{grupo.localNascimento ? `, ${grupo.localNascimento}` : ''}
                  </>
                )}
                {grupo.falecimento && (
                  <>
                    <br />
                    Falecimento: {grupo.falecimento}{grupo.localFalecimento ? `, ${grupo.localFalecimento}` : ''}
                    {grupo.sepultamento ? <><br />Sepultamento: {grupo.sepultamento}</> : ''}
                  </>
                )}
                {grupo.casamento && (
                  <>
                    <br />
                    Casamento: {grupo.casamento}{grupo.localCasamento ? `, ${grupo.localCasamento}` : ''}
                    {detalhe.celebracaoCasamento && grupo.parceiro === detalhe.conjuge
                      ? ` (celebração em ${detalhe.celebracaoCasamento})`
                      : ''}
                  </>
                )}
                {grupo.separacao && (
                  <>
                    <br />
                    Separação: {grupo.separacao}
                  </>
                )}
                {grupo.divorcio && (
                  <>
                    <br />
                    Divórcio: {grupo.divorcio}
                  </>
                )}
                {grupo.filhos.length > 0 && (
                  <>
                    <br />
                    Filhos: {nomes(grupo.filhos)}
                  </>
                )}
              </p>
            ))}
            {detalhe.descendenteConjuge && (
              <p>
                <strong>{detalhe.descendenteConjuge.descendente}</strong> e{' '}
                <strong>{detalhe.descendenteConjuge.conjuge}</strong> - casamento em{' '}
                {detalhe.descendenteConjuge.casamento}. {detalhe.descendenteConjuge.rotulo}.
              </p>
            )}
            {nomes(detalhe.netos) && <p><strong>Netos:</strong> {nomes(detalhe.netos)}</p>}
            {nomes(detalhe.bisnetos) && <p><strong>Bisnetos:</strong> {nomes(detalhe.bisnetos)}</p>}
            {modo === 'avancada' && (
              <button type="button" className="tnode-toggle" onClick={() => verNoSimples(detalhe)}>
                Ver família de {detalhe.nome} no modo simples
              </button>
            )}
          </section>
        </Reveal>
      )}
    </main>
  )
}
