import React from 'react'
import herobg from '../assets/herobg.svg'
import './Home.css'

const Home = () => {
  return (
    <div className='main flex min-h-[75vh] items-center justify-center'>
        <button className='cursor-pointer rounded-xl bg-[rgb(99,102,241)] px-10 py-4 text-lg font-bold text-white hover:bg-[rgb(79,70,229)]'>Get Started</button>
    </div>
  )
}

export default Home;