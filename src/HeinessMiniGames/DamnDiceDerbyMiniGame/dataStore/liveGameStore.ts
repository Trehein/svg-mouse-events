import { create } from 'zustand'

export enum GameClockStatus {
  CREATED = 'Created',
  IN_PROGRESS = 'In Progress',
  PAUSED = 'Paused',
  FINISHED = 'Finished'
}

export type Player = {
  id: string;
  name: string;
  cashOnHand: number;
  liveGameId: string;
};

export type Horse = {
  id: string;
  raceId: string;
  name: string;
}; 

export type Wager = {
  playerId: string;
  horseId: string;
  raceId: string;
  amountWagered: number;  
};

export type Race = {
  id: string;
  liveGameId: string;
  name: string;
  raceLength: number;
  horses: Horse[];
  wagers: Wager[];
  raceMoveCondition: (params: any) => boolean;
};

export interface LiveGame {
  id: string;
  gameClockStatus: GameClockStatus;
  players: Player[];
  races: Race[];
  turnTimeMinutes: number;
  turnStartTime: Date;

}

interface LiveGameState {
  liveGameState: LiveGame;
  setLiveGameState: (newLiveGameState: LiveGame) => void;
  resetLiveGameState: () => void;
}

export const defaultLiveGameState: LiveGame = { 
  id: '', 
  gameClockStatus: GameClockStatus.CREATED, 
  players: [], 
  races: [],
  turnTimeMinutes: 2, 
  turnStartTime: new Date() 
};

export const liveGameStore = create<LiveGameState>((set) => ({
  liveGameState: defaultLiveGameState,
  setLiveGameState: (newLiveGameState) => set({ liveGameState: newLiveGameState }),
  resetLiveGameState: () => set({ liveGameState: defaultLiveGameState }),
}));