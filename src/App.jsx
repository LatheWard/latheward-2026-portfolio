import { useState } from 'react'
import './index.css'
import headshot from './assets/headshot.jpg'
import trialportLogo from './assets/trialport.png'
import circadenceLogo from './assets/white-logo-1-f0949774.webp'
import trpddLogo from './assets/Three-Rivers-Development-District-logo.png'
import { motion } from "motion/react";
import { EnvelopeIcon, MinusIcon, PlusIcon } from '@heroicons/react/16/solid';
import { AtSymbolIcon } from '@heroicons/react/16/solid';
import { CommandLineIcon } from '@heroicons/react/16/solid';

const experience = [
  {
    title: 'Software Developer II',
    company: 'trialport',
    summary: 'A clinical research engagement platform that helps people understand clinical trials and decide whether participation makes sense for them, without pressure.',
    dutyOne: 'Currently take ownership of the request structure and UI side of things',
    dutyTwo: 'Make decisions with C-suite on system architecture and patient-facing assessment design',
    dutyThree: "Adapting strategies on enterprise database table decisions, PostHog analytics, and roadmap scoping",
    logo: trialportLogo
  },
  {
    title: 'Software Developer I',
    company: 'Circadence',
    summary: 'Cyber range organization simulating environments for red and blue team operations',
    dutyOne: 'Exercised JS + React component libraries for multiple products',
    dutyTwo: 'Leveraged Python libraries for DB construction and querying',
    dutyThree: 'Gitlab & git for version control and ticketing',
    logo: circadenceLogo
  },
  {
    title: 'Software Developer',
    company: 'Three Rivers Planning and Development District',
    summary: 'Software specialist in smaller Information Technology division in the Governmental Functions sector',
    dutyOne: 'Employed COBOL and RPG IV (free format) for the Solid Waste and County Accounting programs',
    dutyTwo: 'Consulted 13 partnered counties for on-call services on a daily basis',
    dutyThree: 'Conducted system administration on user sessions and issues within sessions for the AS400',
    logo: trpddLogo
  },
]


function Button({ symbol, onClick }) {
  return (
    <motion.button
      className='rounded-lg p-3 m-1 bg-gray-500'
      onClick={onClick}
    >{symbol}</motion.button>
  )
}

function Ensign() {
  return (
    <div className='p-3 m-1'>
      <img src={headshot} className='rounded-lg' alt="headshot" />
    </div>
  )
}

function Satcom({ symbol, isStatic, onClick }) {
  return (
    <motion.div
      className='flex bg-[#0d1b2a] rounded-lg w-15 p-2 h-min items-center justify-center'
      onClick={onClick}
      whileHover={isStatic ? undefined : { scale: 1.1 }}
      whileTap={isStatic ? undefined : { scale: 0.95 }}
    >
      {symbol}
    </motion.div>
  )
}

function Broadcast() {
  return (
    <div className='grid grid-cols-3 rounded-lg justify-items-center w-auto p-2 mr-5 bg-[#415a77]'>
      <Satcom symbol={<EnvelopeIcon />} />
      <Satcom symbol={<AtSymbolIcon />} />
      <Satcom symbol={<CommandLineIcon />} />
    </div>
  )
}

function Bulkheads({ viewedJob, setViewedJob, max }) {
  return (
    <div className='grid grid-cols-3 rounded-lg justify-items-center w-auto p-2 mr-5 bg-[#415a77]'>
      <Satcom
        symbol={<MinusIcon />}
        onClick={() => setViewedJob(v => v > 0 ? v - 1 : v)}
      />
      <Satcom symbol={<h2 className='w-max'>{viewedJob + 1}</h2>} isStatic />
      <Satcom
        symbol={<PlusIcon />}
        onClick={() => setViewedJob(v => v < max - 1 ? v + 1 : v)}
      />
    </div>
  )
}

function Pennants({ source }) {
  return (
    <div className='flex p-3 m-1 max-w-50 justify-center bg-[#0d1b2a] rounded-lg w-fit'>
      <img src={source} className='rounded-lg' alt="company-logo" />
    </div>
  )
}

function Mast({ viewedJob, setViewedJob }) {
  const job = experience[viewedJob]
  const dutiesStyle = 'flex bg-[#0d1b2a] rounded-lg mx-1 my-2 px-4 min-w-220 min-h-15 justify-center items-center'

  return (
    <div className='flex flex-col w-full h-max'>
      <div>
        <h1>Experience</h1>
        <div className='flex justify-center'>
          <Pennants source={job.logo} />
        </div>
        <h3>{job.company}</h3>
        <h2>{job.title}</h2>
        <div className='p-2 mx-4 min-h-16'>
          <p>{job.summary}</p>
        </div>
      </div>
      <div className='grid justify-center'>
        <div className='flex justify-start'>
          <h2>What I did there</h2>
        </div>
        <div className={dutiesStyle}>
          <p>{job.dutyOne}</p>
        </div>
        <div className={dutiesStyle}>
          <p>{job.dutyTwo}</p>
        </div>
        <div className={dutiesStyle}>
          <p>{job.dutyThree}</p>
        </div>
        <div className='flex p-1'>
        </div>
      </div>
    </div>
  )
}

function Deck() {
  return (
    <div className='flex flex-col bg-[#415a77] p-5 mr-5 justify-center items-center rounded-lg flex-1'>
      <h1>Lathe Ward</h1>
      <h2>Software Developer</h2>
      <Ensign />
    </div>
  )
}

function Port({ viewedJob, setViewedJob }) {
  return (
    <div className='flex flex-col gap-4 h-full'>
      <Deck />
      <Bulkheads viewedJob={viewedJob} setViewedJob={setViewedJob} max={experience.length} />
      <Broadcast />
    </div>
  )
}

function Starboard({ viewedJob, setViewedJob }) {
  return (
    <motion.div className='flex bg-[#415a77] rounded-lg p-8 h-full w-auto'>
      <Mast viewedJob={viewedJob} setViewedJob={setViewedJob} />
    </motion.div>
  )
}

function App() {
  const [viewedJob, setViewedJob] = useState(0)

  return (
    <div className='flex flex-row justify-center min-h-screen pt-15'>
      <Port viewedJob={viewedJob} setViewedJob={setViewedJob} />
      <Starboard viewedJob={viewedJob} setViewedJob={setViewedJob} />
    </div>
  )
}

export default App
