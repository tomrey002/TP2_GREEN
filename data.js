/**
 * Estructura del mapa mental – Data Centers en Órbita
 *
 * Tres niveles bajo la raíz: rama → subcategoría → hojas.
 * Parámetros geométricos por rama:
 *  - angle: ángulo radial (0° derecha, 90° abajo).
 *  - spread: rango angular para las subcategorías.
 *  - radius: distancia centro → nodo de rama.
 *  - childRadius: distancia rama → subcategoría.
 *  - grandchildRadius / grandchildSpread: distancia y abanico de hojas alrededor
 *    de su subcategoría. Pueden sobrescribirse a nivel de subcategoría.
 */
const mindMapData = {
    id: 'root',
    label: 'Data Centers\nen Órbita',
    sublabel: 'Cómputo · Almacenamiento',
    icon: 'satellite-main',
    color: '#ef4444',
    description: 'Cómputo y almacenamiento de datos fuera de la atmósfera. Ventajas, desventajas, factibilidad técnica y panorama de proyectos.',
    children: [
        // ============ VENTAJAS ============
        {
            id: 'ventajas',
            label: 'Ventajas',
            icon: 'plus',
            color: '#ef4444',
            angle: 215,
            spread: 65,
            radius: 340,
            childRadius: 380,
            grandchildRadius: 220,
            grandchildSpread: 38,
            children: [
                {
                    id: 'v-procesamiento',
                    label: 'Procesamiento orbital',
                    icon: 'cpu',
                    children: [
                        { id: 'v-proc-1', label: 'Reduce downlink masivo', icon: 'download' },
                        { id: 'v-proc-2', label: 'Datos satelitales in situ', icon: 'satellite-dish' }
                    ]
                },
                {
                    id: 'v-huella',
                    label: 'Sin huella terrestre',
                    icon: 'leaf',
                    children: [
                        { id: 'v-huella-1', label: 'Libera suelo y red eléctrica', icon: 'plug' },
                        { id: 'v-huella-2', label: 'Menos CO₂ por cooling', icon: 'wind' }
                    ]
                },
                {
                    id: 'v-refrigeracion',
                    label: 'Refrigeración pasiva',
                    icon: 'snowflake',
                    children: [
                        { id: 'v-refrig-1', label: 'Vacío como disipador', icon: 'wave' },
                        { id: 'v-refrig-2', label: 'Cero consumo de agua', icon: 'droplet' }
                    ]
                },
                {
                    id: 'v-solar',
                    label: 'Energía solar continua',
                    icon: 'sun',
                    children: [
                        { id: 'v-solar-1', label: 'Disponible 24/7', icon: 'clock' },
                        { id: 'v-solar-2', label: 'Sin atmósfera que la atenúe', icon: 'globe' }
                    ]
                }
            ]
        },

        // ============ DESVENTAJAS ============
        {
            id: 'desventajas',
            label: 'Desventajas',
            icon: 'minus',
            color: '#3b82f6',
            angle: 287,
            spread: 68,
            radius: 340,
            childRadius: 380,
            grandchildRadius: 215,
            grandchildSpread: 36,
            children: [
                {
                    id: 'd-costo',
                    label: 'Costo de lanzamiento',
                    icon: 'rocket',
                    children: [
                        { id: 'd-cost-1', label: 'USD 1,5 – 5 k / kg a LEO', icon: 'dollar' },
                        { id: 'd-cost-2', label: 'Reutilización es clave', icon: 'recycle' }
                    ]
                },
                {
                    id: 'd-radiacion',
                    label: 'Radiación cósmica',
                    icon: 'radiation',
                    children: [
                        { id: 'd-rad-1', label: 'Degrada semiconductores', icon: 'cpu' },
                        { id: 'd-rad-2', label: 'Exige rad-hard', icon: 'shield' }
                    ]
                },
                {
                    id: 'd-mantenimiento',
                    label: 'Mantenimiento complejo',
                    icon: 'wrench',
                    children: [
                        { id: 'd-mant-1', label: 'Sin acceso humano directo', icon: 'user-off' },
                        { id: 'd-mant-2', label: 'Reparación robótica', icon: 'bot' }
                    ]
                },
                {
                    id: 'd-latencia',
                    label: 'Latencia al usuario',
                    icon: 'gauge',
                    children: [
                        { id: 'd-lat-1', label: 'Mayor que fibra óptica', icon: 'cable' },
                        { id: 'd-lat-2', label: 'Múltiples saltos sat.', icon: 'wifi' }
                    ]
                },
                {
                    id: 'd-basura',
                    label: 'Basura espacial',
                    icon: 'trash',
                    children: [
                        { id: 'd-bas-1', label: 'Riesgo de Kessler', icon: 'alert-triangle' },
                        { id: 'd-bas-2', label: 'Saturación de LEO', icon: 'orbit' }
                    ]
                }
            ]
        },

        // ============ FACTIBILIDAD ============
        {
            id: 'factibilidad',
            label: 'Factibilidad',
            icon: 'question',
            color: '#f59e0b',
            angle: 359,
            spread: 68,
            radius: 340,
            childRadius: 380,
            grandchildRadius: 220,
            grandchildSpread: 36,
            children: [
                {
                    id: 'f-costos',
                    label: 'Costos en caída',
                    icon: 'trending-down',
                    children: [
                        { id: 'f-cost-1', label: 'Starship y reutilización', icon: 'rocket' },
                        { id: 'f-cost-2', label: '≈10× más barato vs 2010', icon: 'chart-down' }
                    ]
                },
                {
                    id: 'f-energia',
                    label: 'Energía abundante',
                    icon: 'battery',
                    children: [
                        { id: 'f-en-1', label: '1,4 kW/m² constantes', icon: 'zap' },
                        { id: 'f-en-2', label: 'Paneles más eficientes', icon: 'solar-panel' }
                    ]
                },
                {
                    id: 'f-estudios',
                    label: 'Estudios formales',
                    icon: 'book',
                    children: [
                        { id: 'f-est-1', label: 'Thales ASCEND (UE)', icon: 'flag' },
                        { id: 'f-est-2', label: 'NASA, MIT, ESA evalúan', icon: 'graduation-cap' }
                    ]
                },
                {
                    id: 'f-termico',
                    label: 'Reto térmico',
                    icon: 'thermometer',
                    children: [
                        { id: 'f-term-1', label: 'Solo radiación, sin convección', icon: 'wave' },
                        { id: 'f-term-2', label: 'Radiadores de gran área', icon: 'grid' }
                    ]
                },
                {
                    id: 'f-hardware',
                    label: 'Hardware probado',
                    icon: 'shield-check',
                    children: [
                        { id: 'f-hw-1', label: 'HPE validó en ISS', icon: 'check-circle' }
                    ]
                }
            ]
        },

        // ============ PROYECTOS POR REALIZAR ============
        {
            id: 'porrealizar',
            label: 'Proyectos por Realizar',
            icon: 'arrow-right',
            color: '#10b981',
            angle: 72,
            spread: 70,
            radius: 350,
            childRadius: 390,
            grandchildRadius: 225,
            grandchildSpread: 36,
            children: [
                {
                    id: 'pr-suncatcher',
                    label: 'Google Project Suncatcher',
                    icon: 'sun',
                    children: [
                        { id: 'pr-sun-1', label: 'Constelación TPU órbita 2025', icon: 'cpu' }
                    ]
                },
                {
                    id: 'pr-starcloud',
                    label: 'Starcloud (ex Lumen Orbit)',
                    icon: 'cloud',
                    children: [
                        { id: 'pr-stc-1', label: 'Anunciado 2025', icon: 'calendar' },
                        { id: 'pr-stc-2', label: 'Visión de 5 GW orbitales', icon: 'zap' }
                    ]
                },
                {
                    id: 'pr-ntt',
                    label: 'NTT + SKY Perfect JSAT',
                    icon: 'satellite-dish',
                    children: [
                        { id: 'pr-ntt-1', label: 'DC orbital comercial Japón', icon: 'building' },
                        { id: 'pr-ntt-2', label: 'Lanzamientos en curso', icon: 'rocket' }
                    ]
                },
                {
                    id: 'pr-china',
                    label: 'Star-Compute · China',
                    icon: 'flag',
                    children: [
                        { id: 'pr-cn-1', label: '2 800 sats. de cómputo IA', icon: 'satellite' },
                        { id: 'pr-cn-2', label: 'Despliegue gradual', icon: 'trending-up' }
                    ]
                },
                {
                    id: 'pr-ascend',
                    label: 'Thales ASCEND · UE',
                    icon: 'building',
                    grandchildRadius: 260,
                    grandchildSpread: 70,
                    children: [
                        { id: 'pr-asc-1', label: '13 bloques de 200 MW', icon: 'grid' },
                        { id: 'pr-asc-2', label: 'Horizonte 2050', icon: 'calendar' },
                        { id: 'pr-asc-3', label: 'Meta operativa 2030', icon: 'target' }
                    ]
                }
            ]
        },

        // ============ PROYECTOS REALIZADOS ============
        {
            id: 'realizados',
            label: 'Proyectos Realizados',
            icon: 'check',
            color: '#a78bfa',
            angle: 144,
            spread: 70,
            radius: 350,
            childRadius: 390,
            grandchildRadius: 225,
            grandchildSpread: 36,
            children: [
                {
                    id: 'pe-leocloud',
                    label: 'LEOcloud / Sidus Space',
                    icon: 'cloud',
                    children: [
                        { id: 'pe-leo-1', label: 'Pruebas en LEO', icon: 'orbit' },
                        { id: 'pe-leo-2', label: 'Edge computing satelital', icon: 'cpu' }
                    ]
                },
                {
                    id: 'pe-starcloud',
                    label: 'Starcloud Demo',
                    icon: 'cpu',
                    children: [
                        { id: 'pe-stc-1', label: 'Primera GPU H100 orbital', icon: 'cpu' },
                        { id: 'pe-stc-2', label: 'Lanzamiento nov. 2025', icon: 'rocket' }
                    ]
                },
                {
                    id: 'pe-axiom',
                    label: 'Axiom Space Data Node',
                    icon: 'database',
                    children: [
                        { id: 'pe-ax-1', label: 'Primer servicio comercial', icon: 'badge-check' },
                        { id: 'pe-ax-2', label: 'Nodo de datos en la ISS', icon: 'satellite' }
                    ]
                },
                {
                    id: 'pe-lonestar',
                    label: 'Lonestar Data Holdings',
                    icon: 'moon',
                    children: [
                        { id: 'pe-lon-1', label: 'Backup en la Luna', icon: 'hard-drive' },
                        { id: 'pe-lon-2', label: 'Misión IM-1 lunar (2024)', icon: 'rocket' }
                    ]
                },
                {
                    id: 'pe-hpe',
                    label: 'HPE Spaceborne Computer',
                    icon: 'server',
                    children: [
                        { id: 'pe-hpe-1', label: 'Supercómputo COTS validado', icon: 'check-circle' },
                        { id: 'pe-hpe-2', label: 'En la ISS desde 2017 y 2021', icon: 'satellite' }
                    ]
                }
            ]
        }
    ]
};
