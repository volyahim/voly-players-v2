import { memo, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, X } from 'lucide-react'

// ─── Same #93ACBE palette ────────────────────────────────────────────────────

const LOCATIONS = [
  { id: 'top-left',     label: 'Top',    sub: 'Left'  },
  { id: 'top-right',    label: 'Top',    sub: 'Right' },
  { id: 'center-left',  label: 'Center', sub: 'Left'  },
  { id: 'center-right', label: 'Center', sub: 'Right' },
]

const nuiFetch = (event, data = {}) =>
  fetch(`https://${GetParentResourceName()}/${event}`, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(data),
  })

export const PositionMenu = memo(function PositionMenu({ currentLocation, isVisible, onClose }) {

  // ESC closes without saving
  useEffect(() => {
    if (!isVisible) return
    const handler = (e) => {
      if (e.key === 'Escape') {
        nuiFetch('closePositionMenu')
        onClose()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isVisible, onClose])

  const handleSelect = (locationId) => {
    // Fire the callback — Lua will send CLOSE once it's done
    nuiFetch('setLocation', { location: locationId })
    // Update local state immediately so the active dot reflects the new choice
    // (App.jsx will also update when OPEN_POSITION_MENU fires next time)
  }

  const handleClose = () => {
    nuiFetch('closePositionMenu')
    onClose()
  }

  return (
    <AnimatePresence>
      {isVisible && (
        /* Full-screen wrapper — clicking the empty area closes the menu */
        <motion.div
          className="fixed inset-0 z-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleClose}
        >
          {/* Panel — centered on screen */}
          <div
            className="absolute"
            style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
            onClick={(e) => e.stopPropagation()}
          >
          <motion.div
            initial={{ opacity: 0, y: '1rem', scale: 0.96 }}
            animate={{ opacity: 1,  y: 0,      scale: 1    }}
            exit={{    opacity: 0,  y: '1rem', scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="relative overflow-visible rounded-[0.6rem]
                bg-gradient-to-br from-[#1e3040] via-[#162330] to-[#0d1a22]
                border border-[rgba(147,172,190,0.50)]
                border-l-[rgba(147,172,190,0.30)] border-r-[rgba(184,204,218,0.65)]
                shadow-[rgba(0,0,0,0.55)_-12px_10px_36px]"
              style={{ width: '18.5rem', padding: '1rem 0.9rem 0.85rem' }}
            >
              {/* Gloss */}
              <div className="pointer-events-none absolute inset-0 rounded-[inherit]
                bg-gradient-to-br from-[rgba(147,172,190,0.10)] via-transparent to-transparent" />

              {/* Tab pill */}
              <div className="absolute -top-[0.3rem] left-1/2 z-10 -translate-x-1/2
                h-[0.35rem] w-[3rem] rounded-full
                bg-gradient-to-r from-[#93ACBE] to-[#5a7e96]
                shadow-[0_2px_8px_rgba(147,172,190,0.45)]" />

              {/* Header */}
              <div className="mb-[0.85rem] flex items-start justify-between gap-3
                border-b border-[rgba(147,172,190,0.18)] pb-[0.75rem]">
                <div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#93ACBE]" />
                    <h1 className="text-[1rem] font-bold uppercase tracking-[0.06em] text-white">
                      List Position
                    </h1>
                  </div>
                  <p className="mt-[0.18rem] text-[0.52rem] font-light uppercase tracking-[0.06em]
                    text-[rgba(184,204,218,0.80)]">
                    Choose where the player list appears
                  </p>
                </div>

                {/* Close button */}
                <button
                  onClick={handleClose}
                  className="flex h-[2.1rem] w-[2.1rem] flex-shrink-0 items-center justify-center
                    rounded-[0.45rem] border border-[rgba(147,172,190,0.35)]
                    bg-[rgba(147,172,190,0.08)] text-[rgba(147,172,190,0.70)]
                    transition-colors duration-150
                    hover:border-[rgba(147,172,190,0.60)] hover:bg-[rgba(147,172,190,0.18)] hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Location grid — 2×2 */}
              <div className="grid grid-cols-2 gap-[0.45rem]">
                {LOCATIONS.map((loc) => {
                  const isActive = loc.id === currentLocation
                  return (
                    <motion.button
                      key={loc.id}
                      onClick={() => handleSelect(loc.id)}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className={`relative flex flex-col items-center justify-center gap-[0.2rem]
                        rounded-[0.45rem] border py-[0.85rem] px-[0.5rem]
                        transition-colors duration-150
                        ${isActive
                          ? 'border-[rgba(147,172,190,0.70)] bg-[rgba(147,172,190,0.22)] text-white'
                          : 'border-[rgba(147,172,190,0.25)] bg-[rgba(147,172,190,0.08)] text-[rgba(184,204,218,0.75)] hover:border-[rgba(147,172,190,0.50)] hover:bg-[rgba(147,172,190,0.15)] hover:text-white'
                        }`}
                    >
                      {/* Active indicator dot */}
                      {isActive && (
                        <span className="absolute right-[0.4rem] top-[0.4rem]
                          h-[0.35rem] w-[0.35rem] rounded-full bg-[#93ACBE]
                          shadow-[0_0_6px_rgba(147,172,190,0.9)]" />
                      )}

                      {/* Mini screen preview */}
                      <LocationPreviewIcon locationId={loc.id} isActive={isActive} />

                      <span className="text-[0.72rem] font-bold uppercase tracking-[0.04em]">
                        {loc.label}
                      </span>
                      <span className="text-[0.52rem] font-light uppercase tracking-[0.06em]
                        text-[rgba(147,172,190,0.70)]">
                        {loc.sub}
                      </span>
                    </motion.button>
                  )
                })}
              </div>

              {/* Footer */}
              <div className="mt-[0.75rem] border-t border-[rgba(147,172,190,0.15)] pt-[0.55rem]
                text-center text-[0.48rem] font-light uppercase tracking-[0.08em]
                text-[rgba(147,172,190,0.55)]">
                Click a position or press ESC to cancel
              </div>
            </div>
          </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
})

// Tiny screen diagram showing where the list sits for each option
function LocationPreviewIcon({ locationId, isActive }) {
  const color = isActive ? 'rgba(147,172,190,0.90)' : 'rgba(147,172,190,0.45)'

  const dotPos = {
    'top-left':     { top: '15%',  left: '12%', right: 'auto', transform: 'none' },
    'top-right':    { top: '15%',  right: '12%', left: 'auto', transform: 'none' },
    'center-left':  { top: '50%',  left: '12%', right: 'auto', transform: 'translateY(-50%)' },
    'center-right': { top: '50%',  right: '12%', left: 'auto', transform: 'translateY(-50%)' },
  }[locationId]

  return (
    <div
      className="relative mb-[0.2rem] rounded-[0.2rem] border border-[rgba(147,172,190,0.25)]"
      style={{ width: '3.2rem', height: '2rem', background: 'rgba(13,26,34,0.80)' }}
    >
      <div
        className="absolute rounded-[0.15rem]"
        style={{
          ...dotPos,
          width: '0.8rem',
          height: '1rem',
          background: color,
          boxShadow: isActive ? `0 0 6px ${color}` : 'none',
        }}
      />
    </div>
  )
}
