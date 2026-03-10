import { useState, useEffect } from 'react'
import { addMarker } from '../db/database'
import { getTags, addTag } from '../db/database'
import { t } from '../i18n/translations'

const COLORS = [
  '#FC6E51', '#FF7F50', '#e74c3c', '#fa626c',
  '#3ec37d', '#27ae60', '#7CFC00', '#00FF00',
  '#3498db', '#2980b9', '#9b59b6', '#8e44ad',
  '#f1c40f', '#FFD700', '#e67e22', '#7d8282',
]

const ICON_OPTIONS = [
  { id: 'fastfood', emoji: '\uD83C\uDF54', label: 'Fast food' },
  { id: 'ramen', emoji: '\uD83C\uDF5C', label: 'Ramen' },
  { id: 'pizza', emoji: '\uD83C\uDF55', label: 'Pizza' },
  { id: 'coffee', emoji: '\u2615', label: 'Coffee' },
  { id: 'dessert', emoji: '\uD83C\uDF70', label: 'Dessert' },
  { id: 'drink', emoji: '\uD83C\uDF77', label: 'Drink' },
  { id: 'default', emoji: '\uD83C\uDF7D\uFE0F', label: 'General' },
]

export default function AddMarker({ coords, onSave, onCancel }) {
  const [name, setName] = useState('')
  const [address, setAddress] = useState(coords.address || '')
  const [description, setDescription] = useState('')
  const [phone, setPhone] = useState('')
  const [web, setWeb] = useState('')
  const [rating, setRating] = useState(3)
  const [icon, setIcon] = useState('default')
  const [availableTags, setAvailableTags] = useState([])
  const [selectedTags, setSelectedTags] = useState([])
  const [newTagName, setNewTagName] = useState('')
  const [newTagColor, setNewTagColor] = useState('#FC6E51')
  const [showNewTag, setShowNewTag] = useState(false)

  useEffect(() => {
    getTags().then(setAvailableTags)
  }, [])

  const toggleTag = (tag) => {
    setSelectedTags(prev =>
      prev.find(t => t.id === tag.id)
        ? prev.filter(t => t.id !== tag.id)
        : [...prev, tag]
    )
  }

  const handleAddTag = async () => {
    if (!newTagName.trim()) return
    const tag = await addTag({ name: newTagName.trim(), color: newTagColor })
    setAvailableTags(prev => [...prev, tag])
    setSelectedTags(prev => [...prev, tag])
    setNewTagName('')
    setShowNewTag(false)
  }

  const handleSave = async () => {
    if (!name.trim()) return

    await addMarker({
      name: name.trim(),
      address: address.trim(),
      description: description.trim(),
      phone: phone.trim(),
      web: web.trim(),
      icon,
      isVisited: false,
      rating,
      latitude: coords.lat,
      longitude: coords.lng,
      tags: selectedTags.map(t => ({ name: t.name, color: t.color })),
    })

    onSave()
  }

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-sheet" onClick={e => e.stopPropagation()}>
        <div className="modal-handle" />
        <div className="modal-header">
          <h2>{t('add_marker')}</h2>
          <button className="modal-close" onClick={onCancel}>&times;</button>
        </div>

        <div className="form-group">
          <label>{t('name')} *</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Restaurante La Abuela"
          />
        </div>

        <div className="form-group">
          <label>{t('address')}</label>
          <input
            type="text"
            value={address}
            onChange={e => setAddress(e.target.value)}
            placeholder="Calle Mayor, 1"
          />
        </div>

        <div className="form-group">
          <label>{t('description')}</label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Comida casera tradicional..."
          />
        </div>

        <div className="form-group">
          <label>{t('phone')}</label>
          <input
            type="tel"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            placeholder="+34 600 000 000"
          />
        </div>

        <div className="form-group">
          <label>{t('web')}</label>
          <input
            type="url"
            value={web}
            onChange={e => setWeb(e.target.value)}
            placeholder="https://..."
          />
        </div>

        <div className="form-group">
          <label>Icono</label>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {ICON_OPTIONS.map(opt => (
              <button
                key={opt.id}
                onClick={() => setIcon(opt.id)}
                style={{
                  fontSize: 24,
                  padding: '6px 10px',
                  border: icon === opt.id ? '2px solid var(--primary)' : '2px solid var(--border)',
                  borderRadius: 8,
                  background: 'var(--bg-secondary)',
                  cursor: 'pointer',
                }}
                title={opt.label}
              >
                {opt.emoji}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>{t('rating')}</label>
          <div className="rating">
            {[1, 2, 3, 4, 5].map(star => (
              <button
                key={star}
                className="rating-star"
                onClick={() => setRating(star)}
              >
                {star <= rating ? '\u2B50' : '\u2606'}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>{t('tags')}</label>
          <div className="tags-container">
            {availableTags.map(tag => (
              <span
                key={tag.id}
                className={`tag ${selectedTags.find(t => t.id === tag.id) ? 'selected' : ''}`}
                style={{ background: tag.color }}
                onClick={() => toggleTag(tag)}
              >
                {tag.name}
              </span>
            ))}
            <span
              className="tag"
              style={{ background: 'var(--text-secondary)', cursor: 'pointer' }}
              onClick={() => setShowNewTag(!showNewTag)}
            >
              + {t('add_tag')}
            </span>
          </div>

          {showNewTag && (
            <div style={{ marginTop: 10, display: 'flex', gap: 8, alignItems: 'flex-end' }}>
              <div style={{ flex: 1 }}>
                <input
                  type="text"
                  value={newTagName}
                  onChange={e => setNewTagName(e.target.value)}
                  placeholder={t('tag_name')}
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    border: '1px solid var(--border)',
                    borderRadius: 8,
                    fontSize: 14,
                    background: 'var(--bg-secondary)',
                    color: 'var(--text)',
                  }}
                />
              </div>
              <div className="color-options" style={{ maxWidth: 150 }}>
                {COLORS.slice(0, 8).map(color => (
                  <button
                    key={color}
                    className={`color-option ${newTagColor === color ? 'selected' : ''}`}
                    style={{ background: color }}
                    onClick={() => setNewTagColor(color)}
                  />
                ))}
              </div>
              <button className="btn btn-primary" style={{ width: 'auto', padding: '8px 14px' }} onClick={handleAddTag}>+</button>
            </div>
          )}
        </div>

        <div className="btn-row">
          <button className="btn btn-secondary" onClick={onCancel}>{t('cancel')}</button>
          <button className="btn btn-primary" onClick={handleSave}>{t('save')}</button>
        </div>
      </div>
    </div>
  )
}
