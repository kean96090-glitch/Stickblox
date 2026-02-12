export enum GameState {
  AUTH = 'AUTH',
  LOBBY = 'LOBBY',
  LOADING = 'LOADING',
  IN_GAME = 'IN_GAME'
}

export interface User {
  id: string;
  username: string;
}

export interface GameContextType {
  currentGameState: GameState;
  setCurrentGameState: (state: GameState) => void;
  joinGame: (gameId: string) => Promise<void>;
  leaveGame: () => void;
  loadingMessage: string | null;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string) => Promise<void>;
  signup: (username: string) => Promise<void>;
  logout: () => void;
}