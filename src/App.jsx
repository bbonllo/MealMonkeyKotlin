import { useState, useEffect, useCallback } from 'react'
import MapView from './components/MapView'
import Feed from './components/Feed'
import Social from './components/Social'
import Account from './components/Account'
import AddMarker from './components/AddMarker'
import MarkerDetail from './components/MarkerDetail'
import BottomNav from './components/BottomNav'
import { getMarkers } from './db/database'
import { t } from './i18n/translations'

function App() {
  const [activeTab, setActiveTab] = useState('maps')
  const [markers, setMarkers] = useState([])
  const [showAddMarker, setShowAddMarker] = useState(false)
  const [selectedMarker, setSelectedMarker] = useState(null)
  const [addMarkerCoords, setAddMarkerCoords] = useState(null)
  const [installPrompt, setInstallPrompt] = useState(null)
  const [showInstallBanner, setShowInstallBanner] = useState(false)
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('mealmonkey_dark')
    if (saved !== null) return saved === 'true'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light')
    localStorage.setItem('mealmonkey_dark', darkMode)
  }, [darkMode])

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault()
      setInstallPrompt(e)
      const dismissed = localStorage.getItem('mealmonkey_install_dismissed')
      if (!dismissed) setShowInstallBanner(true)
    }
    window.addEventListener('beforeinstallprompt', handler)
    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])

  const handleInstall = async () => {
    if (!installPrompt) return
    installPrompt.prompt()
    const result = await installPrompt.userChoice
    if (result.outcome === 'accepted') {
      setShowInstallBanner(false)
    }
    setInstallPrompt(null)
  }

  const dismissInstall = () => {
    setShowInstallBanner(false)
    localStorage.setItem('mealmonkey_install_dismissed', 'true')
  }

  const loadMarkers = useCallback(async () => {
    const data = await getMarkers()
    setMarkers(data)
  }, [])

  useEffect(() => {
    loadMarkers()
  }, [loadMarkers])

  const handleAddMarker = (data) => {
    setAddMarkerCoords(data)
    setShowAddMarker(true)
  }

  const handleMarkerSaved = () => {
    setShowAddMarker(false)
    setAddMarkerCoords(null)
    loadMarkers()
  }

  const handleMarkerClick = (marker) => {
    setSelectedMarker(marker)
  }

  const handleMarkerDeleted = () => {
    setSelectedMarker(null)
    loadMarkers()
  }

  const renderTab = () => {
    switch (activeTab) {
      case 'maps':
        return (
          <MapView
            markers={markers}
            onAddMarker={handleAddMarker}
            onMarkerClick={handleMarkerClick}
            darkMode={darkMode}
          />
        )
      case 'feed':
        return <Feed markers={markers} />
      case 'social':
        return <Social />
      case 'account':
        return <Account darkMode={darkMode} setDarkMode={setDarkMode} />
      default:
        return null
    }
  }

  return (
    <div className="app">
      {showInstallBanner && (
        <div className="install-banner">
          <span>{t('app_name')} — {t('install_app')}</span>
          <div className="install-banner-actions">
            <button className="install-btn" onClick={handleInstall}>{t('install')}</button>
            <button className="install-dismiss" onClick={dismissInstall}>&times;</button>
          </div>
        </div>
      )}
      <div className="app-content">
        {renderTab()}
      </div>

      {showAddMarker && (
        <AddMarker
          coords={addMarkerCoords}
          onSave={handleMarkerSaved}
          onCancel={() => { setShowAddMarker(false); setAddMarkerCoords(null) }}
        />
      )}

      {selectedMarker && (
        <MarkerDetail
          marker={selectedMarker}
          onClose={() => setSelectedMarker(null)}
          onDeleted={handleMarkerDeleted}
          onUpdated={loadMarkers}
        />
      )}

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}

export default App
