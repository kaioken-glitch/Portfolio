import { useEffect, useState } from 'react'
import { FiHome, FiBriefcase, FiUser, FiMail } from 'react-icons/fi'

const TABS = [['home', 'Home', FiHome], ['work', 'Work', FiBriefcase], ['about', 'About', FiUser], ['contact', 'Contact', FiMail]]

export default function BottomNav() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    TABS.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  const go = (id) => {
    navigator.vibrate?.(8)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <nav className="tabBar" aria-label="Primary">
      {TABS.map(([id, label, Icon]) => (
        <button key={id} className={`tab${active === id ? ' on' : ''}`} onClick={() => go(id)}>
          <Icon size={22} /><span>{label}</span>
        </button>
      ))}
    </nav>
  )
}
