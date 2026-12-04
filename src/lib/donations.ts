export type DonationStatus = 'available' | 'claimed' | 'delivered';

export interface Donation {
  id: string;
  title: string;
  category: string;
  quantity: string;
  location: string;
  status: DonationStatus;
  created_at: string;
}

export const CATEGORIES = [
  'Produce',
  'Bakery',
  'Prepared Meals',
  'Packaged',
  'Dairy',
] as const;

export const STATUSES: DonationStatus[] = ['available', 'claimed', 'delivered'];
