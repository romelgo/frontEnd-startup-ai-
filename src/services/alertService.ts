import { db } from "../lib/firebase";
import {
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  getDocs,
  updateDoc,
  doc,
  serverTimestamp,
  where,
  Timestamp,
  onSnapshot
} from "firebase/firestore";

export type AlertType = 
  | "persona_sospechosa" 
  | "vehiculo_no_autorizado" 
  | "movimiento_zona_restringida"
  | "persona_detectada"
  | "vehiculo_detectado"
  | "animal_detectado";

export type AlertSeverity = "low" | "medium" | "high" | "critical";
export type AlertStatus = "open" | "in_progress" | "resolved";

export interface Alert {
  id?: string;
  incidentId: string;
  type: AlertType;
  severity: AlertSeverity;
  status: AlertStatus;
  cameraId: string;
  cameraName: string;
  zone: string;
  description: string;
  detectedObjects: {
    class: string;
    trackId: number;
    confidence: number;
  }[];
  timestamp: Timestamp;
  assignedTo?: string;
  resolvedAt?: Timestamp;
  createdAt: Timestamp;
}

const ALERTS_COLLECTION = "alerts";

/**
 * Create a new alert in Firestore
 */
export async function createAlert(alertData: Omit<Alert, "id" | "createdAt" | "incidentId" | "timestamp">) {
  try {
    // Generate incident ID
    const year = new Date().getFullYear();
    const count = await getAlertsCount();
    const incidentId = `INC-${year}-${String(count + 1).padStart(3, "0")}`;

    const docRef = await addDoc(collection(db, ALERTS_COLLECTION), {
      ...alertData,
      incidentId,
      createdAt: serverTimestamp(),
      timestamp: serverTimestamp(),
    });

    return { id: docRef.id, incidentId };
  } catch (error) {
    console.error("Error creating alert:", error);
    throw error;
  }
}

/**
 * Get all alerts with optional filters
 */
export async function getAlerts(options?: {
  limitCount?: number;
  status?: AlertStatus;
  cameraId?: string;
  severity?: AlertSeverity;
}) {
  try {
    let q = query(
      collection(db, ALERTS_COLLECTION),
      orderBy("timestamp", "desc")
    );

    if (options?.status) {
      q = query(q, where("status", "==", options.status));
    }

    if (options?.cameraId) {
      q = query(q, where("cameraId", "==", options.cameraId));
    }

    if (options?.severity) {
      q = query(q, where("severity", "==", options.severity));
    }

    if (options?.limitCount) {
      q = query(q, limit(options.limitCount));
    }

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Alert[];
  } catch (error) {
    console.error("Error fetching alerts:", error);
    throw error;
  }
}

/**
 * Subscribe to real-time alerts updates
 * Returns an unsubscribe function
 */
export function subscribeToAlerts(
  callback: (alerts: Alert[]) => void,
  options?: {
    limitCount?: number;
    status?: AlertStatus;
    cameraId?: string;
    severity?: AlertSeverity;
  }
) {
  try {
    let q = query(
      collection(db, ALERTS_COLLECTION),
      orderBy("timestamp", "desc")
    );

    if (options?.status) {
      q = query(q, where("status", "==", options.status));
    }

    if (options?.cameraId) {
      q = query(q, where("cameraId", "==", options.cameraId));
    }

    if (options?.severity) {
      q = query(q, where("severity", "==", options.severity));
    }

    if (options?.limitCount) {
      q = query(q, limit(options.limitCount));
    }

    // Subscribe to real-time updates
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const alerts = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        })) as Alert[];
        callback(alerts);
      },
      (error) => {
        console.error("Error in alerts subscription:", error);
      }
    );

    return unsubscribe;
  } catch (error) {
    console.error("Error setting up alerts subscription:", error);
    throw error;
  }
}

/**
 * Update alert status
 */
export async function updateAlertStatus(
  alertId: string,
  status: AlertStatus,
  assignedTo?: string
) {
  try {
    const alertRef = doc(db, ALERTS_COLLECTION, alertId);
    const updateData: any = { status };

    if (assignedTo) {
      updateData.assignedTo = assignedTo;
    }

    if (status === "resolved") {
      updateData.resolvedAt = serverTimestamp();
    }

    await updateDoc(alertRef, updateData);
  } catch (error) {
    console.error("Error updating alert:", error);
    throw error;
  }
}

/**
 * Get total alerts count for incident ID generation
 */
async function getAlertsCount() {
  try {
    const snapshot = await getDocs(collection(db, ALERTS_COLLECTION));
    return snapshot.size;
  } catch (error) {
    console.error("Error getting alerts count:", error);
    return 0;
  }
}

/**
 * Get alerts statistics
 */
export async function getAlertsStats() {
  try {
    const allAlerts = await getAlerts();
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const todayAlerts = allAlerts.filter(alert => {
      const alertDate = alert.timestamp?.toDate();
      return alertDate && alertDate >= today;
    });

    return {
      total: allAlerts.length,
      today: todayAlerts.length,
      open: allAlerts.filter(a => a.status === "open").length,
      inProgress: allAlerts.filter(a => a.status === "in_progress").length,
      resolved: allAlerts.filter(a => a.status === "resolved").length,
      critical: allAlerts.filter(a => a.severity === "critical").length,
      high: allAlerts.filter(a => a.severity === "high").length,
    };
  } catch (error) {
    console.error("Error getting alerts stats:", error);
    return {
      total: 0,
      today: 0,
      open: 0,
      inProgress: 0,
      resolved: 0,
      critical: 0,
      high: 0,
    };
  }
}
