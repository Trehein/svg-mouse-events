import { create } from 'zustand'
import { FullGameNodeData } from '../SteamGameExplorerController'


export const gameDataStore = create((set) => ({
  gameNodeData: [],
  setGameNodeData: (newGameNodeData: FullGameNodeData[]) => set({ gameNodeData: newGameNodeData}),
  forceGraphAnchorNodeKeyField: 'Genre',
  setForceGraphAnchorNodeKeyField: (newForceGraphAnchorNodeKeyField: string) => set({ forceGraphAnchorNodeKeyField: newForceGraphAnchorNodeKeyField})
}))