import type { Dictionary } from './ka.ts'

export const en: Dictionary = {
  skipToContent: 'Skip to content',
  backToTop: 'Back to top',
  seo: {
    title: 'Belmart | Belarusian groceries in Tbilisi',
    description: 'Belmart sells Belarusian dairy, cheese, sausage, bread and sweets. 9 stores in Tbilisi, open daily from 10:00. Find your nearest store or order on Wolt.'
  },
  nav: { label: 'Main menu', shelves: 'Shelves', origin: 'Where it’s from', stores: 'Stores', open: 'Open menu', close: 'Close menu' },
  actions: { newTab: 'opens in a new tab', theme: 'Light or dark theme', language: 'ქართულად' },
  hero: {
    title: 'The Belarusian shelf in your neighbourhood',
    lead: 'Milk from Minsk, condensed milk from Rahachow, zefir from Babruysk. Nine stores in Tbilisi, open every day.',
    stores: 'Find a store',
    order: 'Order on Wolt',
    shelf: 'Product shelf'
  },
  shelves: {
    title: 'What’s on the shelf',
    lead: 'Pick a shelf and build your list before you go.',
    departments: 'Departments',
    add: 'Add to list: {name}',
    remove: 'Remove from list: {name}',
    previous: 'Previous shelf: {name}',
    next: 'Next shelf: {name}',
    note: 'Prices are from Wolt, December 2026. They may differ in store.',
    all: 'Full range on Wolt'
  },
  age: {
    show: '18+ only, show this shelf',
    title: 'Are you 18 or older?',
    text: 'This shelf holds alcohol. Only adults aged 18 and over may view and buy it.',
    confirm: 'Yes, I am 18 or older',
    decline: 'No, go back'
  },
  origin: {
    title: 'The town is on the label',
    lead: 'Belarusian goods come straight from the producer. Pick a town to see what it makes.',
    map: 'Map of Belarus with the towns where products are made',
    destination: 'To Tbilisi'
  },
  order: {
    title: 'Or stay at home',
    lead: 'Wolt delivers from the Belmart closest to you.',
    rating: 'store rating on Wolt, out of 10',
    cta: 'Order on Wolt',
    photo: 'The Belmart range: dairy, juices, sausage, cheese and sweets'
  },
  stores: {
    title: 'Nine stores in Tbilisi',
    lead: 'Pick a store from the list or the map.',
    map: 'Stores on a map of Tbilisi',
    river: 'Mtkvari',
    nearest: 'Find the nearest',
    locating: 'Locating…',
    found: '{name} is the nearest, about {distance} km away.',
    denied: 'Location access is off. Turn it on in your browser, or pick a store from the list.',
    open: 'Open until {time}',
    closed: 'Opens at {time}',
    hours: 'Daily {opens}–{closes}',
    call: 'Call',
    directions: 'Directions',
    wolt: 'Wolt'
  },
  viewer: { open: 'View {name}', close: 'Close', previous: 'Previous product', next: 'Next product', add: 'Add to list' },
  list: {
    title: 'Shopping list',
    open: 'Open list, items: {count}',
    close: 'Close list',
    empty: 'Your list is empty. Press + on a product and it will appear here.',
    browse: 'Browse the shelves',
    total: 'About',
    copy: 'Copy list',
    copied: 'Copied',
    copyFailed: 'Couldn’t copy',
    more: 'More: {name}',
    less: 'Fewer: {name}'
  },
  footer: {
    contact: 'Contact',
    demo: 'This is a demo, not Belmart’s official website.',
    madeBy: 'Website made by',
    mapData: 'Map data: © OpenStreetMap contributors, Natural Earth'
  },
  notFound: { title: 'This shelf is empty', lead: 'There is no page at this address.', home: 'Go to the home page' }
}
