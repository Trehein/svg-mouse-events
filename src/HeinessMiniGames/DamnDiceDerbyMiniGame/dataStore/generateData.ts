import { LiveGame, GameClockStatus, Player } from "./liveGameStore";

export type GenerateRaceParams = {
    name: string;
    raceLength: number;
    numberOfHorses: number;
    liveGameId: string;
}

export const getRandomInt = (max: number) => {
    return Math.floor(Math.random() * max);
}

export const generateRace = (params: GenerateRaceParams) => {

    const raceId = getRandomInt(1000000).toString()

    return {
        id: raceId,
        liveGameId: params.liveGameId,
        name: params.name,
        raceLength: params.raceLength,
        horses: Array.from({ length: params.numberOfHorses }, (_, index) => ({
            id: getRandomInt(1000000).toString(),
            raceId: raceId,
            name: `Horse ${index + 1}`
        })),
        wagers: [],
        raceMoveCondition: (params: any) => false
    }
}
export type GenerateLiveGameParams = {
  turnTimeMinutes: number,
}

export const generateLiveGame = (params: GenerateLiveGameParams) => {
    const liveGameId = getRandomInt(1000000).toString()
    const newLiveGame: LiveGame  = {
        id: liveGameId,
        players: [],
        turnTimeMinutes: params.turnTimeMinutes,
        gameClockStatus: GameClockStatus.CREATED,
        races: [],
        turnStartTime: new Date()
    }

    return newLiveGame
}

export type GeneratePlayerParams = {
    cashOnHand: number;
    liveGameId: string;
    name?: string;
}

export const generatePlayer = (params: GeneratePlayerParams) => {
    const playerId = getRandomInt(1000000).toString()
    const newPlayer: Player = {
        id: playerId,
        name: params.name ?? `Player ${playerId}`,
        cashOnHand: params.cashOnHand,
        liveGameId: params.liveGameId
    }

    return newPlayer
}