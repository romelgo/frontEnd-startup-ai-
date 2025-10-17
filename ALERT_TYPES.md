# Alert Types Reference

This document describes all alert types in the SecureView AI system and how they are triggered.

## Alert Types

### 1. Persona Sospechosa (Suspicious Person)
- **Trigger**: When a person is detected in the camera view
- **Severity**: High
- **Description**: "Persona detectada en [Zone] (Track ID: [ID])"
- **Detected Class**: `person`
- **Use Case**: Monitor unauthorized access, track people in restricted areas

### 2. Vehículo No Autorizado (Unauthorized Vehicle)
- **Trigger**: When a vehicle is detected (car, truck, bus, motorcycle)
- **Severity**: Medium
- **Description**: "Vehículo [type] detectado en [Zone] (Track ID: [ID])"
- **Detected Classes**: `car`, `truck`, `bus`, `motorcycle`
- **Use Case**: Monitor parking areas, detect unauthorized vehicles

### 3. Movimiento en Zona Restringida (Movement in Restricted Zone)
- **Trigger**: Currently not implemented (placeholder for future)
- **Severity**: Critical
- **Description**: "Movimiento detectado en zona restringida [Zone]"
- **Use Case**: High-security areas, after-hours monitoring

### 4. Animal Detectado (Animal Detected)
- **Trigger**: When an animal is detected
- **Severity**: Low
- **Description**: "Animal ([type]) detectado en [Zone] (Track ID: [ID])"
- **Detected Classes**: `dog`, `cat`, `bird`, `horse`, `sheep`, `cow`, `elephant`, `bear`, `zebra`, `giraffe`
- **Use Case**: Wildlife monitoring, pet detection, farm security

### 5. Persona Detectada (Person Detected)
- **Trigger**: Generic person detection (can be used for counting)
- **Severity**: Medium
- **Description**: "Persona detectada en [Zone]"
- **Detected Class**: `person`
- **Use Case**: People counting, occupancy monitoring

### 6. Vehículo Detectado (Vehicle Detected)
- **Trigger**: Generic vehicle detection
- **Severity**: Low
- **Description**: "Vehículo detectado en [Zone]"
- **Detected Classes**: Any vehicle type
- **Use Case**: Traffic monitoring, parking occupancy

## Severity Levels

### Critical
- **Color**: Red
- **Priority**: Immediate attention required
- **Examples**: Intrusion attempts, movement in restricted zones
- **Response Time**: < 1 minute

### High
- **Color**: Orange
- **Priority**: Urgent attention needed
- **Examples**: Suspicious persons, unauthorized access
- **Response Time**: < 5 minutes

### Medium
- **Color**: Yellow
- **Priority**: Should be reviewed
- **Examples**: Vehicles in monitored areas, general person detection
- **Response Time**: < 15 minutes

### Low
- **Color**: Blue
- **Priority**: Informational
- **Examples**: Animal detection, routine monitoring
- **Response Time**: Can be reviewed later

## Alert Status

### Open
- **Color**: Red badge
- **Meaning**: New alert, not yet addressed
- **Action Required**: Assign and investigate

### In Progress
- **Color**: Blue badge
- **Meaning**: Alert is being investigated
- **Action Required**: Continue investigation, update as needed

### Resolved
- **Color**: Green badge
- **Meaning**: Alert has been addressed and closed
- **Action Required**: None, archived for records

## Customizing Alert Rules

### Location
Edit `src/components/camera/CameraFeed.tsx` in the `checkAlertConditions` function.

### Example: Add Custom Alert Type

```typescript
// Add to AlertType in src/services/alertService.ts
export type AlertType = 
  | "persona_sospechosa" 
  | "vehiculo_no_autorizado" 
  | "movimiento_zona_restringida"
  | "persona_detectada"
  | "vehiculo_detectado"
  | "animal_detectado"
  | "custom_alert_type"; // Add your custom type

// Add detection logic in CameraFeed.tsx
if (detection.class === "person" && isInRestrictedZone(detection.bbox)) {
  alertType = "movimiento_zona_restringida";
  severity = "critical";
  description = `Movimiento en zona restringida ${camera.zone}`;
}
```

