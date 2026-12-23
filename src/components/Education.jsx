import { useLocale } from '../locale'
import { stack } from '../data/profile'

export default function Education() {
  const { t } = useLocale()
  return (
    <>
      <section id="skills">
        <h2>{t.skills}</h2>
        <div className="pair">
          {Object.entries(stack).map(([area, content]) =>
            <div key={area}><h3>{t[area] ?? area}</h3><p>{content}</p></div>)}
        </div>
      </section>
      <section id="education">
        <h2>{t.education}</h2>
        <div className="pair">
          <div>
            <h3>Instituto Tecnológico de Morelia</h3>
            <h4>{t.master}</h4>
            <p>08/2025 · {t.expected}</p>
            <h4>{t.degree}</h4>
            <p>01/2020 – 06/2024</p>
            <p>{t.specialty}</p>
          </div>
          <div>
            <h3>{t.credentials}</h3>
            <a href="https://www.credly.com/users/jorge-alberto-juarez-rocha" target="_blank" rel="noopener noreferrer">
              Google Cloud Computing Foundations · Credly ↗
            </a>
            <p>{t.progress} — Associate Cloud Engineer, Professional Cloud Architect</p>
            <h4 id="languages">{t.spoken}</h4>
            <p>{t.levels}</p>
          </div>
        </div>
        <details>
          <summary>{t.courses}</summary>
          <p>FAS · AWS, Django, Unity, Project Direction, Android, Flutter</p>
          <p>Inroads · Google Cloud / Santander Academy · AWS</p>
          <p>Udemy · AWS, Laravel Ecommerce, Angular Ecommerce, Practical Kubernetes</p>
        </details>
      </section>
    </>
  )
}
