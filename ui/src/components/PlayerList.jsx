import { memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Users } from 'lucide-react'

const VALID_LOCATIONS = ['center-right', 'center-left', 'top-right', 'top-left']

const LOCATION_STYLES = {
  'center-right': { slideX: '1.4rem',  rotateY: -10 },
  'center-left':  { slideX: '-1.4rem', rotateY:  10 },
  'top-right':    { slideX: '1.4rem',  rotateY: -10 },
  'top-left':     { slideX: '-1.4rem', rotateY:  10 },
}

export const PlayerList = memo(function PlayerList({ players, location, isVisible }) {
  const loc   = VALID_LOCATIONS.includes(location) ? location : 'center-right'
  const style = LOCATION_STYLES[loc]
  const isLeft = loc.includes('left')
  const isTop  = loc.includes('top')

  return (
    <div
      className={`fixed z-50
        ${isTop ? 'top-6' : 'top-1/2'}
        ${isLeft ? 'left-6' : 'right-6'}
        ${!isTop ? '-translate-y-1/2' : ''}`}
      style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
    >
      <motion.div
        initial={{ opacity: 0, x: style.slideX, rotateX: 2.5, rotateY: style.rotateY }}
        animate={{ opacity: isVisible ? 1 : 0, x: 0, rotateX: 2.5, rotateY: style.rotateY }}
        transition={{
          default: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.32 },
        }}
      >
        {/* Panel shell */}
        <div
          className="relative overflow-visible rounded-[0.6rem]
            bg-gradient-to-br from-[#1e3040] via-[#162330] to-[#0d1a22]
            border border-[rgba(147,172,190,0.50)]
            border-l-[rgba(147,172,190,0.30)] border-r-[rgba(184,204,218,0.65)]
            shadow-[rgba(0,0,0,0.50)_-10px_8px_32px]"
          style={{ width: '18.5rem', padding: '1rem 0.9rem 0.75rem' }}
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
                <Users className="h-4 w-4 text-[#93ACBE]" />
                <h1 className="text-[1rem] font-bold uppercase tracking-[0.06em] text-white">
                  Player List
                </h1>
              </div>
              <p className="mt-[0.18rem] text-[0.52rem] font-light uppercase tracking-[0.06em]
                text-[rgba(184,204,218,0.80)]">
                Active server players
              </p>
            </div>

            {/* Count pill */}
            <div className="flex h-[2.1rem] min-w-[2.1rem] flex-shrink-0 items-center justify-center
              rounded-[0.45rem] border border-[rgba(147,172,190,0.45)]
              bg-[rgba(147,172,190,0.12)] px-[0.6rem]">
              <span className="text-[0.95rem] font-bold text-[#b8ccda]">{players.length}</span>
            </div>
          </div>

          {/* Column heading */}
          <div className="px-[0.15rem] pb-[0.45rem]
            text-center text-[0.5rem] font-bold uppercase tracking-[0.1em]
            text-[rgba(147,172,190,0.70)]">
            Players
          </div>

          {/* Player rows */}
          <div
            className="flex max-h-[20rem] flex-col gap-[0.32rem] overflow-y-auto"
            style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(147,172,190,0.50) rgba(147,172,190,0.08)' }}
          >
            <AnimatePresence mode="popLayout">
              {players.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-[0.4rem] border border-[rgba(147,172,190,0.25)]
                    bg-[rgba(147,172,190,0.10)] px-[0.7rem] py-[0.6rem]
                    text-center text-[0.74rem] font-bold uppercase
                    tracking-[0.03em] text-white"
                >
                  No players online
                </motion.div>
              ) : (
                players.map((player, index) => (
                  <motion.div
                    key={player.id}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.3, delay: Math.min(index * 0.02, 0.2) }}
                    className="rounded-[0.4rem] border border-[rgba(147,172,190,0.25)]
                      bg-[rgba(147,172,190,0.10)] px-[0.7rem] py-[0.6rem]
                      text-center text-[0.74rem] font-bold uppercase
                      tracking-[0.03em] text-white"
                  >
                    {player.name}
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div className="mt-[0.65rem] border-t border-[rgba(147,172,190,0.15)] pt-[0.55rem]
            text-center text-[0.48rem] font-light uppercase tracking-[0.08em]
            text-[rgba(147,172,190,0.55)]">
            INSERT to close
          </div>
        </div>
      </motion.div>
    </div>
  )
})
