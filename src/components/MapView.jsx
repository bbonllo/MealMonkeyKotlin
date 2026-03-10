import { useState, useEffect, useRef } from 'react'
import { MapContainer, TileLayer, Marker, CircleMarker, useMapEvents, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { t } from '../i18n/translations'

const BILBAO = [43.262985, -2.935013]
const TILES = {
  light: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
  dark: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
}
const ICONS = {
  fastfood: '\uD83C\uDF54',
  ramen: '\uD83C\uDF5C',
  pizza: '\uD83C\uDF55',
  coffee: '\u2615',
  dessert: '\uD83C\uDF70',
  drink: '\uD83C\uDF77',
  default: '\uD83C\uDF7D\uFE0F',
}

function createMarkerIcon(tags = [], icon = 'default') {
  const mainColor = tags.length > 0 ? tags[0].color : '#FC6E51'
  const emoji = ICONS[icon] || ICONS.default

  const html = `
    <div style="
      width: 40px; height: 40px;
      background: ${mainColor};
      border: 3px solid white;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 3px 8px rgba(0,0,0,0.35), 0 1px 3px rgba(0,0,0,0.2);
    ">
      <span style="transform: rotate(45deg); font-size: 18px; line-height: 1;">${emoji}</span>
    </div>
  `

  return L.divIcon({
    html,
    className: 'custom-marker',
    iconSize: [40, 40],
    iconAnchor: [20, 40],
    popupAnchor: [0, -40],
  })
}

async function reverseGeocode(lat, lng) {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&accept-language=es`
    )
    const data = await res.json()
    if (data && data.address) {
      const a = data.address
      const parts = []
      if (a.road) parts.push(a.road + (a.house_number ? ' ' + a.house_number : ''))
      if (a.city || a.town || a.village) parts.push(a.city || a.town || a.village)
      if (a.postcode) parts.push(a.postcode)
      return parts.join(', ')
    }
    return ''
  } catch {
    return ''
  }
}

function InitialLocation({ onLocate }) {
  const map = useMap()
  const located = useRef(false)

  useEffect(() => {
    if (located.current) return
    located.current = true

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const latlng = { lat: pos.coords.latitude, lng: pos.coords.longitude }
        map.flyTo([latlng.lat, latlng.lng], 15, { duration: 1.5 })
        onLocate(latlng)
      },
      () => {}, // silently fail on first load
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }, [map, onLocate])

  return null
}

function LocationButton({ onLocate }) {
  const map = useMap()
  const [locating, setLocating] = useState(false)

  const handleClick = () => {
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const latlng = { lat: pos.coords.latitude, lng: pos.coords.longitude }
        map.flyTo([latlng.lat, latlng.lng], 17, { duration: 1 })
        onLocate(latlng)
        setLocating(false)
      },
      () => {
        alert(t('location_permission_msg'))
        setLocating(false)
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  return (
    <button
      className={`map-fab fab-location ${locating ? 'locating' : ''}`}
      onClick={handleClick}
      title={t('my_location')}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="3"/>
        <path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>
      </svg>
    </button>
  )
}

function MapClickHandler({ selectMode, onMapClick }) {
  useMapEvents({
    click(e) {
      if (selectMode) {
        onMapClick(e.latlng)
      }
    }
  })
  return null
}

export default function MapView({ markers, onAddMarker, onMarkerClick, darkMode }) {
  const [selectMode, setSelectMode] = useState(false)
  const [userLocation, setUserLocation] = useState(null)

  const handleMapClick = async (latlng) => {
    setSelectMode(false)
    const address = await reverseGeocode(latlng.lat, latlng.lng)
    onAddMarker({ lat: latlng.lat, lng: latlng.lng, address })
  }

  const handleAddClick = () => {
    setSelectMode(true)
  }

  const tileUrl = darkMode ? TILES.dark : TILES.light

  return (
    <div className="map-container">
      {selectMode && (
        <div className="select-map-banner">{t('tap_map_hint')}</div>
      )}

      <MapContainer
        center={BILBAO}
        zoom={5}
        zoomControl={false}
        attributionControl={false}
        style={{ width: '100%', height: '100%' }}
      >
        <TileLayer
          url={tileUrl}
          maxZoom={20}
          tileSize={256}
          zoomOffset={0}
        />

        <InitialLocation onLocate={setUserLocation} />
        <MapClickHandler selectMode={selectMode} onMapClick={handleMapClick} />
        <LocationButton onLocate={setUserLocation} />

        {userLocation && (
          <>
            <CircleMarker
              center={[userLocation.lat, userLocation.lng]}
              radius={30}
              pathOptions={{
                fillColor: '#4285F4',
                fillOpacity: 0.12,
                color: '#4285F4',
                weight: 0,
                opacity: 0,
              }}
            />
            <CircleMarker
              center={[userLocation.lat, userLocation.lng]}
              radius={8}
              pathOptions={{
                fillColor: '#4285F4',
                fillOpacity: 1,
                color: 'white',
                weight: 3,
                opacity: 1,
              }}
            />
          </>
        )}

        {markers.map((marker) => (
          <Marker
            key={marker.id}
            position={[marker.latitude, marker.longitude]}
            icon={createMarkerIcon(marker.tags, marker.icon)}
            eventHandlers={{
              click: () => onMarkerClick(marker)
            }}
          />
        ))}
      </MapContainer>

      <button className="map-fab fab-add" onClick={handleAddClick}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M12 5v14M5 12h14"/>
        </svg>
        {t('add_marker')}
      </button>

    </div>
  )
}
