import { useState } from 'react'
import { deleteMarker, updateMarker } from '../db/database'
import { t } from '../i18n/translations'

export default function MarkerDetail({ marker, onClose, onDeleted, onUpdated }) {
  const [confirmDelete, setConfirmDelete] = useState(false)

  const handleDelete = async () => {
    await deleteMarker(marker.id)
    onDeleted()
  }

  const handleToggleVisited = async () => {
    await updateMarker({ ...marker, isVisited: !marker.isVisited })
    onUpdated()
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={e => e.stopPropagation()}>
        <div className="modal-handle" />
        <div className="modal-header">
          <h2>{marker.name}</h2>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>

        <span className={`detail-visited ${marker.isVisited ? 'yes' : 'no'}`}>
          {marker.isVisited ? t('visited') : t('not_visited')}
        </span>

        {marker.address && (
          <p className="detail-info">{marker.address}</p>
        )}

        {marker.description && (
          <p className="detail-description">{marker.description}</p>
        )}

        {marker.phone && (
          <p className="detail-info">
            <a href={`tel:${marker.phone}`} style={{ color: 'var(--primary)' }}>{marker.phone}</a>
          </p>
        )}

        {marker.web && (
          <p className="detail-info">
            <a href={marker.web} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)' }}>{marker.web}</a>
          </p>
        )}

        <div style={{ margin: '12px 0' }}>
          <span style={{ fontSize: 18 }}>
            {Array.from({ length: 5 }, (_, i) => i < marker.rating ? '\u2B50' : '\u2606').join('')}
          </span>
        </div>

        {marker.tags && marker.tags.length > 0 && (
          <div className="tags-container" style={{ marginBottom: 16 }}>
            {marker.tags.map((tag, i) => (
              <span key={i} className="tag" style={{ background: tag.color }}>
                {tag.name}
              </span>
            ))}
          </div>
        )}

        <div className="btn-row">
          <button className="btn btn-secondary" onClick={handleToggleVisited}>
            {marker.isVisited ? t('not_visited') : t('visited')}
          </button>
          {!confirmDelete ? (
            <button className="btn btn-danger" onClick={() => setConfirmDelete(true)}>
              {t('delete')}
            </button>
          ) : (
            <button className="btn btn-danger" onClick={handleDelete}>
              {t('yes')}, {t('delete')}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
