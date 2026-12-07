import React from 'react'

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function Navbar() {
  return (
    <div className="nav bg-[#1a1a1a] w-[80%] h-14 flex flex-row items-center justify-between px-10">
      <h2 className="myName text-[#FFD90F] text-2xl font-bold">Cyprian Kiprop</h2>

      <ul className="nav-items flex flex-row items-center justify-center gap-4">
        <li onClick={() => go('work')}>Work</li>
        <li onClick={() => go('about')}>About</li>
        <li onClick={() => go('about')}>Experience</li>
      </ul>

      <button onClick={() => go('contact')} className="contactBtn flex align-center justify-center text-white font-bold pt-1">
        Contact
      </button>
    </div>
  )
}
