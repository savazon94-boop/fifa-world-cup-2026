import { 
  collection, 
  addDoc, 
  setDoc,
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy,
  Timestamp,
  Firestore
} from 'firebase/firestore';
import { db } from './firebase';
import { Order, Visitor } from './orders';

const ORDERS_COLLECTION = 'orders';
const VISITORS_COLLECTION = 'visitors';

// Helper to check if Firebase is initialized
const checkFirebase = (): boolean => {
  if (typeof window === 'undefined' || !db) {
    console.warn('Firebase not initialized. Using localStorage fallback.');
    return false;
  }
  return true;
};

// Order Management with Firebase
export const saveOrder = async (order: Order): Promise<void> => {
  if (!checkFirebase()) {
    // Fallback to localStorage
    const orders = getOrdersLocalStorage();
    orders.push(order);
    localStorage.setItem('fifa_wc_orders', JSON.stringify(orders));
    return;
  }

  try {
    if (!db) throw new Error('Firebase not initialized');
    // Use order.id as the document ID for consistency across devices
    const orderRef = doc(db, ORDERS_COLLECTION, order.id);
    
    // Convert orderDate to Timestamp for proper Firestore querying
    const orderDateTimestamp = order.orderDate 
      ? Timestamp.fromDate(new Date(order.orderDate))
      : Timestamp.now();
    
    // Remove undefined values (Firebase doesn't allow undefined fields)
    const firebaseOrder: any = {
      id: order.id,
      email: order.email,
      fullName: order.fullName,
      phone: order.phone,
      dateOfBirth: order.dateOfBirth,
      orderDate: orderDateTimestamp, // Convert to Timestamp
      packageTicket: order.packageTicket,
      amount: order.amount,
      paymentMethod: order.paymentMethod,
      status: order.status,
      createdAt: Timestamp.now(),
    };
    
    // Only add optional fields if they exist (not undefined)
    if (order.matchId) firebaseOrder.matchId = order.matchId;
    if (order.packageId) firebaseOrder.packageId = order.packageId;
    if (order.idImageData) firebaseOrder.idImageData = order.idImageData;
    if (order.idImageName) firebaseOrder.idImageName = order.idImageName;
    if (order.transactionHash) firebaseOrder.transactionHash = order.transactionHash;
    if (order.matchDetails) firebaseOrder.matchDetails = order.matchDetails;
    
    await setDoc(orderRef, firebaseOrder, { merge: false }); // Don't merge - overwrite if exists
  } catch (error) {
    console.error('Error saving order to Firebase:', error);
    // Fallback to localStorage
    const orders = getOrdersLocalStorage();
    orders.push(order);
    localStorage.setItem('fifa_wc_orders', JSON.stringify(orders));
  }
};

