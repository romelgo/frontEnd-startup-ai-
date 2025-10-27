import { createAlert, type Alert } from "../services/alertService";

/**
 * Script para crear alertas de prueba en Firebase
 */
export async function seedAlerts() {
  const alertsData: Omit<Alert, "id" | "createdAt" | "incidentId" | "timestamp">[] = [
    {
      type: "persona_sospechosa" as const,
      severity: "critical" as const,
      status: "open" as const,
      cameraId: "CAM-001",
      cameraName: "Cámara Entrada Principal",
      zone: "Zona A - Entrada",
      description: "Persona sospechosa detectada merodeando cerca de la entrada principal durante 15 minutos.",
      detectedObjects: [
        { class: "person", trackId: 1234, confidence: 0.95 }
      ],
    },
    {
      type: "vehiculo_no_autorizado" as const,
      severity: "high" as const,
      status: "open" as const,
      cameraId: "CAM-002",
      cameraName: "Cámara Estacionamiento",
      zone: "Zona B - Estacionamiento",
      description: "Vehículo no autorizado estacionado en zona restringida.",
      detectedObjects: [
        { class: "car", trackId: 5678, confidence: 0.92 }
      ],
    },
    {
      type: "movimiento_zona_restringida" as const,
      severity: "high" as const,
      status: "in_progress" as const,
      cameraId: "CAM-003",
      cameraName: "Cámara Zona Restringida",
      zone: "Zona C - Área Restringida",
      description: "Movimiento detectado en zona restringida fuera del horario permitido.",
      detectedObjects: [
        { class: "person", trackId: 9012, confidence: 0.88 }
      ],
      assignedTo: "Guardia de Seguridad 1"
    },
    {
      type: "persona_detectada" as const,
      severity: "medium" as const,
      status: "resolved" as const,
      cameraId: "CAM-004",
      cameraName: "Cámara Pasillo Norte",
      zone: "Zona D - Pasillo",
      description: "Persona detectada en pasillo durante ronda de seguridad.",
      detectedObjects: [
        { class: "person", trackId: 3456, confidence: 0.91 }
      ],
      assignedTo: "Guardia de Seguridad 2"
    },
    {
      type: "vehiculo_detectado" as const,
      severity: "low" as const,
      status: "resolved" as const,
      cameraId: "CAM-005",
      cameraName: "Cámara Salida",
      zone: "Zona E - Salida",
      description: "Vehículo autorizado saliendo de las instalaciones.",
      detectedObjects: [
        { class: "car", trackId: 7890, confidence: 0.94 }
      ],
      assignedTo: "Sistema Automático"
    },
    {
      type: "persona_sospechosa" as const,
      severity: "critical" as const,
      status: "open" as const,
      cameraId: "CAM-001",
      cameraName: "Cámara Entrada Principal",
      zone: "Zona A - Entrada",
      description: "Intento de acceso no autorizado detectado en la entrada principal.",
      detectedObjects: [
        { class: "person", trackId: 2468, confidence: 0.97 }
      ],
    },
    {
      type: "movimiento_zona_restringida" as const,
      severity: "high" as const,
      status: "in_progress" as const,
      cameraId: "CAM-006",
      cameraName: "Cámara Almacén",
      zone: "Zona F - Almacén",
      description: "Actividad inusual detectada en el almacén durante la noche.",
      detectedObjects: [
        { class: "person", trackId: 1357, confidence: 0.89 },
        { class: "person", trackId: 2468, confidence: 0.86 }
      ],
      assignedTo: "Guardia de Seguridad 3"
    }
  ];

  console.log("🔄 Iniciando creación de alertas de prueba...");
  
  try {
    for (const alertData of alertsData) {
      const result = await createAlert(alertData);
      console.log(`✅ Alerta creada: ${result.incidentId}`);
    }
    console.log("✅ Todas las alertas de prueba fueron creadas exitosamente!");
    return true;
  } catch (error) {
    console.error("❌ Error al crear alertas:", error);
    return false;
  }
}
