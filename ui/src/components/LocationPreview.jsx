import { memo } from 'react'
import { motion } from 'framer-motion'
import { Users } from 'lucide-react'

const LOCATION_CONFIGS = [
  { name: 'top-left',     posClass: 'top-6 left-6',    transform: 'none',             slideX: '-1.4rem', rotateY:  10 },
  { name: 'top-right',    posClass: 'top-6 right-6',   transform: 'none',             slideX:  '1.4rem', rotateY: -10 },
  { name: 'center-left',  posClass: 'top-1/2 left-6',  transform: 'translateY(-50%)', slideX: '-1.4rem', rotateY:  10 },
  { name: 'center-right', posClass: 'top-1/2 right-6', transform: 'translateY(-50%)', slideX:  '1.4rem', rotateY: -10 },
]

export const LocationPreview = memo(function LocationPreview({ players, previewCommand }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-50">
      {LOCATION_CONFIGS.map((config, index) => {
        const isRight  = config.name.includes('right')
        const rowCols  = isRight ? 'grid-cols-[auto_1fr]' : 'grid-cols-[1fr_auto]'
        const nameAlign = isRight ? 'text-right' : ''
        const idAlign   = isRight ? 'text-left'  : 'text-right'
        const idMinW    = 'min-w-[2.6rem]'

        return (
          <div
            key={config.name}
            className={`fixed ${config.posClass}`}
            style={{ transform: config.transform, perspective: '1200px', transformStyle: 'preserve-3d' }}
          >
            <motion.div
              initial={{ opacity: 0, x: config.slideX, rotateX: 2.5, rotateY: config.rotateY }}
              animate={{ opacity: 1, x: 0,            rotateX: 2.5, rotateY: config.rotateY }}
              transition={{ delay: index * 0.05, duration: 0.2 }}
            >
              {/* Panel shell */}
              <div
                className="relative overflow-visible rounded-[0.6rem]
                  bg-gradient-to-br from-[#1e3040] via-[#162330] to-[#0d1a22]
                  border border-[rgba(147,172,190,0.50)]
                  border-l-[rgba(147,172,190,0.30)] border-r-[rgba(184,204,218,0.65)]
                  shadow-[rgba(0,0,0,0.50)_-10px_8px_32px]"
                style={{ width: '16rem', padding: '0.8rem 0.75rem 0.65rem' }}
              >
                {/* Gloss */}
                <div className="pointer-events-none absolute inset-0 rounded-[inherit]
                  bg-gradient-to-br from-[rgba(147,172,190,0.10)] via-transparent to-transparent" />

                {/* Tab pill */}
                <div className="absolute -top-[0.3rem] left-1/2 z-10 -translate-x-1/2
                  h-[0.35rem] w-[2.5rem] rounded-full
                  bg-gradient-to-r from-[#93ACBE] to-[#5a7e96]
                  shadow-[0_2px_8px_rgba(147,172,190,0.45)]" />

                {/* Header */}
                <div className={`mb-[0.7rem] flex items-start gap-3
                  border-b border-[rgba(147,172,190,0.18)] pb-[0.6rem]
                  ${isRight ? 'flex-row-reverse' : 'justify-between'}`}>

                  {/* Count pill */}
                  <div className="flex h-[1.8rem] min-w-[1.8rem] flex-shrink-0 items-center justify-center
                    rounded-[0.35rem] border border-[rgba(147,172,190,0.45)]
                    bg-[rgba(147,172,190,0.12)] px-[0.5rem]">
                    <span className="text-[0.8rem] font-bold text-[#b8ccda]">{players.length}</span>
                  </div>

                  <div className={isRight ? 'text-right' : ''}>
                    <div className={`flex items-center gap-1.5 ${isRight ? 'flex-row-reverse' : ''}`}>
                      <Users className="h-3.5 w-3.5 text-[#93ACBE]" />
                      <h1 className="text-[0.82rem] font-bold uppercase tracking-[0.06em] text-white">
                        {config.name.replace('-', ' ').toUpperCase()}
                      </h1>
                    </div>
                    <p className="mt-[0.15rem] text-[0.42rem] font-light uppercase tracking-[0.06em]
                      text-[rgba(184,204,218,0.80)]">
                      Location preview
                    </p>
                  </div>
                </div>

                {/* Column headings */}
                <div className={`grid ${rowCols} gap-3 px-[0.15rem] pb-[0.35rem]
                  text-[0.42rem] font-bold uppercase tracking-[0.1em] text-[rgba(147,172,190,0.70)]`}>
                  {isRight ? (
                    <>
                      <span className={`${idMinW} ${idAlign}`}>Server ID</span>
                      <span className={nameAlign}>Player</span>
                    </>
                  ) : (
                    <>
                      <span>Player</span>
                      <span className={`${idMinW} ${idAlign}`}>Server ID</span>
                    </>
                  )}
                </div>

                {/* Player rows */}
                <div
                  className="flex max-h-[7.5rem] flex-col gap-[0.28rem] overflow-y-auto pr-[0.05rem]"
                  style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(147,172,190,0.50) rgba(147,172,190,0.08)' }}
                >
                  {players.length === 0 ? (
                    <div className={`grid ${rowCols} gap-3 rounded-[0.35rem]
                      border border-[rgba(147,172,190,0.25)] bg-[rgba(147,172,190,0.10)]
                      px-[0.55rem] py-[0.45rem]`}>
                      {isRight ? (
                        <>
                          <span className={`${idMinW} ${idAlign} text-[0.58rem] font-bold uppercase text-[#93ACBE]`}>—</span>
                          <span className={`truncate text-[0.62rem] font-bold uppercase tracking-[0.03em] text-white ${nameAlign}`}>No players online</span>
                        </>
                      ) : (
                        <>
                          <span className="truncate text-[0.62rem] font-bold uppercase tracking-[0.03em] text-white">No players online</span>
                          <span className={`${idMinW} ${idAlign} text-[0.58rem] font-bold uppercase text-[#93ACBE]`}>—</span>
                        </>
                      )}
                    </div>
                  ) : (
                    players.map((player) => (
                      <div
                        key={player.id}
                        className={`grid ${rowCols} gap-3 rounded-[0.35rem]
                          border border-[rgba(147,172,190,0.25)] bg-[rgba(147,172,190,0.10)]
                          px-[0.55rem] py-[0.45rem]`}
                      >
                        {isRight ? (
                          <>
                            <span className={`${idMinW} ${idAlign} text-[0.58rem] font-bold uppercase text-[#93ACBE]`}>{player.id}</span>
                            <span className={`truncate text-[0.62rem] font-bold uppercase tracking-[0.03em] text-white ${nameAlign}`}>{player.name}</span>
                          </>
                        ) : (
                          <>
                            <span className="truncate text-[0.62rem] font-bold uppercase tracking-[0.03em] text-white">{player.name}</span>
                            <span className={`${idMinW} ${idAlign} text-[0.58rem] font-bold uppercase text-[#93ACBE]`}>{player.id}</span>
                          </>
                        )}
                      </div>
                    ))
                  )}
                </div>

                {/* Footer */}
                <div className="mt-[0.55rem] border-t border-[rgba(147,172,190,0.15)] pt-[0.5rem]
                  text-center text-[0.42rem] font-light uppercase tracking-[0.08em]
                  text-[rgba(147,172,190,0.55)]">
                  {previewCommand} or INSERT to close
                </div>
              </div>
            </motion.div>
          </div>
        )
      })}
    </div>
  )
})
