import React from 'react'
import { Image as ImageIcon } from 'lucide-react'

const DeviceFrameSVG = ({ device, imageSrc, showReflection, imageFit }) => {
  // The image layer sits BEHIND the SVG frame.
  const ScreenImage = () => (
    <div className='w-full h-full bg-black relative overflow-hidden'>
      {imageSrc ? (
        <img
          src={imageSrc}
          alt='Screen'
          className={`w-full h-full ${
            imageFit === 'contain' ? 'object-contain' : 'object-cover'
          }`}
        />
      ) : (
        <div className='w-full h-full bg-gray-900 flex items-center justify-center text-gray-600'>
          <div className='text-center'>
            <ImageIcon className='w-12 h-12 mx-auto mb-2 opacity-50' />
            <span className='text-xs font-medium'>Upload Image</span>
          </div>
        </div>
      )}
      {/* Universal Glass Reflection Overlay */}
      {showReflection && (
        <div className='absolute inset-0 bg-gradient-to-tr from-white/20 via-transparent to-transparent opacity-60 pointer-events-none mix-blend-overlay z-20'></div>
      )}
    </div>
  )

  // --- iPhone 15 Pro Style (Titanium + Dynamic Island) ---
  if (device.type === 'iphone15') {
    return (
      <div
        className='relative w-full h-auto drop-shadow-2xl'
        style={{ aspectRatio: device.width / device.height }}
      >
        <svg
          viewBox='0 0 430 932'
          className='w-full h-full pointer-events-none z-50 absolute inset-0 overflow-visible'
        >
          <defs>
            <linearGradient
              id='frameGradient'
              x1='0%'
              y1='0%'
              x2='100%'
              y2='0%'
            >
              <stop offset='0%' stopColor='#585858' />
              <stop offset='5%' stopColor='#8a8a8a' />
              <stop offset='10%' stopColor='#3d3d3d' />
              <stop offset='50%' stopColor='#6e6e6e' />
              <stop offset='90%' stopColor='#3d3d3d' />
              <stop offset='95%' stopColor='#8a8a8a' />
              <stop offset='100%' stopColor='#585858' />
            </linearGradient>
            <linearGradient id='bezelGradient' x1='0%' y1='0%' x2='100%' y2='0%'>
              <stop offset='0%' stopColor='#1a1a1a' />
              <stop offset='100%' stopColor='#0d0d0d' />
            </linearGradient>
            <mask id='screen-mask-15'>
              <rect x='0' y='0' width='430' height='932' fill='white' />
              <rect
                x='18'
                y='18'
                width='394'
                height='896'
                rx='45'
                fill='black'
              />
            </mask>
          </defs>

          {/* Frame Body */}
          <g mask='url(#screen-mask-15)'>
            <path
              d='M55 0H375C405.376 0 430 24.6243 430 55V877C430 907.376 405.376 932 375 932H55C24.6243 932 0 907.376 0 877V55C0 24.6243 24.6243 0 55 0Z'
              fill='url(#frameGradient)'
            />
            {/* Inner Bezel */}
            <path
              d='M58 3H372C402.376 3 427 27.6243 427 58V874C427 904.376 402.376 929 372 929H58C27.6243 929 3 904.376 3 874V58C3 27.6243 27.6243 3 58 3Z'
              fill='url(#bezelGradient)'
            />
          </g>

          {/* Antenna Bands */}
          <rect x='0' y='80' width='3' height='2' fill='#333' opacity='0.6' />
          <rect x='427' y='80' width='3' height='2' fill='#333' opacity='0.6' />
          <rect x='0' y='850' width='3' height='2' fill='#333' opacity='0.6' />
          <rect x='427' y='850' width='3' height='2' fill='#333' opacity='0.6' />

          {/* Buttons */}
          <g filter='drop-shadow(1px 1px 2px rgba(0,0,0,0.3))'>
             <path d="M-2 180 h2 a1 1 0 0 1 1 1 v24 a1 1 0 0 1 -1 1 h-2 z" fill="#4a4a4a" />
             <path d="M-2 235 h2 a1 1 0 0 1 1 1 v48 a1 1 0 0 1 -1 1 h-2 z" fill="#4a4a4a" />
             <path d="M-2 300 h2 a1 1 0 0 1 1 1 v48 a1 1 0 0 1 -1 1 h-2 z" fill="#4a4a4a" />
             <path d="M430 240 h2 a1 1 0 0 1 1 1 v78 a1 1 0 0 1 -1 1 h-2 z" fill="#4a4a4a" />
          </g>

          {/* Dynamic Island */}
          <rect
            x='156'
            y='22'
            width='118'
            height='35'
            rx='17.5'
            fill='black'
          />
        </svg>

        <div className='absolute top-[1.9%] left-[4.2%] right-[4.2%] bottom-[1.9%] rounded-[45px] overflow-hidden z-10 bg-black'>
          <ScreenImage />
        </div>
      </div>
    )
  }

  // --- Samsung S24 Ultra Style (Sharp Corners) ---
  if (device.type === 's24') {
    return (
      <div
        className='relative w-full h-auto drop-shadow-2xl'
        style={{ aspectRatio: device.width / device.height }}
      >
        <svg
          viewBox='0 0 1440 3120'
          className='w-full h-full pointer-events-none z-50 absolute inset-0 overflow-visible'
        >
          <defs>
            <linearGradient id='s24Frame' x1='0%' y1='0%' x2='100%' y2='0%'>
              <stop offset='0%' stopColor='#444' />
              <stop offset='5%' stopColor='#777' />
              <stop offset='10%' stopColor='#333' />
              <stop offset='90%' stopColor='#333' />
              <stop offset='95%' stopColor='#777' />
              <stop offset='100%' stopColor='#444' />
            </linearGradient>
            <mask id='screen-mask-s24'>
              <rect x='0' y='0' width='1440' height='3120' fill='white' />
              <rect
                x='40'
                y='40'
                width='1360'
                height='3040'
                rx='20'
                fill='black'
              />
            </mask>
          </defs>

          <g mask='url(#screen-mask-s24)'>
            <rect
              x='0'
              y='0'
              width='1440'
              height='3120'
              rx='30'
              fill='url(#s24Frame)'
            />
            <rect
              x='15'
              y='15'
              width='1410'
              height='3090'
              rx='25'
              fill='#111'
            />
          </g>

          {/* Camera Hole */}
          <circle cx='720' cy='140' r='24' fill='black' />
          <circle cx='720' cy='140' r='12' fill='#1a1a1a' />
          <circle cx='725' cy='135' r='4' fill='rgba(255,255,255,0.3)' />
        </svg>

        <div className='absolute top-[1.3%] left-[2.8%] right-[2.8%] bottom-[1.3%] rounded-[20px] overflow-hidden z-10 bg-black'>
          <ScreenImage />
        </div>
      </div>
    )
  }

  // --- Minimal Glass Style ---
  if (device.type === 'glass') {
    return (
      <div
        className='relative w-full h-auto drop-shadow-2xl'
        style={{ aspectRatio: device.width / device.height }}
      >
        <svg
          viewBox='0 0 1200 2600'
          className='w-full h-full pointer-events-none z-50 absolute inset-0 overflow-visible'
        >
          <defs>
            <linearGradient id='glassBorder' x1='0%' y1='0%' x2='100%' y2='100%'>
              <stop offset='0%' stopColor='rgba(255,255,255,0.8)' />
              <stop offset='50%' stopColor='rgba(255,255,255,0.2)' />
              <stop offset='100%' stopColor='rgba(255,255,255,0.6)' />
            </linearGradient>
            <filter id='blurFilter'>
              <feGaussianBlur in='SourceGraphic' stdDeviation='10' />
            </filter>
          </defs>

          {/* Glass Body */}
          <rect
            x='0'
            y='0'
            width='1200'
            height='2600'
            rx='120'
            fill='rgba(255,255,255,0.1)'
            stroke='url(#glassBorder)'
            strokeWidth='12'
          />

          {/* Shine/Reflection */}
          <path
            d='M0 120 Q 600 600 1200 120 L 1200 0 L 0 0 Z'
            fill='rgba(255,255,255,0.15)'
            style={{ mixBlendMode: 'overlay' }}
          />
        </svg>

        <div className='absolute top-[3%] left-[3%] right-[3%] bottom-[3%] rounded-[90px] overflow-hidden z-10 bg-black shadow-inner'>
          <ScreenImage />
        </div>
      </div>
    )
  }

  // --- iPad Pro Style (Uniform Bezels) ---
  if (device.type === 'ipad') {
    return (
      <div
        className='relative w-full h-auto drop-shadow-2xl'
        style={{ aspectRatio: device.width / device.height }}
      >
        <svg
          viewBox='0 0 2064 2752'
          className='w-full h-full pointer-events-none z-50 absolute inset-0 overflow-visible'
        >
          <defs>
            <linearGradient id='ipadFrame' x1='0%' y1='0%' x2='100%' y2='100%'>
              <stop offset='0%' stopColor='#4a4a4a' />
              <stop offset='20%' stopColor='#2a2a2a' />
              <stop offset='50%' stopColor='#555' />
              <stop offset='80%' stopColor='#2a2a2a' />
              <stop offset='100%' stopColor='#4a4a4a' />
            </linearGradient>
            <mask id='screen-mask-ipad'>
              <rect x='0' y='0' width='2064' height='2752' fill='white' />
              <rect
                x='60'
                y='60'
                width='1944'
                height='2632'
                rx='24'
                fill='black'
              />
            </mask>
          </defs>

          <g mask='url(#screen-mask-ipad)'>
            <rect
              x='0'
              y='0'
              width='2064'
              height='2752'
              rx='55'
              fill='url(#ipadFrame)'
            />
            {/* Inner Bezel */}
            <rect
              x='55'
              y='55'
              width='1954'
              height='2642'
              rx='28'
              fill='black'
              stroke='#111'
              strokeWidth='4'
            />
          </g>

          {/* Front Camera */}
          <circle cx='1032' cy='30' r='6' fill='#1a1a1a' />
          <circle cx='1032' cy='30' r='3' fill='#0f0f0f' />
          <circle cx='1033' cy='29' r='1' fill='rgba(255,255,255,0.2)' />
        </svg>

        <div className='absolute top-[2.18%] left-[2.9%] right-[2.9%] bottom-[2.18%] rounded-[24px] overflow-hidden z-10 bg-black'>
          <ScreenImage />
        </div>
      </div>
    )
  }

  // --- iPhone 11 Pro Style (Notch - Premium Upgrade) ---
  if (device.type === 'notch') {
    return (
      <div
        className='relative w-full h-auto drop-shadow-2xl'
        style={{ aspectRatio: device.width / device.height }}
      >
        <svg
          viewBox='0 0 414 896'
          className='w-full h-full pointer-events-none z-50 absolute inset-0 overflow-visible'
        >
          <defs>
            <linearGradient
              id='notchGradient'
              x1='0%'
              y1='0%'
              x2='100%'
              y2='0%'
            >
              <stop offset='0%' stopColor='#5e5e5e' />
              <stop offset='10%' stopColor='#2a2a2a' />
              <stop offset='50%' stopColor='#4f4f4f' />
              <stop offset='90%' stopColor='#2a2a2a' />
              <stop offset='100%' stopColor='#5e5e5e' />
            </linearGradient>
            <mask id='screen-mask-notch'>
              <rect x='0' y='0' width='414' height='896' fill='white' />
              <rect
                x='24'
                y='24'
                width='366'
                height='848'
                rx='36'
                fill='black'
              />
            </mask>
          </defs>

          <g mask='url(#screen-mask-notch)'>
            <path
              d='M50 0H364C391.614 0 414 22.3858 414 50V846C414 873.614 391.614 896 364 896H50C22.3858 896 0 873.614 0 846V50C0 22.3858 22.3858 0 50 0Z'
              fill='url(#notchGradient)'
            />
            {/* Inner Bezel */}
            <path
              d='M52 4H362C388 4 410 26 410 52V844C410 870 388 892 362 892H52C26 892 4 870 4 844V52C4 26 26 4 52 4Z'
              fill='black'
              stroke='#111'
              strokeWidth='2'
            />
          </g>

          {/* Antenna Bands */}
          <rect x='0' y='100' width='2' height='2' fill='#444' />
          <rect x='412' y='100' width='2' height='2' fill='#444' />
          <rect x='0' y='800' width='2' height='2' fill='#444' />
          <rect x='412' y='800' width='2' height='2' fill='#444' />

          {/* Notch & Buttons */}
          <path
            d='M102 4H312C312 4 312 34 330 34H84C102 34 102 4 102 4Z'
            fill='black'
          />
          <g filter='drop-shadow(1px 1px 1px rgba(0,0,0,0.4))'>
             <rect x='-3' y='110' width='3' height='30' rx='1.5' fill='#2a2a2a' />
             <rect x='-3' y='160' width='3' height='60' rx='1.5' fill='#2a2a2a' />
             <rect x='-3' y='230' width='3' height='60' rx='1.5' fill='#2a2a2a' />
             <rect x='414' y='170' width='3' height='90' rx='1.5' fill='#2a2a2a' />
          </g>
        </svg>

        <div className='absolute top-[2.7%] left-[5.8%] right-[5.8%] bottom-[2.7%] rounded-[36px] overflow-hidden z-10 bg-black'>
          <ScreenImage />
        </div>
      </div>
    )
  }

  // --- iPhone 8 Plus Style (Classic - Premium Upgrade) ---
  if (device.type === 'classic') {
    return (
      <div
        className='relative w-full h-auto drop-shadow-2xl'
        style={{ aspectRatio: device.width / device.height }}
      >
        <svg
          viewBox='0 0 414 736'
          className='w-full h-full pointer-events-none z-50 absolute inset-0 overflow-visible'
        >
          <defs>
            <linearGradient
              id='classicGradient'
              x1='0%'
              y1='0%'
              x2='100%'
              y2='0%'
            >
              <stop offset='0%' stopColor='#d1d1d6' />
              <stop offset='20%' stopColor='#f2f2f7' />
              <stop offset='50%' stopColor='#e5e5ea' />
              <stop offset='80%' stopColor='#f2f2f7' />
              <stop offset='100%' stopColor='#d1d1d6' />
            </linearGradient>
            <mask id='screen-mask-classic'>
              <rect x='0' y='0' width='414' height='736' fill='white' />
              <rect x='24' y='85' width='366' height='566' fill='black' />
            </mask>
          </defs>

          {/* Masked Body */}
          <g mask='url(#screen-mask-classic)'>
            <rect
              x='0'
              y='0'
              width='414'
              height='736'
              rx='50'
              fill='url(#classicGradient)'
            />
            {/* Glass Front Reflection */}
            <rect
              x='4'
              y='4'
              width='406'
              height='728'
              rx='46'
              fill='white'
              opacity='0.05'
            />
          </g>

          {/* Unmasked Details */}
          <rect
            x='24'
            y='85'
            width='366'
            height='566'
            fill='transparent'
            stroke='#111'
            strokeWidth='2'
          />

          {/* Earpiece */}
          <rect x='167' y='38' width='80' height='6' rx='3' fill='#222' />
          <circle cx='140' cy='41' r='5' fill='#222' />

          {/* Home Button */}
          <circle
            cx='207'
            cy='693'
            r='28'
            fill='url(#classicGradient)'
            stroke='#ccc'
            strokeWidth='1'
            filter='drop-shadow(0px 1px 1px rgba(0,0,0,0.1))'
          />
          <circle
            cx='207'
            cy='693'
            r='26'
            fill='transparent'
            stroke='#a0a0a0'
            strokeWidth='1.5'
          />
        </svg>

        <div className='absolute top-[11.5%] left-[6%] right-[6%] bottom-[11.5%] z-10 bg-black overflow-hidden'>
          <ScreenImage />
        </div>
      </div>
    )
  }

  return null
}

export default DeviceFrameSVG
