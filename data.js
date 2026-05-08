/**
 * Estructura del mapa mental.
 * Cada rama principal tiene:
 *  - id, label, icon
 *  - color (acento visual)
 *  - angle: ángulo en grados donde se ubica respecto al centro (0° = derecha, 90° = abajo)
 *  - spread: rango angular total para distribuir sus hijos
 *  - children: subnodos (que pueden tener "details" para el panel lateral)
 */
const mindMapData = {
    id: 'root',
    label: 'DATA CENTERS\nEN ÓRBITA',
    icon: 'globe',
    color: '#60a5fa',
    description: 'Concepto de instalar centros de datos en el espacio para aprovechar energía solar constante, refrigeración natural y cercanía a constelaciones de satélites.',
    children: [
        {
            id: 'ventajas',
            label: 'VENTAJAS',
            icon: 'thumbs-up',
            color: '#10b981',
            angle: 200,   // arriba-izquierda
            spread: 70,
            radius: 220,
            childRadius: 200,
            children: [
                {
                    id: 'eficiencia',
                    label: 'Eficiencia Energética',
                    icon: 'zap',
                    details: [
                        { title: 'Energía Solar Constante', text: 'En órbita no hay ciclo día/noche significativo: paneles solares operan casi 24/7.' },
                        { title: 'Refrigeración Natural', text: 'El vacío y las bajas temperaturas del espacio permiten disipar calor sin grandes sistemas de cooling.' }
                    ]
                },
                {
                    id: 'latencia',
                    label: 'Menor Latencia',
                    icon: 'gauge',
                    details: [
                        { title: 'Cercanía a satélites', text: 'Comunicación directa con constelaciones LEO sin pasar por estaciones terrestres.' },
                        { title: 'Procesamiento espacial', text: 'Análisis de datos en órbita reduce el round-trip a Tierra.' }
                    ]
                },
                {
                    id: 'seguridad',
                    label: 'Seguridad Física',
                    icon: 'shield',
                    details: [
                        { title: 'Aislamiento Natural', text: 'Lejos de desastres naturales terrestres (terremotos, inundaciones, incendios).' },
                        { title: 'Inaccesibilidad Física', text: 'Difícil acceso físico no autorizado: protege contra sabotaje y robo de hardware.' }
                    ]
                },
                {
                    id: 'sostenibilidad',
                    label: 'Sostenibilidad',
                    icon: 'leaf',
                    details: [
                        { title: 'Menor huella en Tierra', text: 'Libera presión sobre infraestructura, suelo, agua y red eléctrica terrestre.' },
                        { title: 'Energía Renovable', text: 'Funcionan con energía solar pura, sin emisiones directas durante la operación.' }
                    ]
                }
            ]
        },
        {
            id: 'desventajas',
            label: 'DESVENTAJAS',
            icon: 'alert-triangle',
            color: '#ef4444',
            angle: 340,   // arriba-derecha
            spread: 70,
            radius: 220,
            childRadius: 200,
            children: [
                {
                    id: 'costos',
                    label: 'Altos Costos',
                    icon: 'dollar',
                    details: [
                        { title: 'Lanzamiento', text: 'El costo por kg lanzado a órbita sigue siendo alto, aunque ha bajado con SpaceX y otros.' },
                        { title: 'Mantenimiento', text: 'Reparaciones in-situ requieren misiones especializadas o robótica avanzada.' }
                    ]
                },
                {
                    id: 'complejidad',
                    label: 'Complejidad Técnica',
                    icon: 'cpu',
                    details: [
                        { title: 'Radiación Espacial', text: 'Los componentes electrónicos deben ser hardenizados contra radiación cósmica y solar.' },
                        { title: 'Gestión Térmica', text: 'Sin atmósfera, el calor solo se disipa por radiación: requiere radiadores grandes.' },
                        { title: 'Distribución de Energía', text: 'Diseño complejo de paneles solares, baterías y sistemas eléctricos redundantes.' }
                    ]
                },
                {
                    id: 'basura',
                    label: 'Basura Espacial',
                    icon: 'trash',
                    details: [
                        { title: 'Riesgo de Colisión', text: 'Mayor población orbital aumenta probabilidad de impactos con debris.' },
                        { title: 'Gestión del Debris', text: 'Necesidad de planes de fin de vida útil y desorbitación responsable.' }
                    ]
                },
                {
                    id: 'regulatorio',
                    label: 'Desafíos Regulatorios',
                    icon: 'gavel',
                    details: [
                        { title: 'Derecho Espacial Internacional', text: 'Tratado del Espacio Exterior y normativa multi-jurisdiccional.' },
                        { title: 'Licencias y Frecuencias', text: 'Asignación de bandas y permisos de la ITU y agencias nacionales.' }
                    ]
                }
            ]
        },
        {
            id: 'realizados',
            label: 'PROYECTOS\nREALIZADOS',
            icon: 'check-circle',
            color: '#a78bfa',
            angle: 45,    // derecha
            spread: 50,
            radius: 240,
            childRadius: 210,
            children: [
                {
                    id: 'thales',
                    label: 'Thales Alenia Space',
                    icon: 'building',
                    details: [
                        { title: 'Estudio ASCEND', text: 'Estudio de viabilidad encargado por la Comisión Europea sobre data centers en órbita.' },
                        { title: 'Resultado', text: 'Concluyó que es técnicamente factible y ambientalmente beneficioso a gran escala.' }
                    ]
                },
                {
                    id: 'iss',
                    label: 'Experimentos en la ISS',
                    icon: 'satellite',
                    details: [
                        { title: 'HPE Spaceborne Computer', text: 'HP demostró que servidores comerciales pueden operar en microgravedad y radiación.' },
                        { title: 'Axiom Space', text: 'Estudios de computación en órbita en módulos comerciales conectados a la ISS.' }
                    ]
                },
                {
                    id: 'leodata',
                    label: 'LeoData',
                    icon: 'database',
                    details: [
                        { title: 'Iniciativas LEO', text: 'Empresas que exploran procesamiento de datos directamente en órbita baja.' },
                        { title: 'Edge en órbita', text: 'Reducción de costos de descarga a Tierra preprocesando datos satelitales.' }
                    ]
                }
            ]
        },
        {
            id: 'porrealizar',
            label: 'PROYECTOS\nPOR REALIZAR',
            icon: 'rocket',
            color: '#f472b6',
            angle: 90,    // abajo
            spread: 60,
            radius: 240,
            childRadius: 200,
            children: [
                {
                    id: 'orbis',
                    label: 'Orbis',
                    icon: 'orbit',
                    details: [
                        { title: 'Datacenters en LEO', text: 'Propuestas comerciales de constelaciones de cómputo en órbita baja.' }
                    ]
                },
                {
                    id: 'starlink',
                    label: 'Computación en Satélites',
                    icon: 'satellite-dish',
                    details: [
                        { title: 'SpaceX / Starlink', text: 'Potencial integración de capacidad de cómputo en la propia constelación.' },
                        { title: 'Edge Computing', text: 'Procesar datos antes de bajarlos para reducir latencia y ancho de banda.' }
                    ]
                },
                {
                    id: 'kepler',
                    label: 'Kepler Communications',
                    icon: 'radio-tower',
                    details: [
                        { title: 'Planes Futuros', text: 'Red de comunicaciones y procesamiento de datos para misiones espaciales.' }
                    ]
                },
                {
                    id: 'luna',
                    label: 'Datacenters en la Luna',
                    icon: 'moon',
                    details: [
                        { title: 'Conceptos NASA / ESA', text: 'Estudios sobre infraestructura de cómputo en la superficie lunar a largo plazo.' },
                        { title: 'Lava tubes', text: 'Uso de tubos de lava como protección natural contra radiación y temperatura.' }
                    ]
                }
            ]
        },
        {
            id: 'factibilidad',
            label: 'FACTIBILIDAD',
            icon: 'target',
            color: '#fbbf24',
            angle: 145,   // abajo-izquierda
            spread: 70,
            radius: 220,
            childRadius: 200,
            children: [
                {
                    id: 'tecnica',
                    label: 'Técnica',
                    icon: 'wrench',
                    details: [
                        { title: 'Mitigación de Radiación', text: 'Hardware rad-hardened y software tolerante a fallos.' },
                        { title: 'Energía Solar Confiable', text: 'Paneles de alta eficiencia y baterías para eclipses.' },
                        { title: 'Refrigeración Eficiente', text: 'Radiadores pasivos y sistemas de heat-pipes.' }
                    ]
                },
                {
                    id: 'economica',
                    label: 'Económica',
                    icon: 'trending-up',
                    details: [
                        { title: 'Costos de Lanzamiento', text: 'Tendencia a la baja con cohetes reutilizables (Falcon 9, Starship).' },
                        { title: 'Modelos de Negocio', text: 'Servicios de cómputo para satélites, agencias y empresas privadas.' }
                    ]
                },
                {
                    id: 'logistica',
                    label: 'Logística / Temporal',
                    icon: 'calendar-clock',
                    details: [
                        { title: 'Cronograma de Desarrollo', text: 'Despliegues piloto previstos en la próxima década.' },
                        { title: 'Confiabilidad de Lanzadores', text: 'Acceso al espacio cada vez más frecuente y predecible.' }
                    ]
                },
                {
                    id: 'legal',
                    label: 'Legal',
                    icon: 'scale',
                    details: [
                        { title: 'Leyes Internacionales', text: 'Marco regulatorio espacial complejo y en evolución.' },
                        { title: 'Responsabilidad', text: 'Cuestiones sobre jurisdicción, daños y residuos orbitales.' }
                    ]
                }
            ]
        }
    ]
};
