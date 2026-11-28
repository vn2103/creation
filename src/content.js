export const profile = {
  name: 'Vinit Bagde',
  email: 'vinitbagde85@gmail.com',
  github: 'https://github.com/vn2103',
  linkedin: 'https://www.linkedin.com/in/vinit-bagde-2a3545321/',
  introduction: 'I am an Electronics and Communication Engineering undergraduate passionate about developing practical engineering solutions. My interests span embedded systems, industrial electronics, PCB design, IoT, software development and product engineering.',
  approach: 'I enjoy exploring problems from multiple perspectives, from understanding hardware and designing circuits to writing firmware and developing connected applications.',
  personal: [],
  resume: null,
}
export const navigation = [['Home','/home'], ['About','/about'], ['Work','/work'], ['The Lab','/lab'], ['Journal','/journal'], ['Playground','/playground'], ['Services','/services'], ['Contact','/contact']]
export const workCategories = ['Embedded Systems','Industrial IoT','Hardware & PCB','Software','Automation','Research','Product Concepts']
export const labCategories = ['Hardware','Firmware','IoT','Sensors','Simulation','Product Concepts','Research']
export const journalCategories = ['Embedded Systems','Electronics','Industrial IoT','Software','Automotive','Personal Thoughts','Engineering Lessons']

export const projects = [
  {
    slug:'industrial-io-mirroring', title:'Wireless Industrial I/O Mirroring System', category:'Industrial IoT', tags:['Industrial IoT','Embedded Systems'], status:'In Development',
    collaborator:'Hixaa Pvt. Ltd.', description:'A cellular-based industrial IoT gateway for remote industrial signal acquisition and data mirroring.',
    technologies:['STM32','Quectel','MQTT','4–20 mA','0–10 V','Digital inputs'], image:'/images/projects/industrial.webp', illustrative:true,
    objective:'Acquire common industrial signals at the edge and make them available remotely over cellular connectivity.',
    architecture:['Industrial inputs','STM32','Quectel cellular modem','MQTT'], related:['industrial-iot-dashboard','industrial-networking'],
  },
  {
    slug:'energy-efficient-automation', title:'Energy-Efficient IoT Automation System', category:'Intelligent Automation', tags:['Automation','Embedded Systems'],
    description:'An ESP32-based automation system using human-presence and environmental sensing to reduce unnecessary appliance energy consumption.',
    technologies:['ESP32','TRIAC','Zero-crossing detection','mmWave','DHT','Bluetooth','OLED'],
    objective:'Use presence and environmental conditions to inform appliance control.',
    architecture:['Presence and environment sensors','ESP32','Appliance control'],
  },
  {
    slug:'modular-stm32-board', title:'Modular STM32 Development Board', category:'Hardware Development', tags:['Hardware & PCB','Embedded Systems'],
    description:'A modular development platform built around STM32 Nucleo-F446RE, with power regulation, motor drivers, display interfaces and input matrices.',
    technologies:['STM32','KiCad','PCB design','Motor drivers','Embedded systems'], objective:'Bring common peripheral circuits onto a reusable platform for development.',
    architecture:['Power regulation','STM32 Nucleo-F446RE','Motors, displays and input matrices'],
  },
  {
    slug:'industrial-iot-dashboard', title:'Industrial IoT Desktop Dashboard', category:'Software', tags:['Software','Industrial IoT'], status:'In Development',
    description:'A desktop interface for industrial IoT telemetry and monitoring.', technologies:['Qt6','MQTT'], related:['industrial-io-mirroring'],
  },
  {
    slug:'industrial-networking', title:'Industrial Networking with Sensors', category:'Industrial IoT', tags:['Industrial IoT'],
    description:'An exploration of how sensor data moves through industrial networks.', technologies:[], related:['industrial-io-mirroring'],
  },
  {
    slug:'software-raid-manager', title:'Software RAID Manager', category:'Software', tags:['Software'],
    description:'A software project focused on managing RAID configurations.', technologies:[],
  },
  {
    slug:'interactive-smart-keychain', title:'Interactive Smart Keychain', category:'Product Concepts', tags:['Product Concepts'], status:'Concept',
    description:'An exploration of interactions that fit within a pocket-sized electronic device.', technologies:[],
  },
  {
    slug:'batterywise', title:'BatteryWISE', category:'Research', tags:['Research','Product Concepts'], status:'Research Concept',
    description:'A research concept exploring battery systems and the information used to understand their behaviour.', technologies:[],
  },
]

