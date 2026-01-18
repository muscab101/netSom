"use client"
import { X } from 'lucide-react'

const VideoPlayerModal = ({ trailerKey, onClose }: { trailerKey: string | null, onClose: () => void }) => {
  if (!trailerKey) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center animate-in fade-in duration-500">
      <button 
        onClick={onClose}
        className="absolute top-8 right-8 text-white/70 hover:text-white z-[110] bg-white/10 p-2 rounded-full"
      >
        <X size={35} />
      </button>
      
      <iframe
        src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&controls=1&modestbranding=1&rel=0`}
        className="w-full h-full"
        allow="autoplay; encrypted-media"
        allowFullScreen
      />
    </div>
  )
}
export default VideoPlayerModal;