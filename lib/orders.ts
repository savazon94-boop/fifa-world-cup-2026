export interface Order {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  dateOfBirth: string;
  orderDate: string;
  packageTicket: string; // Package name or match details
  matchId?: string;
  packageId?: string;
  amount: number;
  paymentMethod: string;
  status: 'pending' | 'accepted' | 'declined';
  idImageData?: string; // Base64 encoded image
  idImageName?: string;
  transactionHash?: string; // For crypto payments
  matchDetails?: {
    team1: string;
    team2: string;
    stage: string;
    venue: string;
    city: string;
    date: string;
    time: string;
  };
}

const STORAGE_KEY = 'fifa_wc_orders';
const VISITOR_KEY = 'fifa_wc_visitors';

// Re-export Firebase functions (which have localStorage fallback)
export {
  saveOrder,
  getOrders,
  updateOrderStatus,
  deleteOrder,
  trackVisitor,
  getVisitors,
  getAllVisitors,
  updateVisitorLastSeen,
  getTotalVisitors,
  getActiveVisitors,
} from './orders-firebase';

// Visitor interface
export interface Visitor {
  id: string;
  timestamp: number;
  lastSeen: number;
}
