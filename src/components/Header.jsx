import React from 'react'
import { Monitor, Download } from 'lucide-react'
import { DEVICES, EXPORT_SIZES } from '../constants'

const Header = ({
  activeDevice,
  setActiveDevice,
  exportSize,
  setExportSize,
  handleDownload,
  loading,
  screenshots,
}) => {
  return (
    <header className='bg-white border-b border-gray-200 h-16 flex-shrink-0 z-50 shadow-sm relative'>
      <div className='max-w-full px-6 h-full flex items-center justify-between'>
        {/* Logo Area */}
        <div className='flex items-center space-x-3'>
          <div className='bg-gradient-to-br from-blue-600 to-indigo-600 text-white p-2 rounded-lg shadow-blue-200 shadow-md'>
            <Monitor className='w-5 h-5' />
          </div>
          <div>
            <h1 className='font-bold text-lg tracking-tight leading-none text-slate-800'>
              Mockup<span className='text-blue-600'>Pro</span>
            </h1>
            <p className='text-[10px] text-gray-400 font-semibold tracking-widest uppercase'>
              App Store Studio
            </p>
          </div>
        </div>

        {/* Right Toolbar */}
        <div className='flex items-center space-x-4'>
          {/* Device Switcher */}
          <div className='flex items-center space-x-2 bg-gray-100 p-1 rounded-lg'>
            <select
              value={activeDevice.id}
              onChange={(e) => setActiveDevice(DEVICES[e.target.value])}
              className='bg-transparent text-sm font-medium text-gray-700 py-1.5 pl-3 pr-8 outline-none cursor-pointer appearance-none hover:bg-gray-200/50 rounded-md transition-colors'
            >
              {Object.values(DEVICES).map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.width}x{d.height})
                </option>
              ))}
            </select>
            <div className='pointer-events-none absolute right-[180px]'></div>
            <div className='bg-white shadow-sm border border-gray-200 rounded px-2 py-1 text-xs font-mono text-gray-500'>
              {activeDevice.width}w
            </div>
          </div>

          <div className='h-6 w-px bg-gray-200'></div>

          {/* Export Size Selector */}
          <div className='flex items-center space-x-2 bg-gray-100 p-1 rounded-lg'>
            <select
              value={exportSize ? JSON.stringify(exportSize) : ''}
              onChange={(e) =>
                setExportSize(
                  e.target.value ? JSON.parse(e.target.value) : null
                )
              }
              className='bg-transparent text-sm font-medium text-gray-700 py-1.5 pl-3 pr-8 outline-none cursor-pointer appearance-none hover:bg-gray-200/50 rounded-md transition-colors'
            >
              <option value=''>Match Device</option>
              {EXPORT_SIZES[activeDevice.category]?.map((size) => (
                <option key={size.name} value={JSON.stringify(size)}>
                  {size.name}
                </option>
              ))}
            </select>
            <div className='pointer-events-none absolute right-[180px]'></div>
          </div>

          <div className='h-6 w-px bg-gray-200'></div>

          <button
            onClick={handleDownload}
            disabled={loading}
            className={`flex items-center space-x-2 px-6 py-2 rounded-lg font-medium transition-all shadow-md active:scale-95 ${
              loading
                ? 'bg-gray-100 text-gray-400 cursor-wait'
                : 'bg-slate-900 text-white hover:bg-black hover:shadow-xl'
            }`}
          >
            {loading ? (
              <div className='w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin' />
            ) : (
              <Download className='w-4 h-4' />
            )}
            <span>
              {screenshots.length > 1
                ? `Export All (${screenshots.length})`
                : 'Export'}
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
