import { useState } from 'react'
import { t, setLanguage, getLanguage } from '../i18n/translations'

export default function Account({ darkMode, setDarkMode }) {
  const [lang, setLang] = useState(getLanguage())
  const [, forceUpdate] = useState(0)

  const handleLangChange = (newLang) => {
    setLanguage(newLang)
    setLang(newLang)
    forceUpdate(n => n + 1)
  }

  return (
    <div className="page">
      <h1 className="page-header">{t('account_title')}</h1>

      <div className="setting-row">
        <span className="setting-label">{t('dark_mode')}</span>
        <button
          className={`toggle ${darkMode ? 'on' : ''}`}
          onClick={() => setDarkMode(!darkMode)}
        />
      </div>

      <div className="setting-row">
        <span className="setting-label">{t('language')}</span>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            className={`btn ${lang === 'es' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '6px 14px', fontSize: 13 }}
            onClick={() => handleLangChange('es')}
          >
            ES
          </button>
          <button
            className={`btn ${lang === 'en' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '6px 14px', fontSize: 13 }}
            onClick={() => handleLangChange('en')}
          >
            EN
          </button>
        </div>
      </div>

      <div style={{ marginTop: 40, textAlign: 'center', color: 'var(--text-secondary)', fontSize: 13 }}>
        <p>MealMonkey v1.0.0</p>
        <p style={{ marginTop: 4 }}>OpenStreetMap + Leaflet</p>
      </div>
    </div>
  )
}
