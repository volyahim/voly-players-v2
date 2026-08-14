import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import { PlayerList } from './components/PlayerList.jsx'
import { LocationPreview } from './components/LocationPreview.jsx'
import { PositionMenu } from './components/PositionMenu.jsx'
import { useNuiEvent } from './hooks/useNuiEvent.jsx'

function App() {
  const [players, setPlayers]             = useState([])
  const [location, setLocation]           = useState('center-right')
  const [previewCommand, setPreviewCmd]   = useState('')
  // mode controls which background panel is shown
  const [mode, setMode]                   = useState('hidden') // 'hidden' | 'normal' | 'preview'
  const [isVisible, setIsVisible]         = useState(false)
  // position menu is an overlay — independent of mode
  const [positionMenuOpen, setPositionMenuOpen] = useState(false)

  // ── body visibility class ────────────────────────────────────────────────
  useEffect(() => {
    const anyVisible = isVisible || positionMenuOpen
    if (anyVisible) {
      document.body.classList.remove('closing')
      document.body.classList.add('visible')
    } else {
      document.body.classList.remove('visible')
      document.body.classList.add('closing')
      const t = setTimeout(() => document.body.classList.remove('closing'), 360)
      return () => clearTimeout(t)
    }
  }, [isVisible, positionMenuOpen])

  // ── NUI messages from Lua ────────────────────────────────────────────────
  useNuiEvent('OPEN', (data) => {
    setPlayers(data.activePlayers || [])
    setLocation(data.location || 'center-right')
    setMode('normal')
    setIsVisible(true)
  })

  useNuiEvent('PREVIEW', (data) => {
    setPlayers(data.activePlayers || [])
    setPreviewCmd(data.previewCommand || '/playerlistpreview')
    setMode('preview')
    setIsVisible(true)
  })

  useNuiEvent('OPEN_POSITION_MENU', (data) => {
    setLocation(data.currentLocation || 'center-right')
    setPositionMenuOpen(true)
    // Make sure body is visible even if no panel is behind it
    setIsVisible((v) => v)
  })

  useNuiEvent('CLOSE', () => {
    setIsVisible(false)
    setPositionMenuOpen(false)
    setTimeout(() => setMode('hidden'), 360)
  })

  // ── position menu closed from within (ESC / backdrop / selection) ────────
  const handlePositionMenuClose = useCallback(() => {
    setPositionMenuOpen(false)
    // If no background panel is open, hide body too
    if (mode === 'hidden') setIsVisible(false)
  }, [mode])

  return (
    <>
      <AnimatePresence mode="wait">
        {mode === 'normal' && (
          <PlayerList
            key="normal"
            players={players}
            location={location}
            isVisible={isVisible}
          />
        )}
        {mode === 'preview' && (
          <LocationPreview
            key="preview"
            players={players}
            previewCommand={previewCommand}
            isVisible={isVisible}
          />
        )}
      </AnimatePresence>

      {/* PositionMenu overlays on top of anything — preview or standalone */}
      <PositionMenu
        currentLocation={location}
        isVisible={positionMenuOpen}
        onClose={handlePositionMenuClose}
      />
    </>
  )
}

export default App
