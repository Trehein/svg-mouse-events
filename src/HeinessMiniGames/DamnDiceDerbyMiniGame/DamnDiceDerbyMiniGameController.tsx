import React from 'react'
import { liveGameStore } from './dataStore/liveGameStore'

const DamnDiceDerbyMiniGameController: React.FC = () => {
      const liveGameState: any[] = liveGameStore((state: any) => state.liveGameState)
      const setLiveGameState: Function = liveGameStore((state: any) => state.setLiveGameState)

      console.log(liveGameState)

    return (
        <div>
            Damn Dice Derby Mini Game Controller
        </div>
    )
}

export default DamnDiceDerbyMiniGameController