import type { SubscriptionState } from './schema';

export async function repoGetSubscription(): Promise<SubscriptionState> {
  return { tier: 'free', status: 'active' };
}

export async function repoVerifyReceipt(_receipt: string) {
  return { verified: false, phase: 0 };
}
