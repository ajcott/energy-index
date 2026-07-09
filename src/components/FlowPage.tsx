import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { gates, getGateById, type Gate } from '../data/gates'

export function FlowPage() {
  const { gateId } = useParams()
  const navigate = useNavigate()
  const selectedGate = getGateById(gateId) ?? gates[0]
  const selectedIndex = gates.findIndex((gate) => gate.id === selectedGate.id)
  const [activeBucketIndex, setActiveBucketIndex] = useState(0)
  const sourceFlowRef = useRef<HTMLElement>(null)
  const sourceListRef = useRef<HTMLDivElement>(null)

  const activeBucket =
    selectedGate.buckets[activeBucketIndex] ?? selectedGate.buckets[0]

  const previousGate = gates[(selectedIndex - 1 + gates.length) % gates.length]
  const nextGate = gates[(selectedIndex + 1) % gates.length]

  const gateRows = useMemo(
    () =>
      gates.map((gate, index) => ({
        gate,
        side: index % 2 === 0 ? 'left' : 'right',
      })),
    [],
  )

  useEffect(() => {
    setActiveBucketIndex(0)
  }, [selectedGate.id])

  const selectGate = (gate: Gate, shouldScroll = true) => {
    navigate(`/gate/${gate.id}`)
    if (shouldScroll) {
      window.setTimeout(() => {
        sourceFlowRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      }, 80)
    }
  }

  const selectBucket = (index: number) => {
    setActiveBucketIndex(index)
    window.setTimeout(() => {
      sourceListRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      })
    }, 40)
  }

  return (
    <div className="flow-site">
      <header className="flow-nav">
        <button
          type="button"
          className="flow-wordmark"
          onClick={() => {
            navigate('/')
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          Energy Abundance
        </button>
        <span className="flow-nav-meta">Source architecture</span>
      </header>

      <main>
        <section className="flow-hero" aria-labelledby="hero-title">
          <div className="flow-top-node glass-disc">
            <span className="eyebrow">Top</span>
            <h1 id="hero-title">Energy Abundance</h1>
            <p>Source flow</p>
          </div>
          <div className="flow-spine" aria-hidden="true" />
          <div className="flow-intro">
            <span className="eyebrow">Eight gates</span>
          </div>
        </section>

        <section className="gate-flow" aria-label="Energy Abundance gates">
          <div className="gate-flow-line" aria-hidden="true" />
          {gateRows.map(({ gate, side }) => (
            <div key={gate.id} className={`gate-row gate-row--${side}`}>
              <div className="gate-branch" aria-hidden="true" />
              <button
                type="button"
                className={`glass-disc gate-disc ${
                  selectedGate.id === gate.id ? 'is-active' : ''
                }`}
                onClick={() => selectGate(gate)}
              >
                <span className="gate-label">{gate.shortLabel}</span>
                <span className="gate-code">{gate.code}</span>
              </button>
            </div>
          ))}
          <button
            type="button"
            className="down-cue"
            onClick={() =>
              sourceFlowRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
              })
            }
          >
            <ArrowDown size={18} aria-hidden="true" />
            Source buckets
          </button>
        </section>

        <section
          ref={sourceFlowRef}
          id="source-flow"
          className="source-flow"
          aria-labelledby="selected-gate-title"
        >
          <div className="selected-gate glass-panel">
            <div>
              <span className="eyebrow">
                {selectedGate.code} / {selectedGate.gateType}
              </span>
              <h2 id="selected-gate-title">{selectedGate.fullName}</h2>
              <p>{selectedGate.whatItProves}</p>
            </div>
            <div className="selected-threshold">
              <span>Gate as written</span>
              <p>{selectedGate.gateAsWritten}</p>
            </div>
          </div>

          <div className="flow-controls" aria-label="Gate controls">
            <button type="button" onClick={() => selectGate(previousGate)}>
              <ArrowLeft size={16} aria-hidden="true" />
              Previous
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <ArrowUp size={16} aria-hidden="true" />
              Back to gates
            </button>
            <button type="button" onClick={() => selectGate(nextGate)}>
              Next
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="bucket-source-grid">
            <div className="bucket-flow" aria-label="Source buckets">
              <span className="eyebrow">Buckets</span>
              <div className="bucket-line" aria-hidden="true" />
              {selectedGate.buckets.map((bucket, index) => (
                <button
                  key={bucket.title}
                  type="button"
                  className={`bucket-node ${
                    index === activeBucketIndex ? 'is-active' : ''
                  }`}
                  onClick={() => selectBucket(index)}
                >
                  <span>{bucket.title}</span>
                  <small>{bucket.rows.length} sources</small>
                </button>
              ))}
            </div>

            <div ref={sourceListRef} className="source-panel glass-panel">
              <span className="eyebrow">Sources</span>
              <h3>{activeBucket.title}</h3>
              <p className="bucket-role">{activeBucket.role}</p>
              <div className="source-list">
                {activeBucket.rows.map((row) => (
                  <article key={`${activeBucket.title}-${row.source}`}>
                    <div>
                      <h4>{row.source}</h4>
                      <p>{row.exactDataset}</p>
                    </div>
                    <dl>
                      <div>
                        <dt>Access</dt>
                        <dd>{row.access}</dd>
                      </div>
                      <div>
                        <dt>Cadence</dt>
                        <dd>{row.cadence}</dd>
                      </div>
                      <div>
                        <dt>Layer</dt>
                        <dd>{row.layerUse}</dd>
                      </div>
                    </dl>
                    {row.notes ? <p className="source-note">{row.notes}</p> : null}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
