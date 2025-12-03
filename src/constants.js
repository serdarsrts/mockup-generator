import {
  Layout,
  Smartphone,
} from 'lucide-react'

// --- Constants: Export Sizes ---
export const EXPORT_SIZES = {
  phone: [
    { name: '6.9" Display', width: 1320, height: 2868 },
    { name: '6.5" Display', width: 1242, height: 2688 },
    { name: '5.5" Display', width: 1242, height: 2208 },
  ],
  tablet: [
    { name: '13" Display', width: 2064, height: 2752 },
    { name: '12.9" Display', width: 2048, height: 2732 },
  ],
}

// --- Constants: Device Definitions ---
export const DEVICES = {
  iphone15promax: {
    id: 'iphone15promax',
    name: 'iPhone 15 Pro Max',
    width: 1290,
    height: 2796,
    type: 'iphone15',
    category: 'phone',
    screenRatio: 1290 / 2796,
  },
  iphone14pro: {
    id: 'iphone14pro',
    name: 'iPhone 14 Pro',
    width: 1179,
    height: 2556,
    type: 'iphone15',
    category: 'phone',
    screenRatio: 1179 / 2556,
  },
  iphone11promax: {
    id: 'iphone11promax',
    name: 'iPhone 11 Pro Max',
    width: 1242,
    height: 2688,
    type: 'notch',
    category: 'phone',
    screenRatio: 1242 / 2688,
  },
  iphone8plus: {
    id: 'iphone8plus',
    name: 'iPhone 8 Plus',
    width: 1242,
    height: 2208,
    type: 'classic',
    category: 'phone',
    screenRatio: 16 / 9,
  },
  s24ultra: {
    id: 's24ultra',
    name: 'Samsung S24 Ultra',
    width: 1440,
    height: 3120,
    type: 's24',
    category: 'phone',
    screenRatio: 1440 / 3120,
  },
  glass: {
    id: 'glass',
    name: 'Minimal Glass',
    width: 1200,
    height: 2600,
    type: 'glass',
    category: 'phone',
    screenRatio: 1200 / 2600,
  },
  ipadpro: {
    id: 'ipadpro',
    name: 'iPad Pro 13"',
    width: 2064,
    height: 2752,
    type: 'ipad',
    category: 'tablet',
    screenRatio: 2064 / 2752,
  },
}

export const FONTS = [
  { id: 'sans', name: 'Modern', css: 'font-sans' },
  { id: 'serif', name: 'Elegant', css: 'font-serif' },
  { id: 'mono', name: 'Tech', css: 'font-mono' },
]
