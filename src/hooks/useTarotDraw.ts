import { useCallback, useState } from 'react'
import type { DailyTarotCard } from '../types'

export function useTarotDraw(cards: DailyTarotCard[]) {
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null)
  const [isShuffling, setIsShuffling] = useState(false)

  const selectedCard =
    selectedCardId ? cards.find((card) => card.id === selectedCardId) ?? null : null

  const drawCard = useCallback(() => {
    setIsShuffling(true)

    window.setTimeout(() => {
      setSelectedCardId((previousId) => {
        const candidates = cards.filter((card) => card.id !== previousId)
        const pool = candidates.length > 0 ? candidates : cards
        const nextIndex = Math.floor(Math.random() * pool.length)
        return pool[nextIndex]?.id ?? null
      })
      setIsShuffling(false)
    }, 150)
  }, [cards])

  const resetCard = useCallback(() => {
    setSelectedCardId(null)
  }, [])

  return {
    selectedCard,
    isShuffling,
    drawCard,
    resetCard,
  }
}
