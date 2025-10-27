import { db } from "../lib/firebase";
import {
  collection,
  query,
  orderBy,
  limit,
  getDocs,
  where,
  Timestamp,
  onSnapshot
} from "firebase/firestore";
import { getStorage, ref, getDownloadURL } from "firebase/storage";

export interface Clip {
  id: string;
  camera_id: string;
  track_id: number;
  detection_type: string;
  confidence: number;
  duration: number;
  severity: "low" | "medium" | "high";
  download_url: string;
  filename: string;
  timestamp: Timestamp | string;
  viewed: boolean;
  createdAt?: Timestamp;
}

const CLIPS_COLLECTION = "clips";

/**
 * Get proper download URL from Firebase Storage
 */
export async function getClipDownloadURL(storagePath: string): Promise<string> {
  try {
    const storage = getStorage();
    const videoRef = ref(storage, storagePath);
    const url = await getDownloadURL(videoRef);
    return url;
  } catch (error) {
    console.error("Error getting download URL:", error);
    throw error;
  }
}

/**
 * Get all clips with optional filters
 */
export async function getClips(options?: {
  limitCount?: number;
  camera_id?: string;
  severity?: string;
  start_date?: string;
}) {
  try {
    let q = query(
      collection(db, CLIPS_COLLECTION),
      orderBy("timestamp", "desc")
    );

    if (options?.camera_id) {
      q = query(q, where("camera_id", "==", options.camera_id));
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
    })) as Clip[];
  } catch (error) {
    console.error("Error fetching clips:", error);
    throw error;
  }
}

/**
 * Subscribe to real-time clips updates
 */
export function subscribeToClips(
  callback: (clips: Clip[]) => void,
  options?: {
    limitCount?: number;
    camera_id?: string;
    severity?: string;
  }
) {
  try {
    let q = query(
      collection(db, CLIPS_COLLECTION),
      orderBy("timestamp", "desc")
    );

    if (options?.camera_id) {
      q = query(q, where("camera_id", "==", options.camera_id));
    }

    if (options?.severity) {
      q = query(q, where("severity", "==", options.severity));
    }

    if (options?.limitCount) {
      q = query(q, limit(options.limitCount));
    }

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const clips = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        })) as Clip[];
        callback(clips);
      },
      (error) => {
        console.error("Error in clips subscription:", error);
      }
    );

    return unsubscribe;
  } catch (error) {
    console.error("Error setting up clips subscription:", error);
    throw error;
  }
}
