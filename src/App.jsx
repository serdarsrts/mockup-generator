import React, { useState, useEffect, useRef } from 'react'
import {
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import html2canvas from 'html2canvas-pro'
import JSZip from 'jszip'
import { saveAs } from 'file-saver'

import DeviceFrameSVG from './components/DeviceFrameSVG'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import { DEVICES } from './constants'

// --- Main App Component ---
export default function App() {
  const [screenshots, setScreenshots] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loading, setLoading] = useState(false)
  const [activeDevice, setActiveDevice] = useState(DEVICES.iphone15promax)
  const [exportSize, setExportSize] = useState(null)

  // Global Fallback Configuration (used when no screenshots exist)
  const [globalConfig, setGlobalConfig] = useState({
    promoTag: 'APP OF THE DAY',
    title: 'Track Your Health',
    subtitle: 'Experience the ultimate companion app.',
    bgColor: 'from-indigo-600 to-purple-700',
    textColor: '#ffffff',
    layout: 'caption-top',
    showReflection: true,
    fontScale: 1,
    backgroundColorSolid: '',
    fontFamily: 'font-sans',
    imageFit: 'cover',
    rotation: 0,
  })
  const [globalBgImage, setGlobalBgImage] = useState(null)

  // Derived Active Configuration
  const activeConfig = screenshots.length > 0 ? screenshots[currentIndex].config : globalConfig
  const activeBgImage = screenshots.length > 0 ? screenshots[currentIndex].bgImage : globalBgImage

  // Helper to update configuration (either specific screenshot or global)
  const updateConfig = (newConfig) => {
    if (screenshots.length > 0) {
      setScreenshots((prev) =>
        prev.map((s, i) => (i === currentIndex ? { ...s, config: newConfig } : s))
      )
    } else {
      setGlobalConfig(newConfig)
    }
  }

  const updateBgImage = (newBg) => {
    if (screenshots.length > 0) {
      setScreenshots((prev) =>
        prev.map((s, i) => (i === currentIndex ? { ...s, bgImage: newBg } : s))
      )
    } else {
      setGlobalBgImage(newBg)
    }
  }

  // Apply current configuration to all screenshots
  const applyConfigToAll = () => {
    if (screenshots.length > 0) {
      if (window.confirm('Apply this style to all screenshots?')) {
        setScreenshots((prev) =>
          prev.map((s) => ({
            ...s,
            config: { ...activeConfig },
            bgImage: activeBgImage,
          }))
        )
      }
    }
  }

  const previewRef = useRef(null)
  const containerRef = useRef(null)
  const [scale, setScale] = useState(0.2)

  // Resize Handler
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        const containerHeight = containerRef.current.clientHeight
        const containerWidth = containerRef.current.clientWidth
        const margin = 100

        const scaleH = (containerHeight - margin) / activeDevice.height
        const scaleW = (containerWidth - margin) / activeDevice.width

        setScale(Math.min(scaleH, scaleW, 0.4))
      }
    }

    window.addEventListener('resize', handleResize)
    handleResize()
    return () => window.removeEventListener('resize', handleResize)
  }, [activeDevice])

  // Reset export size when device category changes
  useEffect(() => {
    setExportSize(null)
  }, [activeDevice.category])

  // Handle File Uploads
  const handleImageUpload = (e, type) => {
    const files = Array.from(e.target.files)
    if (files.length > 0) {
      if (type === 'screenshot') {
        const newScreenshots = []
        let processedCount = 0

        files.forEach((file) => {
          const reader = new FileReader()
          reader.onload = (event) => {
            newScreenshots.push({
              id: Math.random().toString(36).substr(2, 9),
              url: event.target.result,
              name: file.name,
              // Inherit current active configuration for new uploads
              config: { ...activeConfig },
              bgImage: activeBgImage
            })
            processedCount++
            if (processedCount === files.length) {
              setScreenshots((prev) => [...prev, ...newScreenshots])
              // If it's the first upload, set index to 0
              if (screenshots.length === 0) setCurrentIndex(0)
            }
          }
          reader.readAsDataURL(file)
        })
      }

      if (type === 'bg') {
        const file = files[0]
        const reader = new FileReader()
        reader.onload = (event) => updateBgImage(event.target.result)
        reader.readAsDataURL(file)
      }
    }
  }

  // Export Logic
  const handleDownload = async () => {
    if (!previewRef.current) return
    setLoading(true)
    try {

      const width = exportSize ? exportSize.width : activeDevice.width
      const height = exportSize ? exportSize.height : activeDevice.height

      // Helper function to capture a single screenshot
      const captureScreen = async () => {
        const canvas = await html2canvas(previewRef.current, {
          scale: 1, // Match exact dimensions
          width: width,
          height: height,
          windowWidth: width,
          windowHeight: height,
          useCORS: true,
          backgroundColor: null,
          logging: false,
          onclone: (clonedDoc) => {
            const exportNode = clonedDoc.getElementById('canvas-export')
            const wrapper = exportNode?.parentElement
            if (wrapper) {
              wrapper.style.transform = 'none'
              wrapper.style.display = 'flex'
              // Force the wrapper to the target export dimensions
              wrapper.style.width = `${width}px`
              wrapper.style.height = `${height}px`
            }
          },
        })
        return canvas
      }

      if (screenshots.length <= 1) {
        // Single Export
        const canvas = await captureScreen()
        const link = document.createElement('a')
        link.download = `AppStore_${activeDevice.name.replace(/\s+/g, '')}.png`
        link.href = canvas.toDataURL('image/png', 1.0)
        link.click()
      } else {
        // Batch Export (ZIP)
        const zip = new JSZip()
        const folder = zip.folder('screenshots')

        // Store current index to restore later
        const originalIndex = currentIndex

        for (let i = 0; i < screenshots.length; i++) {
          setCurrentIndex(i)
          // Wait for React to render the new image AND configuration
          await new Promise(resolve => setTimeout(resolve, 150))

          const canvas = await captureScreen()
          const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png', 1.0))
          folder.file(`AppStore_${i + 1}_${activeDevice.name.replace(/\s+/g, '')}.png`, blob)
        }

        // Restore original index
        setCurrentIndex(originalIndex)

        const content = await zip.generateAsync({ type: 'blob' })
        saveAs(content, 'AppStore_Mockups.zip')
      }
    } catch (err) {
      console.error('Export failed', err)
      alert('Failed to export image. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='h-screen bg-gray-50 text-gray-900 font-sans flex flex-col overflow-hidden'>
      {/* --- Top Header --- */}
      <Header
        activeDevice={activeDevice}
        setActiveDevice={setActiveDevice}
        exportSize={exportSize}
        setExportSize={setExportSize}
        handleDownload={handleDownload}
        loading={loading}
        screenshots={screenshots}
      />

      <div className='flex-1 flex overflow-hidden'>
        {/* --- Left Sidebar: Controls --- */}
        <Sidebar
          screenshots={screenshots}
          setScreenshots={setScreenshots}
          currentIndex={currentIndex}
          setCurrentIndex={setCurrentIndex}
          handleImageUpload={handleImageUpload}
          config={activeConfig}
          setConfig={updateConfig}
          bgImage={activeBgImage}
          setBgImage={updateBgImage}
          applyConfigToAll={applyConfigToAll}
        />

        {/* --- Main Canvas Area --- */}
        <main className='flex-1 bg-slate-100 relative overflow-hidden flex flex-col items-center justify-center'>
          {/* Canvas Info Badge */}
          <div className='absolute top-6 z-20 flex flex-col items-center space-y-2 pointer-events-none'>
            <div className='bg-white/90 backdrop-blur shadow-sm px-4 py-1.5 rounded-full text-[10px] font-semibold text-slate-500 border border-white/50'>
              {activeDevice.name} — {activeDevice.width} × {activeDevice.height}
              px
            </div>
          </div>

          <div
            ref={containerRef}
            className='w-full h-full flex items-center justify-center p-12 overflow-hidden'
          >
            {/* Wrapper Scale Transform */}
            <div
              style={{
                transform: `scale(${scale})`,
                transformOrigin: 'center center',
                transition: 'transform 0.4s cubic-bezier(0.19, 1, 0.22, 1)',
              }}
            >
              {/* --- THE EXPORTABLE CANVAS --- */}
              {/* --- Carousel Navigation --- */}
              {screenshots.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length)}
                    className='absolute left-8 top-1/2 -translate-y-1/2 p-3 bg-white/80 backdrop-blur-md rounded-full shadow-lg text-gray-700 hover:bg-white hover:text-blue-600 transition-all z-50 hover:scale-110 active:scale-95'
                  >
                    <ChevronLeft className='w-6 h-6' />
                  </button>
                  <button
                    onClick={() => setCurrentIndex((prev) => (prev + 1) % screenshots.length)}
                    className='absolute right-8 top-1/2 -translate-y-1/2 p-3 bg-white/80 backdrop-blur-md rounded-full shadow-lg text-gray-700 hover:bg-white hover:text-blue-600 transition-all z-50 hover:scale-110 active:scale-95'
                  >
                    <ChevronRight className='w-6 h-6' />
                  </button>

                  {/* Dots Indicator */}
                  <div className='absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2 z-50 bg-black/20 backdrop-blur-sm px-3 py-1.5 rounded-full'>
                    {screenshots.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentIndex(i)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          i === currentIndex ? 'bg-white scale-125' : 'bg-white/40 hover:bg-white/60'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}

              {/* --- THE EXPORTABLE CANVAS --- */}
              <div
                ref={previewRef}
                id='canvas-export'
                className={`flex flex-col relative overflow-hidden shadow-2xl ${
                  activeConfig.fontFamily
                } ${!activeBgImage ? `bg-gradient-to-br ${activeConfig.bgColor}` : ''}`}
                style={{
                  width: activeDevice.width,
                  height: activeDevice.height,
                  backgroundColor: activeConfig.backgroundColorSolid || undefined,
                  backgroundImage: activeBgImage ? `url(${activeBgImage})` : undefined,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                {/* 1. Text Layer */}
                {activeConfig.layout !== 'phone-only' && (
                  <div
                    className={`w-full flex flex-col items-center text-center px-[100px] z-10 relative transition-all duration-500
                      ${
                        activeConfig.layout === 'caption-top'
                          ? 'pt-[160px] pb-[60px] justify-start'
                          : 'order-last pb-[180px] pt-[80px] justify-end'
                      }
                    `}
                    style={{ flex: '0 0 auto' }}
                  >
                    {activeConfig.promoTag && (
                      <h3
                        className='font-bold tracking-[0.25em] uppercase mb-[24px]'
                        style={{
                          color: activeConfig.textColor,
                          opacity: 0.85,
                          fontSize: `${30 * activeConfig.fontScale}px`,
                        }}
                      >
                        {activeConfig.promoTag}
                      </h3>
                    )}
                    <h1
                      className='font-black leading-[1.05] tracking-tight mb-[36px]'
                      style={{
                        color: activeConfig.textColor,
                        fontSize: `${90 * activeConfig.fontScale}px`,
                        textShadow: '0 10px 40px rgba(0,0,0,0.2)',
                      }}
                    >
                      {activeConfig.title}
                    </h1>
                    <p
                      className='font-medium leading-relaxed max-w-[85%]'
                      style={{
                        color: activeConfig.textColor,
                        opacity: 0.95,
                        fontSize: `${40 * activeConfig.fontScale}px`,
                      }}
                    >
                      {activeConfig.subtitle}
                    </p>
                  </div>
                )}

                {/* 2. Device Layer */}
                <div
                  className={`flex-1 w-full flex items-center justify-center relative z-0 perspective-[2000px]
                   ${activeConfig.layout === 'caption-top' ? 'items-end' : ''}
                   ${activeConfig.layout === 'caption-bottom' ? 'items-start' : ''}
                   ${
                     activeConfig.layout === 'phone-only'
                       ? 'items-center p-[100px]'
                       : ''
                   }
                `}
                >
                  <div
                    style={{
                      transform: `rotate(${activeConfig.rotation}deg)`,
                      transition:
                        'transform 0.4s cubic-bezier(0.19, 1, 0.22, 1)',
                    }}
                    className='w-full flex justify-center'
                  >
                    <div
                      style={{
                        width: activeConfig.layout === 'phone-only' ? '80%' : '70%',
                      }}
                    >
                      <DeviceFrameSVG
                        device={activeDevice}
                        imageSrc={screenshots[currentIndex]?.url}
                        showReflection={activeConfig.showReflection}
                        imageFit={activeConfig.imageFit}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
