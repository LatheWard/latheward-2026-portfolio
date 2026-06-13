import { useState } from 'react'
import './index.css'
import headshot from './assets/250px-Gordon_bust_rtb2.jpg';
import { motion } from "motion/react";

function Button({ symbol, onClick }) {
  return (
    <div className='rounded-lg p-3 m-1 bg-gray-500'>
      <button onClick={onClick}>{symbol}</button>
    </div>
  )
}

function Halyyards() {
  return (
    <div className='p-3 m-1'>
      <img src={headshot} className='rounded-lg' alt="headshot" />
    </div>
  )
}

function Mast() {

  const experience = [
    {
      title: 'Software Developer II',
      company: 'trialport',
      summary: 'A clinical research engagement platform that helps people understand clinical trials and decide whether participation makes sense for them, without pressure.',
      dutyOne: 'I have some good ownership of the request structure and UI side of things',
      dutyTwo: 'I also make decisions with my CTO Charlie on system architecture and patient-facing assessment design',
      dutyThree: "I've learned the most about enterprise database table decisions, PostHog analytics, and major feature planning",
    },
    {
      title: 'Software Developer II',
      company: 'A fake company',
      summary: 'A platform that helps people, with pressure.',
      dutyOne: 'I did things',
      dutyTwo: 'I also made things',
      dutyThree: 'I learned the most about things',
    },
  ]

  const [viewedJob, setViewedJob] = useState(0)
  const job = experience[viewedJob]
  const dutiesStyle = 'flex bg-blue-700 rounded-lg mx-1 my-2 px-4 min-w-200 min-h-16 justify-center items-center'
  return (
    <>
      <div className='flex-col p-1 min-lg'>
        <h1>Experience</h1>
        <div className='flex justify-items-center'>
          <div className=''>
            <div className='justify-center'>
              <div className=''>
                <h2>{job.title}</h2>
              </div>
              <div className=''>
                <h3>{job.company}</h3>
              </div>
              <div className='p-2 mx-4 min-h-16'>
                <p>{job.summary}</p>
              </div>
            </div>
            <div className='grid justify-items-start '>
              <h2>What I did there</h2>
              <div className={dutiesStyle}>
                <p>{job.dutyOne}</p>
              </div>
              <div className={dutiesStyle}>
                <p>{job.dutyTwo}</p>
              </div>
              <div className={dutiesStyle}>
                <p>{job.dutyThree}</p>
              </div>
            </div>
          </div>
        </div>
        <div className='flex p-1'>
          <Button symbol="next" onClick={() => setViewedJob(1)} />
          <Button symbol="back" onClick={() => setViewedJob(0)} />
        </div>
      </div>
    </>
  )
}
function Port() {
  return (
    <div className='flex flex-col justify-center mr-5 items-center min-h-screen'>
      <h1>Greetings!</h1>
      <h2>My name is Lathe</h2>
      <Halyyards />
    </div>
  )
}


function Starboard() {
  return (
    <div className='flex justify-center items-center min-h-screen p-15'>
      <Mast className='rounded-lg border-gray-400 border-solid p-2' />
    </div>
  )
}

function App() {

  return (
    <div className='flex flex-row justify-evenly'>
      <Port />
      <Starboard />
    </div >
  )
}

export default App
