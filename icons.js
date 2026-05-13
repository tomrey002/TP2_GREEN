/**
 * Librería de íconos SVG inline (estilo Lucide).
 * Cada ícono usa stroke="currentColor" para heredar el color del nodo.
 */
const ICON_BASE = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

const icons = {
    // ============ Satélite principal (centro del mapa) ============
    'satellite-main': `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <rect x="2" y="16" width="10" height="8" rx="0.6" fill="currentColor" fill-opacity="0.18"/>
        <line x1="5" y1="16" x2="5" y2="24"/>
        <line x1="8" y1="16" x2="8" y2="24"/>
        <line x1="2" y1="20" x2="12" y2="20"/>
        <rect x="28" y="16" width="10" height="8" rx="0.6" fill="currentColor" fill-opacity="0.18"/>
        <line x1="31" y1="16" x2="31" y2="24"/>
        <line x1="34" y1="16" x2="34" y2="24"/>
        <line x1="28" y1="20" x2="38" y2="20"/>
        <line x1="12" y1="20" x2="15" y2="20"/>
        <line x1="25" y1="20" x2="28" y2="20"/>
        <rect x="15" y="14" width="10" height="12" rx="1.5" fill="currentColor" fill-opacity="0.28"/>
        <circle cx="20" cy="20" r="2" fill="currentColor" fill-opacity="0.5"/>
        <path d="M16 11 Q20 5 24 11" />
        <line x1="20" y1="11" x2="20" y2="14"/>
        <circle cx="20" cy="8" r="0.8" fill="currentColor"/>
        <line x1="20" y1="26" x2="20" y2="33"/>
        <line x1="17" y1="33" x2="23" y2="33"/>
    </svg>`,

    // ============ Símbolos de ramas principales ============
    'plus': `<svg ${ICON_BASE} stroke-width="3"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    'minus': `<svg ${ICON_BASE} stroke-width="3"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    'question': `<svg ${ICON_BASE} stroke-width="2.5"><path d="M9 9a3 3 0 1 1 5.83 1c-.5 1.5-2.83 1.5-2.83 3"/><circle cx="12" cy="17" r="0.6" fill="currentColor"/></svg>`,
    'check': `<svg ${ICON_BASE} stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>`,
    'arrow-right': `<svg ${ICON_BASE} stroke-width="2.8"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,

    // ============ Subcategorías y hojas ============
    'cpu': `<svg ${ICON_BASE}><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`,
    'leaf': `<svg ${ICON_BASE}><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19.2 2.96c.5 11.78-3.62 16.05-8.2 17.04Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6"/></svg>`,
    'snowflake': `<svg ${ICON_BASE}><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/></svg>`,
    'sun': `<svg ${ICON_BASE}><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
    'rocket': `<svg ${ICON_BASE}><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>`,
    'radiation': `<svg ${ICON_BASE}><circle cx="12" cy="12" r="2"/><path d="M12 4a8 8 0 0 1 6.93 4l-3.46 2A4 4 0 0 0 12 8z"/><path d="M12 4a8 8 0 0 0-6.93 4l3.46 2A4 4 0 0 1 12 8z"/><path d="M5.07 16a8 8 0 0 0 13.86 0l-3.46-2a4 4 0 0 1-6.94 0z"/></svg>`,
    'wrench': `<svg ${ICON_BASE}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
    'gauge': `<svg ${ICON_BASE}><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>`,
    'trash': `<svg ${ICON_BASE}><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,

    'download': `<svg ${ICON_BASE}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    'satellite-dish': `<svg ${ICON_BASE}><path d="M4 10a7.31 7.31 0 0 0 10 10Z"/><path d="m9 15-3 3"/><path d="M17 13a6 6 0 0 0-6-6"/><path d="M21 13A10 10 0 0 0 11 3"/></svg>`,
    'plug': `<svg ${ICON_BASE}><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/></svg>`,
    'wind': `<svg ${ICON_BASE}><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>`,
    'wave': `<svg ${ICON_BASE}><path d="M2 12c1.5-2 3-2 4.5 0s3 2 4.5 0 3-2 4.5 0 3 2 4.5 0"/><path d="M2 17c1.5-2 3-2 4.5 0s3 2 4.5 0 3-2 4.5 0 3 2 4.5 0"/></svg>`,
    'droplet': `<svg ${ICON_BASE}><path d="M12 2.69 6.36 8.33a8 8 0 1 0 11.31 0z"/><line x1="6" y1="18" x2="18" y2="6" stroke-width="1.5" opacity="0.7"/></svg>`,
    'clock': `<svg ${ICON_BASE}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    'globe': `<svg ${ICON_BASE}><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,

    'dollar': `<svg ${ICON_BASE}><line x1="12" y1="2" x2="12" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
    'recycle': `<svg ${ICON_BASE}><path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/><path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12"/><path d="m14 16-3 3 3 3"/><path d="M8.293 13.596 4.196 9.5"/><path d="m12.5 6 1.78-3.4a1.83 1.83 0 0 1 3.44 0L19.5 6"/><path d="M16 13l3-3 3 3"/></svg>`,
    'shield': `<svg ${ICON_BASE}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    'user-off': `<svg ${ICON_BASE}><path d="M17 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="11" cy="7" r="4"/><line x1="2" y1="2" x2="22" y2="22"/></svg>`,
    'bot': `<svg ${ICON_BASE}><path d="M12 8V4H8"/><rect x="2" y="8" width="20" height="12" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><circle cx="8" cy="14" r="1" fill="currentColor"/><circle cx="16" cy="14" r="1" fill="currentColor"/></svg>`,
    'cable': `<svg ${ICON_BASE}><path d="M4 9a2 2 0 0 1-2-2V5h6v2a2 2 0 0 1-2 2Z"/><path d="M3 5V3"/><path d="M7 5V3"/><path d="M19 15V6.5a3.5 3.5 0 0 0-7 0v11a3.5 3.5 0 0 1-7 0V9"/><path d="M17 21v-2"/><path d="M21 21v-2"/><path d="M22 19h-6v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2Z"/></svg>`,
    'wifi': `<svg ${ICON_BASE}><path d="M5 12.55a11 11 0 0 1 14 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>`,
    'alert-triangle': `<svg ${ICON_BASE}><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    'orbit': `<svg ${ICON_BASE}><circle cx="12" cy="12" r="3"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><path d="M10.4 21.9a10 10 0 0 0 9.941-3.847"/><path d="M13.6 2.1a10 10 0 0 0-9.94 3.847"/></svg>`,

    'trending-down': `<svg ${ICON_BASE}><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/></svg>`,
    'trending-up': `<svg ${ICON_BASE}><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
    'chart-down': `<svg ${ICON_BASE}><path d="M3 3v18h18"/><path d="M7 13l4-4 4 4 5-5"/><polyline points="20 8 17 8 17 11"/></svg>`,
    'battery': `<svg ${ICON_BASE}><rect x="2" y="7" width="18" height="10" rx="2"/><line x1="22" y1="11" x2="22" y2="13"/><line x1="6" y1="11" x2="6" y2="13"/><line x1="10" y1="11" x2="10" y2="13"/><line x1="14" y1="11" x2="14" y2="13"/></svg>`,
    'book': `<svg ${ICON_BASE}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    'thermometer': `<svg ${ICON_BASE}><path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/></svg>`,
    'shield-check': `<svg ${ICON_BASE}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`,

    'zap': `<svg ${ICON_BASE}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    'solar-panel': `<svg ${ICON_BASE}><rect x="3" y="4" width="18" height="12" rx="1"/><line x1="3" y1="8" x2="21" y2="8"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="9" y1="4" x2="9" y2="16"/><line x1="15" y1="4" x2="15" y2="16"/><line x1="12" y1="16" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/></svg>`,
    'flag': `<svg ${ICON_BASE}><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
    'graduation-cap': `<svg ${ICON_BASE}><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    'grid': `<svg ${ICON_BASE}><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
    'check-circle': `<svg ${ICON_BASE}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,

    'cloud': `<svg ${ICON_BASE}><path d="M17.5 19a4.5 4.5 0 1 0-1.41-8.775 5.5 5.5 0 0 0-10.85 1.95A4 4 0 0 0 6.5 19Z"/></svg>`,
    'satellite': `<svg ${ICON_BASE}><path d="M13 7 9 3 5 7l4 4"/><path d="m17 11 4 4-4 4-4-4"/><path d="m8 12 4 4"/><path d="m16 8 3-3"/><path d="M9 21a6 6 0 0 0-6-6"/></svg>`,
    'building': `<svg ${ICON_BASE}><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>`,
    'calendar': `<svg ${ICON_BASE}><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    'target': `<svg ${ICON_BASE}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,

    'database': `<svg ${ICON_BASE}><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/></svg>`,
    'moon': `<svg ${ICON_BASE}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    'server': `<svg ${ICON_BASE}><rect x="2" y="3" width="20" height="7" rx="1"/><rect x="2" y="14" width="20" height="7" rx="1"/><line x1="6" y1="6.5" x2="6.01" y2="6.5"/><line x1="6" y1="17.5" x2="6.01" y2="17.5"/><line x1="10" y1="6.5" x2="10.01" y2="6.5"/><line x1="10" y1="17.5" x2="10.01" y2="17.5"/></svg>`,
    'badge-check': `<svg ${ICON_BASE}><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/></svg>`,
    'hard-drive': `<svg ${ICON_BASE}><line x1="22" y1="12" x2="2" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" y1="16" x2="6.01" y2="16"/><line x1="10" y1="16" x2="10.01" y2="16"/></svg>`,
};
