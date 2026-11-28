import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { RotateCcw } from 'lucide-react'
import { Meta, PageHead, number } from './ui'
import { evaluate, tools } from './calculations'

const initial = tool => Object.fromEntries(Object.entries(tool.fields).map(([key, field]) => [key, String(field.value)]))
const format = value => Number(value.toPrecision(7)).toLocaleString('en', { maximumSignificantDigits: 7, notation: Math.abs(value) > 0 && (Math.abs(value) < .001 || Math.abs(value) >= 1e9) ? 'scientific' : 'standard' })

function Waveform({ duty, voltage, frequency }) {
  const start = 62, width = 143, end = start + width * 3, high = 37, low = 140
  const path = duty === 0 || duty === 100
    ? `M ${start} ${duty === 0 ? low : high} H ${end}`
    : Array.from({length:3}, (_,i) => `${i === 0 ? `M ${start} ${high}` : `V ${high}`} H ${start + width*(i+duty/100)} V ${low} H ${start+width*(i+1)}`).join(' ')
  return <svg className="waveform" viewBox="0 0 515 175" role="img" aria-label={`Three periods of a ${frequency} hertz PWM signal at ${duty}% duty cycle`}>
    <path className="wave-grid" d="M 62 37 H491 M62 140 H491 M62 25 V150 M205 25 V150 M348 25 V150 M491 25 V150" />
    <path className="wave-line" d={path} />
    <text x="54" y="41" textAnchor="end">{format(Number(voltage))} V</text><text x="54" y="144" textAnchor="end">0 V</text><text x="62" y="168">0</text><text x="488" y="168" textAnchor="end">{format(3000/frequency)} ms</text>
  </svg>
}

function Calculator({ tool }) {
  const [values, setValues] = useState(() => initial(tool))
  const {results, error} = evaluate(tool, values)
  function update(event) {
    const { name, value } = event.target
    setValues(previous => ({...previous, [name]:value}))
  }
  return <section className="calculator" aria-labelledby="tool-title">
    <div><h2 id="tool-title">{tool.title}</h2><p>{tool.explanation}</p></div>
    <div className="calc-fields">{Object.entries(tool.fields).filter(([key]) => !tool.visible || tool.visible(key, values)).map(([key, field]) => <label key={key}>
      {field.label}{field.unit && <span> ({field.unit})</span>}
      {field.options ? <select name={key} value={values[key]} onChange={update}>{field.options.map(option => <option key={option}>{option}</option>)}</select> : <input name={key} type="number" step={field.integer ? 1 : 'any'} min={field.min === Number.MIN_VALUE ? 0 : field.min} max={field.max} value={values[key]} onChange={update} />}
    </label>)}</div>
    <div aria-live="polite" className="calc-results">{error ? <p>{error}</p> : results.map(({label,value,unit}) => <div key={label}><span>{label}</span><strong>{format(value)} {unit}</strong></div>)}</div>
    {tool.id === 'pwm' && !error && <Waveform duty={Number(values.duty)} voltage={values.voltage} frequency={Number(values.frequency)} />}
    <p className="form-note">Preliminary calculations for ideal components. Verify component ratings, tolerances and protection requirements before using results in hardware.</p>
    <button className="action" onClick={() => setValues(initial(tool))}><RotateCcw size={16} /> Reset values</button>
  </section>
}

export default function Playground() {
  const [params,setParams] = useSearchParams()
  const tool = tools.find(item => item.id === params.get('tool')) || tools[0]
  return <><Meta title="Playground" /><PageHead label="PLAYGROUND / BENCH TOOLS" title={<>ENGINEERING IS <em>INTERACTIVE.</em></>} /><div className="wrap page-body playground">
    <nav aria-label="Engineering calculators">{tools.map((item,index) => <button type="button" key={item.id} aria-pressed={tool === item} onClick={() => setParams({tool:item.id})}><span className="kicker">{number(index)}</span>{item.title}</button>)}</nav>
    <Calculator key={tool.id} tool={tool} />
  </div></>
}
