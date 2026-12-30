'use client'

import { useRouter } from 'next/navigation'
import Image from 'next/image'

export default function MetroCard({ metro }) {
  const router = useRouter()

  const handleClick = () => {
    router.push(`/${metro.id}`)
  }

  return (
    <div 
      onClick={handleClick}
      className="group bg-white/90 backdrop-blur-md rounded-xl p-6 cursor-pointer shadow-lg shadow-blue-100/50 hover:shadow-2xl hover:shadow-blue-200/60 transition-all duration-500 transform hover:-translate-y-3 hover:scale-[1.02] border border-white/50 hover:border-blue-200/60 relative overflow-hidden ring-1 ring-gray-100/80 hover:ring-blue-200/80"
    >
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-purple-50/30 opacity-60 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/20 to-indigo-50/20 opacity-100 group-hover:from-blue-100/40 group-hover:to-purple-100/40 transition-all duration-500"></div>
      
      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white text-xl mr-3 shadow-md shadow-blue-200/40 group-hover:shadow-lg group-hover:shadow-blue-300/50 group-hover:scale-110 transition-all duration-300">
            {metro.logo ? (
              <Image
                src={metro.logo}
                alt={`${metro.name} logo`}
                width={32}
                height={32}
                className="rounded-sm"
              />
            ) : (
              metro.icon
            )}
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">{metro.name}</h3>
            <p className="text-gray-600 font-medium text-sm">{metro.city}</p>
          </div>
        </div>
        
        {/* Description */}
        <p className="text-gray-700 text-sm mb-4 leading-relaxed line-clamp-2">{metro.description}</p>
        
        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-blue-50/80 border border-blue-100/60 rounded-lg p-2.5 text-center shadow-sm group-hover:bg-blue-100/80 group-hover:border-blue-200/80 group-hover:shadow-md transition-all duration-300">
            <div className="text-xl font-bold text-blue-600">{metro.totalStations}</div>
            <div className="text-xs text-gray-600 font-medium">Stations</div>
          </div>
          <div className="bg-purple-50/80 border border-purple-100/60 rounded-lg p-2.5 text-center shadow-sm group-hover:bg-purple-100/80 group-hover:border-purple-200/80 group-hover:shadow-md transition-all duration-300">
            <div className="text-xl font-bold text-purple-600">{metro.totalLines}</div>
            <div className="text-xs text-gray-600 font-medium">Lines</div>
          </div>
        </div>
        
        {/* Operational Since */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500 font-medium">Since {metro.operationalSince}</span>
          <div className="w-7 h-7 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xs shadow-sm shadow-blue-200/40 group-hover:shadow-md group-hover:shadow-blue-300/50 group-hover:scale-110 transition-all duration-300">
            →
          </div>
        </div>
      </div>
    </div>
  )
}