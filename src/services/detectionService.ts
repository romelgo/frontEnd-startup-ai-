import * as cocoSsd from "@tensorflow-models/coco-ssd";
import "@tensorflow/tfjs";

export interface Detection {
  class: string;
  score: number;
  bbox: [number, number, number, number]; // [x, y, width, height]
  trackId?: number;
}

export interface TrackedObject {
  id: number;
  class: string;
  lastSeen: number;
  bbox: [number, number, number, number];
  history: Array<{ bbox: [number, number, number, number]; timestamp: number }>;
}

/**
 * Detection Service using COCO-SSD model
 * Note: For production with YOLO v11, this would be replaced with a backend service
 */
class DetectionService {
  private model: cocoSsd.ObjectDetection | null = null;
  private isLoading = false;
  private trackedObjects: Map<number, TrackedObject> = new Map();
  private nextTrackId = 1;
  private readonly IOU_THRESHOLD = 0.3; // Intersection over Union threshold for tracking
  private readonly MAX_FRAMES_MISSING = 30; // Remove track after 30 frames without detection

  /**
   * Initialize the detection model
   */
  async initialize() {
    if (this.model || this.isLoading) return;

    try {
      this.isLoading = true;
      console.log("Loading COCO-SSD model...");
      this.model = await cocoSsd.load();
      console.log("Model loaded successfully");
    } catch (error) {
      console.error("Error loading model:", error);
      throw error;
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * Detect objects in a video frame
   */
  async detect(videoElement: HTMLVideoElement): Promise<Detection[]> {
    if (!this.model) {
      await this.initialize();
    }

    if (!this.model) {
      throw new Error("Model not initialized");
    }

    try {
      const predictions = await this.model.detect(videoElement);
      
      // Filter for relevant objects: person, car, truck, bus, motorcycle, dog, cat, etc.
      const relevantClasses = [
        "person", 
        "car", "truck", "bus", "motorcycle", 
        "dog", "cat", "bird", "horse", "sheep", "cow", "elephant", "bear", "zebra", "giraffe"
      ];

      const filteredDetections = predictions
        .filter(pred => relevantClasses.includes(pred.class))
        .map(pred => ({
          class: pred.class,
          score: pred.score,
          bbox: pred.bbox,
        }));

      // Add tracking IDs
      const trackedDetections = this.updateTracking(filteredDetections);

      return trackedDetections;
    } catch (error) {
      console.error("Error during detection:", error);
      return [];
    }
  }

  /**
   * Update object tracking with simple IOU-based tracking
   */
  private updateTracking(detections: Detection[]): Detection[] {
    const currentTime = Date.now();
    const matchedTracks = new Set<number>();
    const trackedDetections: Detection[] = [];

    // Match detections to existing tracks
    for (const detection of detections) {
      let bestMatch: { trackId: number; iou: number } | null = null;

      // Find best matching track
      for (const [trackId, track] of this.trackedObjects.entries()) {
        if (track.class !== detection.class) continue;
        
        const iou = this.calculateIOU(detection.bbox, track.bbox);
        
        if (iou > this.IOU_THRESHOLD && (!bestMatch || iou > bestMatch.iou)) {
          bestMatch = { trackId, iou };
        }
      }

      if (bestMatch) {
        // Update existing track
        const track = this.trackedObjects.get(bestMatch.trackId)!;
        track.bbox = detection.bbox;
        track.lastSeen = currentTime;
        track.history.push({ bbox: detection.bbox, timestamp: currentTime });
        
        // Keep history limited
        if (track.history.length > 50) {
          track.history.shift();
        }

        matchedTracks.add(bestMatch.trackId);
        trackedDetections.push({ ...detection, trackId: bestMatch.trackId });
      } else {
        // Create new track
        const newTrackId = this.nextTrackId++;
        this.trackedObjects.set(newTrackId, {
          id: newTrackId,
          class: detection.class,
          lastSeen: currentTime,
          bbox: detection.bbox,
          history: [{ bbox: detection.bbox, timestamp: currentTime }],
        });
        trackedDetections.push({ ...detection, trackId: newTrackId });
      }
    }

    // Remove old tracks
    for (const [trackId, track] of this.trackedObjects.entries()) {
      if (currentTime - track.lastSeen > this.MAX_FRAMES_MISSING * 33) { // ~33ms per frame at 30fps
        this.trackedObjects.delete(trackId);
      }
    }

    return trackedDetections;
  }

  /**
   * Calculate Intersection over Union (IOU) between two bounding boxes
   */
  private calculateIOU(bbox1: [number, number, number, number], bbox2: [number, number, number, number]): number {
    const [x1, y1, w1, h1] = bbox1;
    const [x2, y2, w2, h2] = bbox2;

    const xA = Math.max(x1, x2);
    const yA = Math.max(y1, y2);
    const xB = Math.min(x1 + w1, x2 + w2);
    const yB = Math.min(y1 + h1, y2 + h2);

    const intersectionArea = Math.max(0, xB - xA) * Math.max(0, yB - yA);
    const box1Area = w1 * h1;
    const box2Area = w2 * h2;
    const unionArea = box1Area + box2Area - intersectionArea;

    return intersectionArea / unionArea;
  }

  /**
   * Get tracked objects
   */
  getTrackedObjects(): TrackedObject[] {
    return Array.from(this.trackedObjects.values());
  }

  /**
   * Clear all tracks
   */
  clearTracks() {
    this.trackedObjects.clear();
    this.nextTrackId = 1;
  }

  /**
   * Check if model is ready
   */
  isReady(): boolean {
    return this.model !== null;
  }
}

// Singleton instance
export const detectionService = new DetectionService();
