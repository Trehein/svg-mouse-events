import React from 'react'
import { liveGameStore } from './dataStore/liveGameStore'
import { generateLiveGame, generateRace } from './dataStore/generateData'

const DamnDiceDerbyMiniGameController: React.FC = () => {
      const liveGameState: any[] = liveGameStore((state: any) => state.liveGameState)
      const setLiveGameState: Function = liveGameStore((state: any) => state.setLiveGameState)

        const newLiveGame = generateLiveGame({
            turnTimeMinutes: 2
        })

      const newRace = generateRace({
          name: 'Sample Race',
          raceLength: 6,
          numberOfHorses: 6,
          liveGameId: newLiveGame.id
      })

      console.log(newRace)
      console.log(liveGameState)

    return (
        <div>
            Damn Dice Derby Mini Game Controller
            <div>
                <button
                    onClick={() => {
                        setLiveGameState(newLiveGame)
                    }}
                >
                    To the Races!
                </button>
            </div>
        </div>
    )
}

export default DamnDiceDerbyMiniGameController