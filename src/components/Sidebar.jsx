import React from 'react'
import {
  Upload,
  Image as ImageIcon,
  Trash2,
  Plus,
  Maximize,
  Layout,
  Palette,
  RotateCw,
} from 'lucide-react'
import { FONTS } from '../constants'

const Sidebar = ({
  screenshots,
  setScreenshots,
  currentIndex,
  setCurrentIndex,
  handleImageUpload,
  config,
  setConfig,
  bgImage,
  setBgImage,
  applyConfigToAll,
}) => {
  const gradients = [
    { name: 'Royal', value: 'from-blue-600 to-indigo-900' },
    { name: 'Sunset', value: 'from-orange-400 to-rose-500' },
    { name: 'Forest', value: 'from-emerald-500 to-teal-800' },
    { name: 'Midnight', value: 'from-slate-900 to-black' },
    { name: 'Clean', value: 'from-gray-100 to-white text-gray-900' },
  ]

  const layouts = [
    {
      id: 'caption-top',
      label: 'Top',
      icon: <Layout className='w-4 h-4 rotate-180' />,
    },
    {
      id: 'caption-bottom',
      label: 'Bottom',
      icon: <Layout className='w-4 h-4' />,
    },
    {
      id: 'phone-only',
      label: 'Phone',
      icon: <Smartphone className='w-4 h-4' />,
    },
  ]

  // Need to import Smartphone locally or pass it in.
  // Since it's used in layouts array, let's import it.
  // Wait, I missed importing Smartphone in the imports above.
  // I will add it now.

  return (
    <aside className='w-80 bg-white border-r border-gray-200 overflow-y-auto flex-shrink-0 z-40 custom-scrollbar shadow-[4px_0_24px_rgba(0,0,0,0.02)]'>
      <div className='p-6 space-y-8'>
        {/* 1. Upload Section */}
        <section>
          <div className='flex items-center justify-between mb-3'>
            <h3 className='text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center'>
              <Upload className='w-3 h-3 mr-2' /> Content
            </h3>
            {screenshots.length > 0 && (
              <span className='text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-bold'>
                {screenshots.length} / 10
              </span>
            )}
          </div>

          <div className='space-y-3'>
            <div className='relative group'>
              <input
                type='file'
                multiple
                className='absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10'
                accept='image/*'
                onChange={(e) => handleImageUpload(e, 'screenshot')}
              />
              <div
                className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center transition-all duration-200 ${
                  screenshots.length > 0
                    ? 'border-blue-500 bg-blue-50/30'
                    : 'border-gray-200 hover:border-blue-400 hover:bg-gray-50'
                }`}
              >
                {screenshots.length > 0 ? (
                  <div className='relative'>
                    <div className='grid grid-cols-3 gap-1 mb-2'>
                      {screenshots.slice(0, 3).map((s, i) => (
                        <img
                          key={i}
                          src={s.url}
                          className='h-10 w-auto object-cover rounded shadow-sm'
                        />
                      ))}
                      {screenshots.length > 3 && (
                        <div className='h-10 flex items-center justify-center bg-gray-100 rounded text-xs font-bold text-gray-500'>
                          +{screenshots.length - 3}
                        </div>
                      )}
                    </div>
                    <div className='absolute -top-2 -right-2 bg-blue-500 text-white rounded-full p-0.5 shadow-sm'>
                      <Plus className='w-3 h-3' />
                    </div>
                  </div>
                ) : (
                  <div className='bg-gray-100 p-3 rounded-full mb-3'>
                    <ImageIcon className='w-6 h-6 text-gray-400' />
                  </div>
                )}
                <span className='text-sm font-semibold text-gray-700'>
                  {screenshots.length > 0
                    ? 'Add More Screenshots'
                    : 'Upload Screenshots'}
                </span>
                <span className='text-xs text-gray-400 mt-1'>
                  Drag & drop multiple files
                </span>
              </div>
            </div>

            {/* Filmstrip / Thumbnail List */}
            {screenshots.length > 0 && (
              <div className='space-y-2 mt-4'>
                <div className='flex items-center justify-between'>
                  <span className='text-[10px] font-bold text-gray-400 uppercase'>
                    Order
                  </span>
                  <button
                    onClick={() => {
                      setScreenshots([])
                      setCurrentIndex(0)
                    }}
                    className='text-[10px] text-red-500 hover:text-red-700'
                  >
                    Clear All
                  </button>
                </div>
                <div className='space-y-2 max-h-[200px] overflow-y-auto custom-scrollbar pr-1'>
                  {screenshots.map((s, i) => (
                    <div
                      key={s.id}
                      onClick={() => setCurrentIndex(i)}
                      className={`flex items-center p-2 rounded-lg border cursor-pointer transition-all ${
                        i === currentIndex
                          ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-500 ring-offset-1'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <span className='text-[10px] font-mono text-gray-400 w-4'>
                        {i + 1}
                      </span>
                      <img
                        src={s.url}
                        className='w-8 h-12 object-cover rounded bg-gray-100 border border-gray-200 mx-2'
                      />
                      <div className='flex-1 min-w-0'>
                        <p className='text-xs font-medium text-gray-700 truncate'>
                          {s.name}
                        </p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          const newScreenshots = screenshots.filter(
                            (_, idx) => idx !== i
                          )
                          setScreenshots(newScreenshots)
                          if (currentIndex >= newScreenshots.length) {
                            setCurrentIndex(
                              Math.max(0, newScreenshots.length - 1)
                            )
                          }
                        }}
                        className='p-1 text-gray-400 hover:text-red-500 rounded-full hover:bg-red-50'
                      >
                        <Trash2 className='w-3 h-3' />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {screenshots.length > 0 && (
              <div className='flex items-center justify-between p-2 bg-gray-50 rounded-lg border border-gray-100'>
                <span className='text-[11px] font-semibold text-gray-500 uppercase flex items-center'>
                  <Maximize className='w-3 h-3 mr-1.5' /> Image Fit
                </span>
                <div className='flex bg-gray-200/50 rounded p-1 space-x-1'>
                  {['cover', 'contain'].map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setConfig({ ...config, imageFit: mode })}
                      className={`px-3 py-1 text-[10px] uppercase font-bold rounded transition-all ${
                        config.imageFit === mode
                          ? 'bg-white shadow-sm text-blue-600'
                          : 'text-gray-400 hover:text-gray-600'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <hr className='border-gray-100' />

        {/* 2. Layout & Text */}
        <section className='space-y-5'>
          <div className='flex items-center justify-between'>
            <h3 className='text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center'>
              <Layout className='w-3 h-3 mr-2' /> Design
            </h3>
            {screenshots.length > 1 && (
              <button
                onClick={applyConfigToAll}
                className='text-[10px] font-bold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-2 py-1 rounded transition-colors'
              >
                Apply to All
              </button>
            )}
          </div>

          <div className='grid grid-cols-3 gap-2'>
            {layouts.map((l) => (
              <button
                key={l.id}
                onClick={() => setConfig({ ...config, layout: l.id })}
                className={`flex flex-col items-center justify-center py-3 rounded-lg border transition-all ${
                  config.layout === l.id
                    ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm'
                    : 'border-gray-200 text-gray-500 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                {l.icon}
                <span className='text-[10px] font-medium mt-1.5'>
                  {l.label}
                </span>
              </button>
            ))}
          </div>

          {config.layout !== 'phone-only' && (
            <div className='space-y-3 pt-2 animate-in fade-in slide-in-from-top-2'>
              <div className='flex bg-gray-100 p-1 rounded-lg'>
                {FONTS.map((font) => (
                  <button
                    key={font.id}
                    onClick={() =>
                      setConfig({ ...config, fontFamily: font.css })
                    }
                    className={`flex-1 py-1.5 text-[10px] font-semibold rounded-md transition-all ${
                      config.fontFamily === font.css
                        ? 'bg-white shadow-sm text-gray-900'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {font.name}
                  </button>
                ))}
              </div>

              <div className='space-y-2'>
                <input
                  type='text'
                  value={config.promoTag}
                  onChange={(e) =>
                    setConfig({ ...config, promoTag: e.target.value })
                  }
                  className='w-full bg-transparent border-b border-gray-200 px-1 py-2 text-xs font-bold uppercase tracking-wider focus:border-blue-500 outline-none placeholder:text-gray-300 transition-colors'
                  placeholder='TAGLINE'
                />
                <input
                  type='text'
                  value={config.title}
                  onChange={(e) =>
                    setConfig({ ...config, title: e.target.value })
                  }
                  className='w-full bg-transparent border-b border-gray-200 px-1 py-2 text-sm font-bold focus:border-blue-500 outline-none placeholder:text-gray-300 transition-colors'
                  placeholder='Main Headline'
                />
                <textarea
                  value={config.subtitle}
                  onChange={(e) =>
                    setConfig({ ...config, subtitle: e.target.value })
                  }
                  rows={2}
                  className='w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none resize-none placeholder:text-gray-300 transition-all mt-1'
                  placeholder='Subtitle description...'
                />
              </div>

              <div className='flex items-center space-x-4 pt-1'>
                <div className='flex-1'>
                  <label className='text-[10px] font-semibold text-gray-400 uppercase mb-1.5 block'>
                    Scale
                  </label>
                  <input
                    type='range'
                    min='0.8'
                    max='1.5'
                    step='0.1'
                    value={config.fontScale}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        fontScale: parseFloat(e.target.value),
                      })
                    }
                    className='w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600'
                  />
                </div>
                <div>
                  <label className='text-[10px] font-semibold text-gray-400 uppercase mb-1.5 block'>
                    Color
                  </label>
                  <div className='relative w-8 h-8 rounded-full ring-1 ring-gray-200 overflow-hidden shadow-sm hover:ring-blue-400 transition-all'>
                    <input
                      type='color'
                      value={config.textColor}
                      onChange={(e) =>
                        setConfig({ ...config, textColor: e.target.value })
                      }
                      className='absolute -top-[50%] -left-[50%] w-[200%] h-[200%] cursor-pointer border-0 p-0'
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        <hr className='border-gray-100' />

        {/* 3. Background & Effects */}
        <section className='space-y-4'>
          <h3 className='text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center'>
            <Palette className='w-3 h-3 mr-2' /> Style
          </h3>

          <div className='grid grid-cols-5 gap-2'>
            {gradients.map((g) => (
              <button
                key={g.name}
                onClick={() => {
                  setConfig({
                    ...config,
                    bgColor: g.value,
                    backgroundColorSolid: '',
                  })
                  setBgImage(null)
                }}
                className={`h-8 rounded-full bg-gradient-to-br ${
                  g.value
                } ring-2 ring-offset-2 transition-all ${
                  config.bgColor === g.value &&
                  !config.backgroundColorSolid &&
                  !bgImage
                    ? 'ring-blue-500 scale-110'
                    : 'ring-transparent hover:scale-105'
                }`}
                title={g.name}
              />
            ))}
          </div>

          <div className='flex items-center space-x-3 pt-2'>
            <div className='relative w-10 h-10 rounded-full border border-gray-200 overflow-hidden shrink-0'>
              <input
                type='color'
                value={config.backgroundColorSolid || '#ffffff'}
                onChange={(e) => {
                  setConfig({
                    ...config,
                    backgroundColorSolid: e.target.value,
                  })
                  setBgImage(null)
                }}
                className='absolute -top-[50%] -left-[50%] w-[200%] h-[200%] cursor-pointer p-0 border-0'
              />
            </div>
            <div className='flex-1 relative overflow-hidden rounded-lg border border-gray-200 h-10 bg-gray-50 flex items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors group'>
              <input
                type='file'
                className='absolute inset-0 opacity-0 cursor-pointer'
                accept='image/*'
                onChange={(e) => handleImageUpload(e, 'bg')}
              />
              {bgImage ? (
                <>
                  <img
                    src={bgImage}
                    className='w-full h-full object-cover opacity-80'
                    alt='bg'
                  />
                  <span className='absolute inset-0 flex items-center justify-center bg-black/40 text-white text-[10px] font-medium opacity-0 group-hover:opacity-100 transition-opacity'>
                    Change
                  </span>
                </>
              ) : (
                <span className='text-xs text-gray-500 font-medium group-hover:text-blue-600 transition-colors'>
                  Upload Custom BG
                </span>
              )}
            </div>
          </div>

          <div className='space-y-4 pt-4'>
            {/* Rotation */}
            <div>
              <div className='flex items-center justify-between mb-2'>
                <span className='text-[11px] font-bold text-gray-400 uppercase tracking-wider flex items-center'>
                  <RotateCw className='w-3 h-3 mr-1.5' /> Tilt
                </span>
                <span className='text-[10px] bg-gray-100 px-1.5 py-0.5 rounded text-gray-500 font-mono'>
                  {config.rotation}°
                </span>
              </div>
              <input
                type='range'
                min='-15'
                max='15'
                step='1'
                value={config.rotation}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    rotation: parseInt(e.target.value),
                  })
                }
                className='w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600'
              />
            </div>

            {/* Reflection Toggle */}
            <div className='flex items-center justify-between'>
              <span className='text-[11px] font-bold text-gray-400 uppercase tracking-wider'>
                Glass Glare
              </span>
              <button
                onClick={() =>
                  setConfig({
                    ...config,
                    showReflection: !config.showReflection,
                  })
                }
                className={`w-10 h-5 rounded-full p-0.5 transition-colors duration-200 ease-in-out ${
                  config.showReflection ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              >
                <div
                  className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform duration-200 ${
                    config.showReflection
                      ? 'translate-x-5'
                      : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </section>
      </div>
    </aside>
  )
}

import { Smartphone } from 'lucide-react'

export default Sidebar
