export interface SubscriptionState {
  tier: 'free' | 'premium' | 'sponsored';
  status: 'active' | 'cancelled' | 'expired' | 'trial';
}
