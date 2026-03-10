import localforage from 'localforage'

const markersStore = localforage.createInstance({
  name: 'mealmonkey',
  storeName: 'markers'
})

const tagsStore = localforage.createInstance({
  name: 'mealmonkey',
  storeName: 'tags'
})

const SEED_MARKERS = [
  {
    id: '1',
    name: 'Fuente de Cibeles',
    address: 'Plaza de Cibeles, Madrid',
    description: 'Famosa fuente en el centro de Madrid',
    phone: '',
    web: '',
    icon: 'fastfood',
    isVisited: false,
    rating: 4,
    latitude: 40.419882,
    longitude: -3.693245,
    tags: [
      { name: 'Español', color: '#FF7F50' },
      { name: 'Centro', color: '#7d8282' },
      { name: 'Turismo', color: '#3ec37d' }
    ]
  },
  {
    id: '2',
    name: 'Sagrada Familia',
    address: 'C/ de Mallorca, 401, Barcelona',
    description: 'Basílica diseñada por Gaudí',
    phone: '',
    web: '',
    icon: 'ramen',
    isVisited: false,
    rating: 5,
    latitude: 41.403629,
    longitude: 2.174356,
    tags: [
      { name: 'Catalán', color: '#00FF00' },
      { name: 'Turismo', color: '#7d8282' },
      { name: 'Gaudí', color: '#FF7F50' },
      { name: 'Arte', color: '#7CFC00' }
    ]
  },
  {
    id: '3',
    name: 'Guggenheim',
    address: 'Abandoibarra Etorb., 2, Bilbao',
    description: 'Museo de arte contemporáneo',
    phone: '',
    web: '',
    icon: 'ramen',
    isVisited: true,
    rating: 5,
    latitude: 43.268680,
    longitude: -2.934340,
    tags: [
      { name: 'Vasco', color: '#fa626c' },
      { name: 'Arte', color: '#7d8282' },
      { name: 'Museo', color: '#3ec37d' }
    ]
  }
]

export async function getMarkers() {
  const keys = await markersStore.keys()
  if (keys.length === 0) {
    for (const marker of SEED_MARKERS) {
      await markersStore.setItem(marker.id, marker)
    }
  }
  const markers = []
  await markersStore.iterate((value) => {
    markers.push(value)
  })
  return markers
}

export async function getMarker(id) {
  return markersStore.getItem(id)
}

export async function addMarker(marker) {
  const id = Date.now().toString()
  const newMarker = { ...marker, id }
  await markersStore.setItem(id, newMarker)
  return newMarker
}

export async function updateMarker(marker) {
  await markersStore.setItem(marker.id, marker)
  return marker
}

export async function deleteMarker(id) {
  await markersStore.removeItem(id)
}

export async function getTags() {
  const keys = await tagsStore.keys()
  if (keys.length === 0) {
    const defaultTags = [
      { id: '1', name: 'Español', color: '#FF7F50' },
      { id: '2', name: 'Italiano', color: '#3ec37d' },
      { id: '3', name: 'Japonés', color: '#fa626c' },
      { id: '4', name: 'Mexicano', color: '#7CFC00' },
      { id: '5', name: 'Turismo', color: '#7d8282' },
      { id: '6', name: 'Fast Food', color: '#FFD700' },
    ]
    for (const tag of defaultTags) {
      await tagsStore.setItem(tag.id, tag)
    }
  }
  const tags = []
  await tagsStore.iterate((value) => {
    tags.push(value)
  })
  return tags
}

export async function addTag(tag) {
  const id = Date.now().toString()
  const newTag = { ...tag, id }
  await tagsStore.setItem(id, newTag)
  return newTag
}

export async function deleteTag(id) {
  await tagsStore.removeItem(id)
}
