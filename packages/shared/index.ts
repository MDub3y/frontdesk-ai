export type Role = 'user' | 'assistant' | 'system';

export interface AudioConfig {
  sampleRate: 16000;
  encoding: 'pcm_s16le';
  channels: 1;
}

// EVENTS: Frontend <-> Node Gateway

// Messages SENT by the Client (React)
export type ClientEvent =
  | { type: 'session:init'; payload: { userId: string; config?: AudioConfig; }; }
  | { type: 'audio:chunk'; payload: string; }
  | { type: 'control:interrupt'; payload: {}; };

// Messages RECEIVED by the Client (React)
export type ServerEvent =
  | { type: 'session:created'; payload: { sessionId: string; }; }
  | { type: 'audio:chunk'; payload: string; }
  | { type: 'transcript:partial'; payload: { text: string; role: Role; }; }
  | { type: 'transcript:final'; payload: { text: string; role: Role; confidence?: number; }; }
  | { type: 'agent:state'; payload: { state: 'listening' | 'thinking' | 'speaking'; }; };

// EVENTS: Node Gateway <-> Python AI (Redis)
export interface RedisPayload {
  sessionId: string;
  type: 'audio' | 'text' | 'control';
  data: string;
  timestamp: number;
}