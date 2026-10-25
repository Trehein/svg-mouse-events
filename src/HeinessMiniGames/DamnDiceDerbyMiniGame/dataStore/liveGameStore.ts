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
  name: string;
  horses: Horse[];
  wagers: Wager[];
};


export interface LiveGame {
  id: string;
  gameClockStatus: GameClockStatus;
  players: Player[];
  turnTimeMinutes: number;
  turnStartTime: Date;

}

interface LiveGameState {
  liveGameState: LiveGame;
  setLiveGameState: (newLiveGameState: LiveGame) => void;
  resetLiveGameState: () => void;
}

export const defaultLiveGameState: LiveGame = { id: '', gameClockStatus: GameClockStatus.CREATED, players: [], turnTimeMinutes: 2, turnStartTime: new Date() };

export const liveGameStore = create<LiveGameState>((set) => ({
  liveGameState: defaultLiveGameState,
  setLiveGameState: (newLiveGameState) => set({ liveGameState: newLiveGameState }),
  resetLiveGameState: () => set({ liveGameState: defaultLiveGameState }),
}));