import { useEffect, useState } from 'react'
import '@fontsource-variable/manrope'
import '@fortawesome/fontawesome-free/css/fontawesome.min.css'
import '@fortawesome/fontawesome-free/css/solid.min.css'
import '@fortawesome/fontawesome-free/css/brands.min.css'
import { Locale } from './locale'
import { copy, languages, social } from './data/profile'
import Experience from './components/Experience/Experience'
import Education from './components/Education'
import illustration from './assets/mobile.svg'

const sections = ['experience', 'projects', 'skills', 'education', 'contact']
const email = 'juarezjorge.ar@gmail.com'

export default function App() {
  const [lang, setLang] = useState('es')
  const [open, setOpen] = useState(false)
  const t = copy[lang]
  useEffect(() => { document.documentElement.lang = lang }, [lang])

  return (
    <Locale.Provider value={lang}>
      <header>
        <div className="wrap top">
          <a className="brand" href="#about" aria-label="Jorge Juárez">JJ<span>.</span></a>
          <nav id="navigation" className={open ? 'open' : ''}>
            {sections.map(id => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{t[id]}</a>)}
          </nav>
          <div className="switch">
            {Object.entries(languages).map(([code, name]) =>
              <button key={code} lang={code} aria-label={name} aria-pressed={lang === code}
                onClick={() => setLang(code)}>{code.toUpperCase()}</button>)}
          </div>
          <button className="menu" aria-controls="navigation" aria-expanded={open}
            aria-label={t.menu} onClick={() => setOpen(!open)}>
            <i aria-hidden="true" className={open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'} />
          </button>
        </div>
      </header>
      <main className="wrap">
        <section id="about">
          <div>
            <div className="location"><i className="fa-solid fa-location-dot" /> Michoacán, México</div>
            <h1 aria-label="Jorge Alberto Juárez Rocha">Jorge Juárez<span>.</span></h1>
            <div className="role">{t.job}</div>
            <p>{t.intro}</p>
            <div className="actions">
              <a className="primary" href={import.meta.env.BASE_URL + 'Jorge_Juárez_Resume.pdf'} download>
                <i className="fa-solid fa-download" /> {t.cv}
              </a>
              {social.slice(0, 2).map(([name, icon, url]) =>
                <a key={name} href={url} target="_blank" rel="noopener noreferrer">
                  <i className={'fa-brands fa-' + icon} /> {name}
                </a>)}
            </div>
          </div>
          <img src={illustration} alt="" width="480" height="400" />
        </section>
        <Experience />
        <Education />
      </main>
      <footer id="contact" className="wrap">
        <h2>{t.contact}</h2>
        <a className="email" href={'mailto:' + email}>{email} ↗</a>
        <div className="actions">
          {social.map(([name, icon, url]) =>
            <a key={name} href={url} target="_blank" rel="noopener noreferrer">
              <i className={'fa-brands fa-' + icon} /> {name}
            </a>)}
        </div>
        <p>© Jorge Alberto Juárez Rocha</p>
      </footer>
    </Locale.Provider>
  )
}
