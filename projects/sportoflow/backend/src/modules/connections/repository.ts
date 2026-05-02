import type { ConnectionProvider, ConnectionSummary } from './schema';

export async function repoListConnections(_userId: string): Promise<ConnectionSummary[]> {
  return [];
}

export async function repoDisconnectProvider(_userId: string, provider: ConnectionProvider) {
  return { provider, disconnected: true };
}
