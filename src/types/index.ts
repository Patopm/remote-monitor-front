export interface Agent {
  id: string;
  hostname: string;
  os: string;
  connected_at: string;
  last_seen: string;
}

export interface Process {
  pid: number;
  name: string;
  cpu: number;
  memory: number;
}
