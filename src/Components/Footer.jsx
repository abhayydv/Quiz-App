import React from 'react'
import './Footer.css'
import logo from '../assets/logo.svg'
import Swiperx from './Swiper.jsx'
import '../index.css'

const Footer = () => {
  return (
    <footer className='bg-[linear-gradient(to_left,rgb(24,24,36),rgb(55,48,163))] text-[rgb(190,190,215)]'>
        <div className='mx-auto flex max-w-6xl flex-col gap-10 px-8 py-12 md:flex-row md:justify-between'>
            <div className='max-w-xs'>
                <img src={logo} alt="QuizApp" className='h-11 w-auto'/>
                <h3>QuizHub</h3>
                <p className='mt-4'>Test your knowledge every day.</p>
            </div>
            <div>
                <h3 className="mb-4 text-lg font-bold text-white">Quick Links</h3>
                <ul className="flex flex-col gap-2">
                    <li>
                    <a href="#" className="hover:text-[rgb(129,140,248)]">Home</a>
                    </li>
                    <li>
                    <a href="#" className="hover:text-[rgb(129,140,248)]">Quiz</a>
                    </li>
                    <li>
                    <a href="#" className="hover:text-[rgb(129,140,248)]">About</a>
                    </li>
                </ul>
            </div>
            <div>
                <h3 className="mb-4 text-lg font-bold text-white">Follow Us</h3>
                <ul className="flex flex-col gap-2">
                    <li>
                    <a href="#" className="hover:text-[rgb(129,140,248)]">GitHub</a>
                    </li>
                    <li>
                    <a href="#" className="hover:text-[rgb(129,140,248)]">LinkedIn</a>
                    </li>
                    <li>
                    <a href="#" className="hover:text-[rgb(129,140,248)]">Instagram</a>
                    </li>
                </ul>
            </div>
            <div>
                <Swiperx/>
            </div>
        </div>

        <div className='border-t border-[rgb(70,70,120)] py-5 text-center text-sm'>© 2026 QuizHub. All rights reserved.</div>
    </footer>
  )
}

export default Footer;