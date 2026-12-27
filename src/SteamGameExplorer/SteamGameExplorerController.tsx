import React, { useEffect } from 'react'
import { steamPurchaseHistoryPiped } from '../data/steamPurchaseHistoryPiped'
// import GameForceWebController from './GameForceWebController'
import DataSelectionController from './DataSelectionController'
import { gameDataStore } from './dataStore/gameDataStore'
import PurchaseTimelineController from './PurchaseTimelineController'

export interface SteamDataObj {
  developer: string,
  fullPrice: number,
  game: string,
  genre: string,
  price: number,
  publisher: string,
  purchaseDate: string | Date,
  releaseDate: string | Date,
  steamLink: string
}

export interface FullGameNodeData extends SteamDataObj
 {
  id: string,
  title: string,
  purchaseDate: Date,
  releaseDate: Date,
}

const parseDate = (value: unknown): Date => {
  if (typeof value !== 'string' || value.trim() === '') return new Date(NaN)

  const parts = value.split('/').map(Number)
  if (parts.length !== 3 || parts.some(part => !Number.isFinite(part))) return new Date(NaN)

  const [month, day, year] = parts
  const fullYear = year < 100 ? 2000 + year : year
  const date = new Date(fullYear, month - 1, day)

  return date.getFullYear() === fullYear &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
    ? date
    : new Date(NaN)
}

const SteamGameExplorerController: React.FC = () => {  
  const gameNodeData: FullGameNodeData[] = gameDataStore((state: any) => state.gameNodeData)
  const setGameNodeData: Function = gameDataStore((state: any) => state.setGameNodeData)

  useEffect(() => {
    if(gameNodeData.length === 0) {
      setGameNodeData(steamPurchaseHistoryPiped.map((data: any, index: number) => {
        return {
          ...data,
          game: data.games,
          title: data.games,
          id: `${index}-${data.games}`,
          purchaseDate: parseDate(data.purchsseDate),
          releaseDate: parseDate(data.releaseDate)
        }
      }).filter((data: FullGameNodeData) => !Number.isNaN(data.purchaseDate.getTime())))
    }
  }, [])

  if (gameNodeData.length === 0) {
    return <div>Loading game data</div>
  }

  return (
    <div>
      <DataSelectionController />
      <div style={{width: '100vw', height: '80vh', border: '1px solid black'}}>
        <PurchaseTimelineController />
        {/* <GameForceWebController /> */}
      </div>
    </div>

  )
}

export default SteamGameExplorerController