export const getOrders = async (): Promise<Order[]> => {
  if (!checkFirebase()) {
    return getOrdersLocalStorage();
  }

  try {
    if (!db) throw new Error('Firebase not initialized');
    const ordersRef = collection(db, ORDERS_COLLECTION);
    // Order by createdAt (which is always a Timestamp) instead of orderDate
    const q = query(ordersRef, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    const orders: Order[] = [];
    querySnapshot.forEach((docSnapshot) => {
      const data = docSnapshot.data();
      // Use the stored order.id if it exists, otherwise use Firebase document ID
      const orderId = data.id || docSnapshot.id;
      
      // Convert Timestamp back to ISO string for orderDate
      let orderDateStr: string;
      if (data.orderDate && typeof data.orderDate.toDate === 'function') {
        // Firestore Timestamp object
        orderDateStr = data.orderDate.toDate().toISOString();
      } else if (data.orderDate && typeof data.orderDate.toMillis === 'function') {
        // Timestamp with toMillis method
        orderDateStr = new Date(data.orderDate.toMillis()).toISOString();
      } else if (typeof data.orderDate === 'string') {
        // Already a string
        orderDateStr = data.orderDate;
      } else {
        // Fallback to current date
        orderDateStr = new Date().toISOString();
      }
      
      orders.push({
        ...data,
        id: orderId,
        orderDate: orderDateStr, // Convert back to ISO string
      } as Order);
    });
    
    return orders;
  } catch (error) {
    console.error('Error getting orders from Firebase:', error);
    return getOrdersLocalStorage();
  }
};

export const updateOrderStatus = async (orderId: string, status: 'accepted' | 'declined'): Promise<void> => {
  if (!checkFirebase()) {
    // Fallback to localStorage
    const orders = getOrdersLocalStorage();
    const orderIndex = orders.findIndex(o => o.id === orderId);
    if (orderIndex !== -1) {
      orders[orderIndex].status = status;
      localStorage.setItem('fifa_wc_orders', JSON.stringify(orders));
    }
    return;
  }

  try {
    if (!db) throw new Error('Firebase not initialized');
    const orderRef = doc(db, ORDERS_COLLECTION, orderId);
    await updateDoc(orderRef, {
      status: status,
      updatedAt: Timestamp.now(),
    });
  } catch (error) {
    console.error('Error updating order status in Firebase:', error);
    // Fallback to localStorage
    const orders = getOrdersLocalStorage();
    const orderIndex = orders.findIndex(o => o.id === orderId);
    if (orderIndex !== -1) {
      orders[orderIndex].status = status;
      localStorage.setItem('fifa_wc_orders', JSON.stringify(orders));
    }
  }
};

export const deleteOrder = async (orderId: string): Promise<void> => {
  if (!checkFirebase()) {
    // Fallback to localStorage
    const orders = getOrdersLocalStorage();
    const filtered = orders.filter(o => o.id !== orderId);
    localStorage.setItem('fifa_wc_orders', JSON.stringify(filtered));
    return;
  }

  try {
    if (!db) throw new Error('Firebase not initialized');
    const orderRef = doc(db, ORDERS_COLLECTION, orderId);
    await deleteDoc(orderRef);
  } catch (error) {
    console.error('Error deleting order from Firebase:', error);
    // Fallback to localStorage
    const orders = getOrdersLocalStorage();
    const filtered = orders.filter(o => o.id !== orderId);
    localStorage.setItem('fifa_wc_orders', JSON.stringify(filtered));
  }
};

// Visitor Tracking with Firebase
export const trackVisitor = async (): Promise<string> => {
  if (typeof window === 'undefined') return '';
  
  // Check if visitor ID exists in sessionStorage
  let visitorId = sessionStorage.getItem('visitor_id');
  
  if (!visitorId) {
    // Generate new visitor ID
    visitorId = `visitor_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    sessionStorage.setItem('visitor_id', visitorId);
    
    // Add to visitors in Firebase
    if (checkFirebase() && db) {
      try {
        await addDoc(collection(db, VISITORS_COLLECTION), {
          id: visitorId,
          timestamp: Timestamp.now(),
          lastSeen: Timestamp.now(),
        });
      } catch (error) {
        console.error('Error tracking visitor in Firebase:', error);
      }
    }
  } else {
    // Update last seen
    await updateVisitorLastSeen(visitorId);
  }
  
  return visitorId;
};

export const getVisitors = async (): Promise<Visitor[]> => {
  if (!checkFirebase()) {
    return getVisitorsLocalStorage();
  }

  try {
    if (!db) throw new Error('Firebase not initialized');
    const visitorsRef = collection(db, VISITORS_COLLECTION);
    const querySnapshot = await getDocs(visitorsRef);
    
    const visitors: Visitor[] = [];
    const thirtyMinutesAgo = Date.now() - (30 * 60 * 1000);
    
    querySnapshot.forEach((docSnapshot) => {
      const data = docSnapshot.data();
      const visitor: Visitor = {
        id: data.id,
        timestamp: data.timestamp?.toMillis() || data.timestamp,
        lastSeen: data.lastSeen?.toMillis() || data.lastSeen,
      };
      
      // Filter active visitors (last 30 minutes)
      if (visitor.lastSeen > thirtyMinutesAgo) {
        visitors.push(visitor);
      }
    });
    
    return visitors;
  } catch (error) {
    console.error('Error getting visitors from Firebase:', error);
    return getVisitorsLocalStorage();
  }
};

export const getAllVisitors = async (): Promise<Visitor[]> => {
  if (!checkFirebase()) {
    return getVisitorsLocalStorage();
  }

  try {
    if (!db) throw new Error('Firebase not initialized');
    const visitorsRef = collection(db, VISITORS_COLLECTION);
    const querySnapshot = await getDocs(visitorsRef);
    
    const visitors: Visitor[] = [];
    querySnapshot.forEach((docSnapshot) => {
      const data = docSnapshot.data();
      visitors.push({
        id: data.id,
        timestamp: data.timestamp?.toMillis() || data.timestamp,
        lastSeen: data.lastSeen?.toMillis() || data.lastSeen,
      });
    });
    
    return visitors;
  } catch (error) {
    console.error('Error getting all visitors from Firebase:', error);
    return getVisitorsLocalStorage();
  }
};

export const updateVisitorLastSeen = async (visitorId: string): Promise<void> => {
  if (!checkFirebase()) {
    // Fallback to localStorage
    const visitors = getVisitorsLocalStorage();
    const visitorIndex = visitors.findIndex(v => v.id === visitorId);
    if (visitorIndex !== -1) {
      visitors[visitorIndex].lastSeen = Date.now();
      localStorage.setItem('fifa_wc_visitors', JSON.stringify(visitors));
    } else {
      visitors.push({
        id: visitorId,
        timestamp: Date.now(),
        lastSeen: Date.now(),
      });
      localStorage.setItem('fifa_wc_visitors', JSON.stringify(visitors));
    }
    return;
  }

  try {
    if (!db) throw new Error('Firebase not initialized');
    // Find visitor document by id field
    const visitorsRef = collection(db, VISITORS_COLLECTION);
    const querySnapshot = await getDocs(visitorsRef);
    
    let visitorDocId: string | null = null;
    querySnapshot.forEach((docSnapshot) => {
      if (docSnapshot.data().id === visitorId) {
        visitorDocId = docSnapshot.id;
      }
    });
    
    if (visitorDocId && db) {
      const visitorRef = doc(db, VISITORS_COLLECTION, visitorDocId);
      await updateDoc(visitorRef, {
        lastSeen: Timestamp.now(),
      });
    } else if (db) {
      // Visitor not found, create new
      await addDoc(collection(db, VISITORS_COLLECTION), {
        id: visitorId,
        timestamp: Timestamp.now(),
        lastSeen: Timestamp.now(),
      });
    }
  } catch (error) {
    console.error('Error updating visitor in Firebase:', error);
  }
};

export const getTotalVisitors = async (): Promise<number> => {
  const visitors = await getAllVisitors();
  return visitors.length;
};

export const getActiveVisitors = async (): Promise<number> => {
  const visitors = await getVisitors();
  return visitors.length;
};

// LocalStorage fallback functions
const getOrdersLocalStorage = (): Order[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('fifa_wc_orders');
  return data ? JSON.parse(data) : [];
};

const getVisitorsLocalStorage = (): Visitor[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('fifa_wc_visitors');
  return data ? JSON.parse(data) : [];
};
