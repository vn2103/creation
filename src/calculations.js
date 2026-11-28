const positive = (label, unit, value) => ({ label, unit, value, min: Number.MIN_VALUE })
const nonnegative = (label, unit, value) => ({ label, unit, value, min: 0 })
const signed = (label, unit, value) => ({ label, unit, value })
const integer = (label, unit, value, max) => ({ label, unit, value, min: 1, max, integer: true })
const result = (label, value, unit) => ({ label, value, unit })

export const resistorColors = ['Black', 'Brown', 'Red', 'Orange', 'Yellow', 'Green', 'Blue', 'Violet', 'Gray', 'White']
const multiplierColors = [...resistorColors, 'Gold', 'Silver']
const tolerances = { Brown: 1, Red: 2, Green: .5, Blue: .25, Violet: .1, Gray: .05, Gold: 5, Silver: 10 }
const band = (label, value, options) => ({ label, value, options })

export const tools = [
  {
    id:'ohms-law', title:'Ohm’s Law', explanation:'V = I × R. Choose the unknown, then enter the other two values.',
    fields:{
      unknown:band('Calculate','Current',['Voltage','Current','Resistance']),
      voltage:nonnegative('Voltage','V',5), current:nonnegative('Current','A',.01), resistance:positive('Resistance','Ω',220),
    },
    visible:(key,{unknown}) => key !== unknown.toLowerCase(),
    calculate:({unknown, voltage, current, resistance}) => {
      if (unknown === 'Voltage') return [result('Voltage',current*resistance,'V')]
      if (unknown === 'Current') return [result('Current',voltage/resistance,'A')]
      if (!current) throw new Error('Use a nonzero current to calculate resistance.')
      return [result('Resistance',voltage/current,'Ω')]
    },
  },
  {
    id:'resistor', title:'Resistor Colour Code', explanation:'Read a four-band resistor using two significant digits, a multiplier and a tolerance band.',
    fields:{
      first:band('First digit','Red',resistorColors.slice(1)),
      second:band('Second digit','Violet',resistorColors),
      multiplier:band('Multiplier','Brown',multiplierColors),
      tolerance:band('Tolerance','Gold',Object.keys(tolerances)),
    },
    calculate:({first,second,multiplier,tolerance}) => {
      const exponent = multiplier === 'Gold' ? -1 : multiplier === 'Silver' ? -2 : resistorColors.indexOf(multiplier)
      return [result('Resistance',(10*resistorColors.indexOf(first)+resistorColors.indexOf(second))*10**exponent,'Ω'),result('Tolerance',tolerances[tolerance],'%')]
    },
  },
  {
    id:'voltage-divider', title:'Voltage Divider', explanation:'For an unloaded divider, Vout = Vin × R₂ / (R₁ + R₂).',
    fields:{voltage:signed('Input voltage','V',5), r1:positive('Top resistor','Ω',1000), r2:positive('Bottom resistor','Ω',2000)},
    calculate:({voltage,r1,r2}) => [result('Output voltage',voltage/(1+r1/r2),'V')],
  },
  {
    id:'current-loop', title:'4–20 mA Signal Converter', explanation:'Linearly map a 4–20 mA signal to an engineering range, or convert an engineering value back to current.',
    fields:{
      mode:band('Convert','Current to value',['Current to value','Value to current']),
      low:signed('Range minimum','',0), high:signed('Range maximum','',100),
      current:{label:'Loop current',unit:'mA',value:12,min:4,max:20}, value:signed('Engineering value','',50),
    },
    visible:(key,{mode}) => key !== (mode === 'Current to value' ? 'value' : 'current'),
    calculate:({mode,low,high,current,value}) => {
      if (high <= low) throw new Error('The range maximum must exceed the range minimum.')
      if (mode === 'Current to value') return [result('Engineering value', low + (high-low)*(current-4)/16,'')]
      if (value < low || value > high) throw new Error('Enter a value within the engineering range.')
      return [result('Loop current',4+16*(value-low)/(high-low),'mA')]
    },
  },
  {
    id:'adc', title:'ADC Resolution', explanation:'For an ideal unipolar ADC, one step is Vref / 2ᴺ. The largest digital code is 2ᴺ − 1.',
    fields:{reference:positive('Reference voltage','V',3.3), bits:integer('ADC resolution','bits',12,32), voltage:nonnegative('Input voltage','V',1.65)},
    calculate:({reference,bits,voltage}) => {
      if (voltage > reference) throw new Error('The input must be between 0 V and the reference voltage.')
      const levels = 2**bits
      return [result('Voltage per step',reference/levels*1000,'mV'),result('Digital code',Math.min(levels-1,Math.floor(voltage/reference*levels)),'')]
    },
  },
  {
    id:'pwm', title:'PWM Visualizer', explanation:'Duty cycle sets the fraction of each period spent high. The average assumes an ideal waveform switching between 0 V and the high voltage.',
    fields:{frequency:positive('Frequency','Hz',1000), duty:{label:'Duty cycle',unit:'%',value:40,min:0,max:100}, voltage:positive('High voltage','V',5)},
    calculate:({frequency,duty,voltage}) => [result('Period',1000/frequency,'ms'),result('High time',10*duty/frequency,'ms'),result('Average voltage',voltage*duty/100,'V')],
  },
  {
    id:'rc-filter', title:'RC Filter Cutoff', explanation:'The ideal first-order RC cutoff is 1 / (2πRC). Enter capacitance in microfarads.',
    fields:{resistance:positive('Resistance','Ω',1000), capacitance:positive('Capacitance','µF',.1)},
    calculate:({resistance,capacitance}) => [result('Cutoff frequency',1e6/(2*Math.PI*resistance*capacitance),'Hz'),result('Time constant',resistance*capacitance/1000,'ms')],
  },
  {
    id:'battery', title:'Battery Pack Calculator', explanation:'Estimate nominal voltage, capacity and energy for identical cells and balanced series and parallel groups.',
    fields:{voltage:positive('Nominal cell voltage','V',3.7), capacity:positive('Cell capacity','mAh',2500), series:integer('Cells in series','S',3,10000), parallel:integer('Cells in parallel','P',2,10000)},
    calculate:({voltage,capacity,series,parallel}) => [result('Pack voltage',voltage*series,'V'),result('Pack capacity',capacity*parallel/1000,'Ah'),result('Nominal energy',voltage*series*capacity*parallel/1000,'Wh'),result('Cell count',series*parallel,'cells')],
  },
]

export function evaluate(tool, inputs) {
  const values = {}
  try {
    for (const [key, field] of Object.entries(tool.fields)) {
      if (tool.visible && !tool.visible(key, inputs)) continue
      const input = inputs[key]
      if (field.options) {
        if (!field.options.includes(input)) throw new Error(`Select a valid ${field.label.toLowerCase()}.`)
        values[key] = input
        continue
      }
      const value = Number(input)
      if (input == null || String(input).trim() === '' || !Number.isFinite(value)) throw new Error(`Enter a valid ${field.label.toLowerCase()}.`)
      if ((field.min != null && value < field.min) || (field.max != null && value > field.max) || (field.integer && !Number.isInteger(value))) {
        throw new Error(`Enter a ${field.integer ? 'whole number' : 'value'} within the range for ${field.label.toLowerCase()}.`)
      }
      values[key] = value
    }
    const results = tool.calculate(values)
    if (results.some(output => !Number.isFinite(output.value))) throw new Error('The result is outside the supported numerical range.')
    return {results}
  } catch (error) {
    return {error:error.message}
  }
}
