import { db } from "../lib/firebase";
import { collection, getDocs } from "firebase/firestore";

/**
 * Test Firebase connection and list collections
 */
export async function testFirebaseConnection() {
  try {
    console.log("🔍 Testing Firebase connection...");
    console.log("📊 Firebase config:", {
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    });

    // Try to read from alerts collection
    const alertsRef = collection(db, "alerts");
    const snapshot = await getDocs(alertsRef);
    
    console.log("✅ Firebase connection successful!");
    console.log(`📊 Found ${snapshot.size} documents in 'alerts' collection`);
    
    snapshot.forEach((doc) => {
      console.log("📄 Document:", doc.id, doc.data());
    });

    return {
      success: true,
      count: snapshot.size,
      data: snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    };
  } catch (error) {
    console.error("❌ Firebase connection error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error"
    };
  }
}
