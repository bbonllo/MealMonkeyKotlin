import { t } from '../i18n/translations'

export default function Feed({ markers }) {
  if (!markers || markers.length === 0) {
    return (
      <div className="page">
        <h1 className="page-header">{t('tab_feed')}</h1>
        <div className="page-empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 11a9 9 0 0 1 9 9"/>
            <path d="M4 4a16 16 0 0 1 16 16"/>
            <circle cx="5" cy="19" r="1"/>
          </svg>
          <p>{t('feed_empty')}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <h1 className="page-header">{t('tab_feed')}</h1>
      {markers.map(marker => (
        <div key={marker.id} className="feed-card">
          <div className="feed-card-header">
            <span className="feed-card-name">{marker.name}</span>
            <span className="feed-card-rating">
              {Array.from({ length: marker.rating }, () => '\u2B50').join('')}
            </span>
          </div>
          {marker.address && (
            <p className="feed-card-address">{marker.address}</p>
          )}
          {marker.tags && marker.tags.length > 0 && (
            <div className="feed-card-tags">
              {marker.tags.map((tag, i) => (
                <span key={i} className="tag" style={{ background: tag.color, fontSize: 11 }}>
                  {tag.name}
                </span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
