import { useState } from 'react'
import './index.css'
import headshot from './assets/250px-Gordon_bust_rtb2.jpg';
import trialportLogo from './assets/trialport.png'
import circadenceLogo from './assets/white-logo-1-f0949774.webp'
import trpddLogo from './assets/Three-Rivers-Development-District-logo.png'
import { motion } from "motion/react";

function Button({ symbol, onClick }) {
  return (
    <div className='rounded-lg p-3 m-1 bg-gray-500'>
      <button onClick={onClick}>{symbol}</button>
    </div>
  )
}

function Ensign() {
  return (
    <div className='p-3 m-1'>
      <img src={headshot} className='rounded-lg' alt="headshot" />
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

function Mast() {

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

  const [viewedJob, setViewedJob] = useState(0)
  const job = experience[viewedJob]
  const dutiesStyle = 'flex bg-[#0d1b2a] rounded-lg mx-1 my-2 px-4 min-w-200 min-h-13 justify-center items-center'
  return (
    <>
      <div className='justify-center flex-col min-lg'>
        <h1>Experience</h1>
        <div className='flex flex-col justify-center w-full max-w-200'>
          <div className=''>
            <div className='flex justify-center'>
              <Pennants source={job.logo} />
            </div>
            <div className=''>
              <h3>{job.company}</h3>
            </div>
            <div className=''>
              <h2>{job.title}</h2>
            </div>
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
              <Button symbol="next" onClick={() => setViewedJob(v => v < experience.length - 1 ? v + 1 : v)} />
              <Button symbol="back" onClick={() => setViewedJob(v => v > 0 ? v - 1 : v)} />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
function Port() {
  return (
    <div className='flex flex-col bg-[#415a77] p-5 mr-5 justify-center items-center rounded-lg h-1/3'>
      <h1>Lathe Ward</h1>
      <h2>Software Developer</h2>
      <Ensign />
    </div>
  )
}


function Starboard() {
  return (
    <div className='flex bg-[#415a77] rounded-lg p-8 h-1/3'>
      <Mast className='rounded-lg border-gray-400 border-solid p-3' />
    </div>
  )
}

function App() {

  return (
    <div className='flex flex-row justify-center'>
      <Port />
      <Starboard />
    </div >
  )
}

export default App
