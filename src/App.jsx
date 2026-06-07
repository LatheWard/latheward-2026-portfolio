import { useState } from 'react'
import './index.css'


function Port() {

  return (
    <div className='flex justify-items-center'>
      <h1>Greetings!</h1>
    </div>
  )
}

const experience = [
  {
    title: 'Software Developer II',
    company: 'trialport',
    summary: 'A clinical research engagement platform that helps people understand clinical trials and decide whether participation makes sense for them, without pressure.',
    dutyOne: 'I owned the more frontend leaning and UI design side of things',
    dutyTwo: 'I also made decisions with my CTO Charlie on system architecture patient-facing assessment design',
    dutyThree: 'This role has taught me the most about enterprise database table decisions, PostHog analytics, and major feature planning',
  },
]

function Mast() {
  const duties = 'bg-blue-700 rounded-lg m-3'
  return (
    <>
      <div className='flex justify-start'>
        <h1>Experience</h1>
      </div>
      <div className='flex justify-items-start '>
        {experience.map((job, index) => (
          <div key={index} className=''>
            <div className=''>
              <div className=''>
                <h2>{job.title}</h2>
              </div>
              <div className=''>
                <h3>{job.company}</h3>
              </div>
            </div>
            <div className=''>
              <p>{job.summary}</p>
            </div>
            <div className={duties}>
              <p>{job.dutyOne}</p>
            </div>
            <div className={duties}>
              <p>{job.dutyTwo}</p>
            </div>
            <div className={duties}>
              <p>{job.dutyThree}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function Starboard() {
  return (
    <div className=''>
      <Mast className='rounded-lg border-gray-400 border-solid p-3' />
    </div>
  )
}

function App() {

  return (
    <div className='flex flex-row'>
      <Port className='' />
      <Starboard className='' />
    </div>
  )
}

export default App
