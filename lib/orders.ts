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

// Order Management
export const saveOrder = (order: Order): void => {
  if (typeof window === 'undefined') return;
  
  const orders = getOrders();
  orders.push(order);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
};

export const getOrders = (): Order[] => {
  if (typeof window === 'undefined') return [];
  
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const updateOrderStatus = (orderId: string, status: 'accepted' | 'declined'): void => {
  if (typeof window === 'undefined') return;
  
  const orders = getOrders();
  const orderIndex = orders.findIndex(o => o.id === orderId);
  if (orderIndex !== -1) {
    orders[orderIndex].status = status;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  }
};

export const deleteOrder = (orderId: string): void => {
  if (typeof window === 'undefined') return;
  
  const orders = getOrders();
  const filtered = orders.filter(o => o.id !== orderId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

// Visitor Tracking
export interface Visitor {
  id: string;
  timestamp: number;
  lastSeen: number;
}

export const trackVisitor = (): string => {
  if (typeof window === 'undefined') return '';
  
  // Check if visitor ID exists in sessionStorage
  let visitorId = sessionStorage.getItem('visitor_id');
  
  if (!visitorId) {
    // Generate new visitor ID
    visitorId = `visitor_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    sessionStorage.setItem('visitor_id', visitorId);
    
    // Add to visitors list
    const visitors = getVisitors();
    visitors.push({
      id: visitorId,
      timestamp: Date.now(),
      lastSeen: Date.now(),
    });
    localStorage.setItem(VISITOR_KEY, JSON.stringify(visitors));
  } else {
    // Update last seen
    updateVisitorLastSeen(visitorId);
  }
  
  return visitorId;
};

export const getVisitors = (): Visitor[] => {
  if (typeof window === 'undefined') return [];
  
  const data = localStorage.getItem(VISITOR_KEY);
  if (!data) return [];
  
  const visitors: Visitor[] = JSON.parse(data);
  // Filter out visitors who haven't been seen in the last 30 minutes (not active)
  const thirtyMinutesAgo = Date.now() - (30 * 60 * 1000);
  return visitors.filter(v => v.lastSeen > thirtyMinutesAgo);
};

export const getAllVisitors = (): Visitor[] => {
  if (typeof window === 'undefined') return [];
  
  const data = localStorage.getItem(VISITOR_KEY);
  return data ? JSON.parse(data) : [];
};

export const updateVisitorLastSeen = (visitorId: string): void => {
  if (typeof window === 'undefined') return;
  
  const visitors = getAllVisitors();
  const visitorIndex = visitors.findIndex(v => v.id === visitorId);
  if (visitorIndex !== -1) {
    visitors[visitorIndex].lastSeen = Date.now();
    localStorage.setItem(VISITOR_KEY, JSON.stringify(visitors));
  } else {
    // If visitor doesn't exist, add them
    visitors.push({
      id: visitorId,
      timestamp: Date.now(),
      lastSeen: Date.now(),
    });
    localStorage.setItem(VISITOR_KEY, JSON.stringify(visitors));
  }
};

export const getTotalVisitors = (): number => {
  if (typeof window === 'undefined') return 0;
  return getAllVisitors().length;
};

export const getActiveVisitors = (): number => {
  if (typeof window === 'undefined') return 0;
  return getVisitors().length;
};