### Example: Adjust Severity

```typescript
// Change severity for person detection
if (detection.class === "person") {
  alertType = "persona_sospechosa";
  severity = "critical"; // Changed from "high" to "critical"
  description = `Persona detectada en ${camera.zone}`;
}
```

### Example: Add Time-Based Rules

```typescript
// Higher severity during night hours
const hour = new Date().getHours();
const isNightTime = hour < 6 || hour > 22;

if (detection.class === "person") {
  alertType = "persona_sospechosa";
  severity = isNightTime ? "critical" : "high";
  description = `Persona detectada en ${camera.zone} ${isNightTime ? '(horario nocturno)' : ''}`;
}
```

### Example: Add Confidence Threshold

```typescript
// Only create alerts for high-confidence detections
if (detection.class === "person" && detection.score > 0.8) {
  alertType = "persona_sospechosa";
  severity = "high";
  description = `Persona detectada con ${Math.round(detection.score * 100)}% confianza`;
}
```

## Alert Cooldown

To prevent duplicate alerts, there's a cooldown period:

```typescript
const ALERT_COOLDOWN = 10000; // 10 seconds
```

This means:
- Same object (Track ID) won't trigger multiple alerts within 10 seconds
- Reduces alert spam
- Adjustable based on your needs

### Customizing Cooldown

```typescript
// Shorter cooldown for critical alerts
const ALERT_COOLDOWN = detection.class === "person" ? 5000 : 10000;

// Longer cooldown for low-priority alerts
const ALERT_COOLDOWN = detection.class === "dog" ? 30000 : 10000;
```

## Alert Data Structure

Each alert stored in Firestore contains:

```typescript
{
  incidentId: "INC-2025-001",           // Auto-generated
  type: "persona_sospechosa",           // Alert type
  severity: "high",                     // Severity level
  status: "open",                       // Current status
  cameraId: "camera-1",                 // Source camera
  cameraName: "Camera 1",               // Camera display name
  zone: "Zone 1",                       // Zone name
  description: "Persona detectada...",  // Human-readable description
  detectedObjects: [                    // Array of detected objects
    {
      class: "person",                  // Object class
      trackId: 1,                       // Tracking ID
      confidence: 0.95                  // Detection confidence
    }
  ],
  timestamp: Timestamp,                 // When detected
  assignedTo: "user@example.com",       // Assigned user (optional)
  resolvedAt: Timestamp,                // When resolved (optional)
  createdAt: Timestamp                  // When created
}
```

## Best Practices

### 1. Alert Fatigue Prevention
- Use appropriate severity levels
- Implement cooldown periods
- Filter out low-confidence detections
- Group similar alerts

### 2. Response Prioritization
- Critical alerts: Immediate response
- High alerts: Quick response
- Medium alerts: Regular monitoring
- Low alerts: Periodic review

### 3. Alert Management
- Review and resolve alerts promptly
- Assign alerts to appropriate team members
- Use filters to focus on priority alerts
- Archive resolved alerts regularly

### 4. System Tuning
- Monitor false positive rates
- Adjust confidence thresholds
- Customize rules per camera/zone
- Review alert patterns regularly

## Future Enhancements

### Planned Alert Types
- **Face Recognition**: "Persona no reconocida detectada"
- **License Plate**: "Vehículo con placa [XXX] detectado"
- **Loitering**: "Persona permanece en área por tiempo prolongado"
- **Crowd Detection**: "Aglomeración detectada"
- **Object Left Behind**: "Objeto abandonado detectado"
- **Perimeter Breach**: "Violación de perímetro detectada"

### Advanced Features
- **Alert Correlation**: Link related alerts
- **Pattern Detection**: Identify suspicious patterns
- **Predictive Alerts**: ML-based prediction
- **Custom Zones**: Define specific monitoring zones
- **Alert Escalation**: Auto-escalate unresolved alerts
- **Integration**: Email, SMS, webhook notifications

## Support

For questions about alert configuration:
1. Review this document
2. Check `IMPLEMENTATION.md` for technical details
3. See example code in `src/components/camera/CameraFeed.tsx`
4. Refer to Firebase documentation for data structure
