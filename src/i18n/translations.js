const translations = {
  es: {
    app_name: 'MealMonkey',
    tab_maps: 'Mapa',
    tab_feed: 'Feed',
    tab_social: 'Social',
    tab_account: 'Cuenta',
    add_marker: 'Añadir lugar',
    name: 'Nombre',
    address: 'Dirección',
    description: 'Descripción',
    phone: 'Teléfono',
    web: 'Web',
    rating: 'Valoración',
    tags: 'Etiquetas',
    save: 'Guardar',
    cancel: 'Cancelar',
    delete: 'Eliminar',
    edit: 'Editar',
    visited: 'Visitado',
    not_visited: 'No visitado',
    no_markers: 'No hay lugares guardados',
    search_placeholder: 'Buscar lugares...',
    location_permission: 'Permiso de ubicación',
    location_permission_msg: 'Se necesita acceso a tu ubicación para mostrarla en el mapa.',
    ok: 'Aceptar',
    settings: 'Ajustes',
    feed_empty: 'Aquí verás tu actividad reciente',
    social_empty: 'Comparte lugares con amigos',
    account_title: 'Mi cuenta',
    dark_mode: 'Modo oscuro',
    language: 'Idioma',
    tap_map_hint: 'Toca el mapa para seleccionar ubicación',
    my_location: 'Mi ubicación',
    marker_details: 'Detalles del lugar',
    confirm_delete: '¿Eliminar este lugar?',
    yes: 'Sí',
    no: 'No',
    add_tag: 'Añadir etiqueta',
    tag_name: 'Nombre de etiqueta',
    tag_color: 'Color',
    select_on_map: 'Seleccionar en mapa',
    install_app: 'Instalar como app',
    install: 'Instalar',
  },
  en: {
    app_name: 'MealMonkey',
    tab_maps: 'Map',
    tab_feed: 'Feed',
    tab_social: 'Social',
    tab_account: 'Account',
    add_marker: 'Add place',
    name: 'Name',
    address: 'Address',
    description: 'Description',
    phone: 'Phone',
    web: 'Web',
    rating: 'Rating',
    tags: 'Tags',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    visited: 'Visited',
    not_visited: 'Not visited',
    no_markers: 'No places saved',
    search_placeholder: 'Search places...',
    location_permission: 'Location permission',
    location_permission_msg: 'Location access is needed to show your position on the map.',
    ok: 'OK',
    settings: 'Settings',
    feed_empty: 'Your recent activity will appear here',
    social_empty: 'Share places with friends',
    account_title: 'My account',
    dark_mode: 'Dark mode',
    language: 'Language',
    tap_map_hint: 'Tap the map to select location',
    my_location: 'My location',
    marker_details: 'Place details',
    confirm_delete: 'Delete this place?',
    yes: 'Yes',
    no: 'No',
    add_tag: 'Add tag',
    tag_name: 'Tag name',
    tag_color: 'Color',
    select_on_map: 'Select on map',
    install_app: 'Install as app',
    install: 'Install',
  }
}

const savedLang = localStorage.getItem('mealmonkey_lang') || navigator.language.startsWith('es') ? 'es' : 'en'
let currentLang = savedLang

export function t(key) {
  return translations[currentLang]?.[key] || translations['en'][key] || key
}

export function setLanguage(lang) {
  currentLang = lang
  localStorage.setItem('mealmonkey_lang', lang)
}

export function getLanguage() {
  return currentLang
}
