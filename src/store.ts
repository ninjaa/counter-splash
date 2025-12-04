import { create } from 'zustand'

interface GameState {
  water: number
  maxWater: number
  balloons: number
  score: number
  decreaseWater: (amount: number) => void
  useBalloon: () => boolean
  addScore: (points: number) => void
  refill: () => void
}

export const useGameStore = create<GameState>((set, get) => ({
  water: 100,
  maxWater: 100,
  balloons: 5,
  score: 0,
  decreaseWater: (amount) => set((state) => ({ water: Math.max(0, state.water - amount) })),
  useBalloon: () => {
    const { balloons } = get()
    if (balloons > 0) {
      set((state) => ({ balloons: state.balloons - 1 }))
      return true
    }
    return false
  },
  addScore: (points) => set((state) => ({ score: state.score + points })),
  refill: () => set({ water: 100, balloons: 5 })
}))