export const experiments = [
  { slug:'stm32-peripherals', title:'STM32 Peripheral Experiments', category:'Firmware', tags:['Hardware','Firmware'], status:'Exploration', description:'A space to investigate how STM32 peripherals communicate with external components.', technologies:['STM32'], related:['modular-stm32-board'] },
  { slug:'smart-keychain', title:'Interactive Smart Keychain', category:'Product Concepts', tags:['Product Concepts','Hardware'], status:'Concept', description:'Explore interaction ideas for a pocket-sized electronic device.', technologies:[], related:['interactive-smart-keychain'] },
  { slug:'industrial-signal-acquisition', title:'Industrial Signal Acquisition', category:'Sensors', tags:['Sensors','Hardware','IoT','Simulation'], status:'Exploration', description:'Investigate how industrial signal formats can be represented and acquired.', technologies:['4–20 mA','0–10 V'], related:['industrial-io-mirroring'] },
  { slug:'batterywise-research', title:'BatteryWISE Research', category:'Research', tags:['Research'], status:'Research Concept', description:'Explore questions about battery system monitoring.', technologies:[], related:['batterywise'] },
]

export const skills = [
  ['Embedded Systems','Project work with STM32, ESP32, 8051, Arduino, Embedded C, C++ and peripheral interfacing. Current exploration includes FreeRTOS.'],
  ['Hardware & PCB Design','KiCad, circuit design, PCB layout, fabrication, sensor interfacing, motor drivers and hardware troubleshooting.'],
  ['Industrial IoT','MQTT, cellular communication and acquisition of 4–20 mA and 0–10 V industrial signals.'],
  ['Software Development','C, C++, Python, React, Qt6 and application development.'],
  ['Cloud & Connected Systems','MQTT-based communication and telemetry, with AWS IoT Core and connected application architecture as areas of learning.'],
  ['Automotive Electronics','Coursework and ongoing learning in connected, autonomous and electric vehicles, EV batteries and BMS fundamentals.'],
]
export const experience = [
  ['SSG Embedded Solutions','Embedded Systems Intern','May 2026 – July 2026',['PCB etching, fabrication and assembly','Embedded C application development','Programming and debugging Nuvoton MS51 microcontrollers using Keil µVision','Contributed to Python-based colour detection applications']],
  ['MechHelp','Web Developer Intern','October 2024 – January 2025',['Led an eight-member team developing the company web platform','Coordinated technical and design requirements','Developed landing pages for Google Ads campaigns']],
  ['College Technical Club','Technical Member','November 2023 – December 2024',['Developed web-based dashboards for real-time monitoring','Integrated hardware sensors with web interfaces','Collaborated with multidisciplinary engineering teams']],
]
export const education = {
  degree:'Bachelor of Technology in Electronics & Communication Engineering',
  college:'Shri Ramdeobaba College of Engineering and Management, Nagpur',
  period:'2023–2027', cgpa:'8.77', previous:['HSC, 2023 — 79.50%','SSC, 2021 — 86.40%'],
}
export const certifications = [
  { title:'CAEV Certification', description:'Fundamental & Advanced Connected, Autonomous and Electric Vehicle Course.', issuer:'JSW MG Motor India through MG Nurture and Skill-Lync', date:'August 2026' },
]
export const current = [projects[0], projects[3], projects[6]]
export const articles = []
export const servicesAvailable = true
export const services = [
  ['Embedded firmware development','Firmware for microcontrollers and peripheral interfaces.','STM32, ESP32, Embedded C','A firmware prototype with interface notes','modular-stm32-board'],
  ['PCB schematic and layout design','Circuit design and board layouts for prototype builds.','KiCad','Schematic and PCB layout files','modular-stm32-board'],
  ['IoT prototyping','An initial device-to-application data path.','MQTT, cellular, ESP32','A connected proof of concept','industrial-io-mirroring'],
  ['Sensor integration','Connect sensors and make measurements accessible to an application.','4–20 mA, 0–10 V, mmWave','Sensor interface and sample readings','energy-efficient-automation'],
  ['Web and desktop dashboards','Interfaces for displaying device telemetry and state.','React, Qt6','Dashboard prototype','industrial-iot-dashboard'],
  ['Engineering proof of concept','Explore a defined technical question with an initial prototype.','Embedded systems, electronics','A prototype and technical notes','interactive-smart-keychain'],
]
