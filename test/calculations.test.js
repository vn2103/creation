import assert from 'node:assert/strict'
import { test } from 'node:test'
import { evaluate, tools } from '../src/calculations.js'

function run(id, changes = {}) {
  const tool = tools.find(item => item.id === id)
  const defaults = Object.fromEntries(Object.entries(tool.fields).map(([key, field]) => [key, field.value]))
  return evaluate(tool, { ...defaults, ...changes })
}

test('all eight calculators produce expected results for their initial inputs', () => {
  const expected = [[5/220], [270,5], [10/3], [50], [3.3/4096*1000,2048], [1,.4,2], [1e6/(200*Math.PI),.1], [11.1,5,55.5,6]]
  tools.forEach(({ id }, index) => {
    const { results } = run(id)
    assert.equal(results.length, expected[index].length)
    results.forEach(({ value }, i) => assert.ok(Math.abs(value - expected[index][i]) < 1e-8, id))
  })
})

test('inverse modes, endpoint values and invalid inputs are handled', () => {
  assert.equal(run('ohms-law', { unknown:'Voltage', current:2, resistance:12 }).results[0].value, 24)
  assert.match(run('ohms-law', { unknown:'Resistance', current:0 }).error, /nonzero/)
  assert.equal(run('current-loop', { mode:'Value to current', value:100 }).results[0].value, 20)
  assert.match(run('current-loop', { low:10, high:10 }).error, /exceed/)
  assert.equal(run('adc', { voltage:3.3 }).results[1].value, 4095)
  assert.equal(run('pwm', { duty:0 }).results[1].value, 0)
  assert.equal(run('pwm', { duty:100 }).results[1].value, 1)
  assert.ok(run('rc-filter', { resistance:'' }).error)
  assert.ok(run('battery', { series:1.5 }).error)
})
