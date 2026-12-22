import PropTypes from 'prop-types'
import { jobs, projects } from '../../data/work'
import { useLocale } from '../../locale'

const storeIcons = {
  'Google Play': 'fa-brands fa-google-play',
  'App Store': 'fa-brands fa-app-store-ios',
}

function Work({ item }) {
  const { lang, t } = useLocale()
  const { name, role, period, description, icon, tech, links } = item
  return (
    <article className={role ? 'job' : 'card'}>
      <div className="title">
        {icon && <i className={'fa-solid fa-' + icon} />}
        {period && <small>{period[lang] ?? period}</small>}
        <h3>{name}</h3>
        {role && <strong>{role}</strong>}
      </div>
      <div>
        <p>{description[lang]}</p>
        {item.privateProjects && (
          <p><strong>{t.privateIntro}</strong> · {item.privateProjects[lang]}</p>
        )}
        <ul className="tags">{tech.map(label => <li key={label}>{label}</li>)}</ul>
        <div className="links">
          {item.private && <small><i className="fa-solid fa-lock" /> {t.restricted}</small>}
          {links?.map(({ name, url, store }) =>
            <a key={url} href={url} target="_blank" rel="noopener noreferrer"
              aria-label={name === store ? item.name + ' · ' + store : [name, store].filter(Boolean).join(' · ')}>
              <i aria-hidden="true" className={storeIcons[store] ?? 'fa-solid fa-arrow-up-right-from-square'} /> {name}
            </a>)}
        </div>
      </div>
    </article>
  )
}

Work.propTypes = { item: PropTypes.object.isRequired }

function PrivateProjects() {
  const { t } = useLocale()
  return (
    <aside>
      <h3><i className="fa-solid fa-lock" /> {t.privateIntro}</h3>
      <div className="pair">
        <div>
          <h4>{t.devices}</h4>
          <p>{t.embedded}</p>
          <ul>{t.systems.map(line => <li key={line}>{line}</li>)}</ul>
        </div>
        <div>
          <h4>{t.retail}</h4>
          <p>{t.internal}</p>
          <h4>{t.web}</h4>
          <p>{t.sites}</p>
        </div>
      </div>
    </aside>
  )
}

export default function Experience() {
  const { t } = useLocale()
  return (
    <>
      <section id="experience">
        <h2>{t.experience}</h2>
        {jobs.map(job => <Work key={job.name} item={job} />)}
      </section>
      <section id="projects">
        <h2>{t.projects}</h2>
        <div className="pair">
          {projects.map(project => <Work key={project.name} item={project} />)}
        </div>
        <PrivateProjects />
      </section>
    </>
  )
}
