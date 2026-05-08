/**
 * Mapa Mental Interactivo - JS Vanilla
 *
 * Renderiza el mapa mental como nodos absolutos posicionados en un viewport
 * que se puede pan/zoom. Las conexiones se dibujan con curvas Bezier en SVG.
 */

// ------------------------------------------------------------------
// Estado global
// ------------------------------------------------------------------
const state = {
    nodes: new Map(),       // id -> { data, el, x, y, parentId, depth }
    collapsed: new Set(),   // ids de nodos cuyos hijos están ocultos
    pan: { x: 0, y: 0 },
    zoom: 1,
    dragging: false,
    dragStart: { x: 0, y: 0 },
    panStart: { x: 0, y: 0 },
};

// ------------------------------------------------------------------
// Util: ángulos en radianes
// ------------------------------------------------------------------
const toRad = (deg) => (deg * Math.PI) / 180;

// ------------------------------------------------------------------
// Estrellas de fondo
// ------------------------------------------------------------------
function generateStars(count = 120) {
    const container = document.getElementById('stars');
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
        const s = document.createElement('div');
        s.className = 'star';
        s.style.left = Math.random() * 100 + '%';
        s.style.top = Math.random() * 100 + '%';
        const size = Math.random() * 2 + 1;
        s.style.width = size + 'px';
        s.style.height = size + 'px';
        s.style.setProperty('--dur', (Math.random() * 4 + 2) + 's');
        s.style.setProperty('--op', (Math.random() * 0.6 + 0.3));
        s.style.animationDelay = -Math.random() * 5 + 's';
        frag.appendChild(s);
    }
    container.appendChild(frag);
}

// ------------------------------------------------------------------
// Cálculo de posiciones
// ------------------------------------------------------------------
function computePositions(data) {
    // Raíz en (0, 0). Las posiciones son relativas al origen del viewport.
    state.nodes.set(data.id, {
        data,
        x: 0,
        y: 0,
        parentId: null,
        depth: 0,
        color: data.color,
    });

    // Ramas principales: cada una en su ángulo, con sus hijos distribuidos en `spread`
    data.children.forEach((branch) => {
        const bx = Math.cos(toRad(branch.angle)) * branch.radius;
        const by = Math.sin(toRad(branch.angle)) * branch.radius;

        state.nodes.set(branch.id, {
            data: branch,
            x: bx,
            y: by,
            parentId: data.id,
            depth: 1,
            color: branch.color,
        });

        const n = branch.children.length;
        const spread = branch.spread;
        const start = branch.angle - spread / 2;
        const step = n > 1 ? spread / (n - 1) : 0;

        branch.children.forEach((child, i) => {
            const childAngle = n > 1 ? start + step * i : branch.angle;
            const cx = bx + Math.cos(toRad(childAngle)) * branch.childRadius;
            const cy = by + Math.sin(toRad(childAngle)) * branch.childRadius;

            state.nodes.set(child.id, {
                data: child,
                x: cx,
                y: cy,
                parentId: branch.id,
                depth: 2,
                color: branch.color,
            });
        });
    });
}

// ------------------------------------------------------------------
// Render de nodos (DOM)
// ------------------------------------------------------------------
function renderNodes() {
    const container = document.getElementById('nodes');
    container.innerHTML = '';

    state.nodes.forEach((node, id) => {
        const el = document.createElement('div');
        el.className = 'node';
        el.dataset.id = id;

        if (node.depth === 0) el.classList.add('root');
        else if (node.depth === 1) el.classList.add('main');
        else el.classList.add('leaf');

        // Color y glow
        el.style.setProperty('--node-color', node.color);
        el.style.setProperty('--node-glow', hexToGlow(node.color));

        // Ícono identificador
        const iconHtml = node.data.icon && icons[node.data.icon]
            ? `<span class="node-icon">${icons[node.data.icon]}</span>`
            : '';

        // Label (puede tener \n)
        const labelHtml = node.data.label.replace(/\n/g, '<br>');
        let html = iconHtml + `<span class="label">${labelHtml}</span>`;

        // Icono de toggle si tiene hijos
        if (node.data.children && node.data.children.length > 0 && node.depth > 0) {
            html += `<span class="toggle-icon">▼</span>`;
        }
        el.innerHTML = html;

        el.style.left = node.x + 'px';
        el.style.top = node.y + 'px';

        // Click: nodo principal => toggle, nodo hoja => panel
        el.addEventListener('click', (e) => {
            e.stopPropagation();
            handleNodeClick(id);
        });

        container.appendChild(el);
        node.el = el;
    });
}

// ------------------------------------------------------------------
// Render de conexiones (ramas cónicas tipo mapa mental)
// ------------------------------------------------------------------

// Ancho de la rama según la profundidad del nodo:
//  - depth 0 (raíz): 18px - rama troncal
//  - depth 1 (categorías): 6px
//  - depth 2 (hojas): 1.8px
// La rama nace con el ancho del padre y termina con el ancho del hijo.
const BRANCH_WIDTH = { 0: 18, 1: 6, 2: 1.8 };

/**
 * Construye un path SVG cerrado que representa una "rama cónica":
 * un ribbon Bezier relleno que va de ancho w1 (en P1) a ancho w2 (en P2).
 * La curva subyacente es una S-curve con tangentes horizontales o
 * verticales según la orientación del segmento P1→P2.
 */
function buildTaperedPath(x1, y1, x2, y2, w1, w2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const horizontal = Math.abs(dx) >= Math.abs(dy);

    let c1x, c1y, c2x, c2y, perpX, perpY;

    if (horizontal) {
        // Tangentes horizontales => perpendicular vertical
        c1x = x1 + dx * 0.5; c1y = y1;
        c2x = x2 - dx * 0.5; c2y = y2;
        perpX = 0; perpY = 1;
    } else {
        // Tangentes verticales => perpendicular horizontal
        c1x = x1;            c1y = y1 + dy * 0.5;
        c2x = x2;            c2y = y2 - dy * 0.5;
        perpX = 1; perpY = 0;
    }

    const hw1 = w1 / 2;
    const hw2 = w2 / 2;

    // Borde superior (offset +perp): de P1 a P2
    // Borde inferior (offset -perp): de P2 a P1
    return [
        `M ${x1 + perpX * hw1} ${y1 + perpY * hw1}`,
        `C ${c1x + perpX * hw1} ${c1y + perpY * hw1},`,
        `  ${c2x + perpX * hw2} ${c2y + perpY * hw2},`,
        `  ${x2 + perpX * hw2} ${y2 + perpY * hw2}`,
        `L ${x2 - perpX * hw2} ${y2 - perpY * hw2}`,
        `C ${c2x - perpX * hw2} ${c2y - perpY * hw2},`,
        `  ${c1x - perpX * hw1} ${c1y - perpY * hw1},`,
        `  ${x1 - perpX * hw1} ${y1 - perpY * hw1}`,
        'Z'
    ].join(' ');
}

function renderConnections() {
    const svg = document.getElementById('connections');
    svg.innerHTML = '';

    // Las coordenadas SVG son relativas al svg, que está centrado en el viewport.
    // El svg tiene un offset de -2000 -2000, así que sumamos 2000 a las coords.
    const OFFSET = 2000;

    state.nodes.forEach((node, id) => {
        if (!node.parentId) return;
        const parent = state.nodes.get(node.parentId);

        const w1 = BRANCH_WIDTH[parent.depth] ?? 6;
        const w2 = BRANCH_WIDTH[node.depth] ?? 2;

        const x1 = parent.x + OFFSET;
        const y1 = parent.y + OFFSET;
        const x2 = node.x + OFFSET;
        const y2 = node.y + OFFSET;

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', buildTaperedPath(x1, y1, x2, y2, w1, w2));
        path.setAttribute('class', 'connection');
        path.dataset.from = node.parentId;
        path.dataset.to = id;
        path.style.fill = node.color;
        svg.appendChild(path);
    });
}

// ------------------------------------------------------------------
// Helper: convertir hex a glow rgba
// ------------------------------------------------------------------
function hexToGlow(hex) {
    const h = hex.replace('#', '');
    const r = parseInt(h.substring(0, 2), 16);
    const g = parseInt(h.substring(2, 4), 16);
    const b = parseInt(h.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, 0.4)`;
}

// ------------------------------------------------------------------
// Toggle colapso / expansión
// ------------------------------------------------------------------
function handleNodeClick(id) {
    const node = state.nodes.get(id);
    if (!node) return;

    // Si tiene hijos => toggle. Si no => mostrar panel.
    if (node.data.children && node.data.children.length > 0 && node.depth > 0) {
        toggleCollapse(id);
    } else if (node.data.details && node.data.details.length > 0) {
        showDetail(id);
    } else if (node.depth === 0) {
        // Click en la raíz: mostrar descripción general si existe
        showDetail(id);
    }
}

function toggleCollapse(id) {
    if (state.collapsed.has(id)) {
        state.collapsed.delete(id);
    } else {
        state.collapsed.add(id);
    }
    applyCollapseState();
}

function applyCollapseState() {
    // Marcar nodos según si su padre (o ancestro) está colapsado
    state.nodes.forEach((node, id) => {
        let hidden = false;
        let cur = node.parentId;
        while (cur) {
            if (state.collapsed.has(cur)) { hidden = true; break; }
            cur = state.nodes.get(cur).parentId;
        }
        if (hidden) node.el.classList.add('hidden');
        else node.el.classList.remove('hidden');

        // Indicador visual del toggle
        if (state.collapsed.has(id)) node.el.classList.add('collapsed');
        else node.el.classList.remove('collapsed');
    });

    // Conexiones: ocultar las que apuntan a nodos ocultos
    document.querySelectorAll('.connection').forEach((path) => {
        const toId = path.dataset.to;
        const toNode = state.nodes.get(toId);
        if (toNode && toNode.el.classList.contains('hidden')) {
            path.classList.add('hidden');
        } else {
            path.classList.remove('hidden');
        }
    });
}

// ------------------------------------------------------------------
// Panel de detalles
// ------------------------------------------------------------------
function showDetail(id) {
    const node = state.nodes.get(id);
    if (!node) return;

    const panel = document.getElementById('detail-panel');
    const content = document.getElementById('detail-content');

    panel.style.setProperty('--detail-color', node.color);

    // Construir breadcrumb
    const crumbs = [];
    let cur = node;
    while (cur) {
        crumbs.unshift(cur.data.label.replace(/\n/g, ' '));
        cur = cur.parentId ? state.nodes.get(cur.parentId) : null;
    }

    const iconHtml = node.data.icon && icons[node.data.icon]
        ? `<span class="detail-icon">${icons[node.data.icon]}</span>`
        : '';

    let html = `<div class="breadcrumb">${crumbs.join(' › ')}</div>`;
    html += `<h2>${iconHtml}<span>${node.data.label.replace(/\n/g, ' ')}</span></h2>`;

    if (node.data.description) {
        html += `<p class="desc">${node.data.description}</p>`;
    }

    if (node.data.details && node.data.details.length > 0) {
        html += '<ul>';
        node.data.details.forEach((d) => {
            html += `<li><strong>${d.title}</strong>${d.text}</li>`;
        });
        html += '</ul>';
    }

    content.innerHTML = html;
    panel.classList.add('open');
}

function hideDetail() {
    document.getElementById('detail-panel').classList.remove('open');
}

// ------------------------------------------------------------------
// Pan & Zoom
// ------------------------------------------------------------------
function applyTransform(animate = false) {
    const vp = document.getElementById('viewport');
    if (!animate) vp.classList.add('no-anim');
    else vp.classList.remove('no-anim');
    vp.style.transform = `translate(${state.pan.x}px, ${state.pan.y}px) scale(${state.zoom})`;
}

function setupPanZoom() {
    const canvas = document.getElementById('canvas');

    canvas.addEventListener('mousedown', (e) => {
        if (e.target.closest('.node') || e.target.closest('.detail-panel') || e.target.closest('.topbar')) return;
        state.dragging = true;
        state.dragStart = { x: e.clientX, y: e.clientY };
        state.panStart = { ...state.pan };
        canvas.classList.add('dragging');
    });

    window.addEventListener('mousemove', (e) => {
        if (!state.dragging) return;
        state.pan.x = state.panStart.x + (e.clientX - state.dragStart.x);
        state.pan.y = state.panStart.y + (e.clientY - state.dragStart.y);
        applyTransform(false);
    });

    window.addEventListener('mouseup', () => {
        state.dragging = false;
        canvas.classList.remove('dragging');
    });

    canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        const delta = -e.deltaY * 0.001;
        const newZoom = Math.max(0.3, Math.min(2.5, state.zoom + delta));

        // Zoom hacia el cursor
        const rect = canvas.getBoundingClientRect();
        const cx = e.clientX - rect.left - rect.width / 2;
        const cy = e.clientY - rect.top - rect.height / 2;

        const ratio = newZoom / state.zoom;
        state.pan.x = cx - (cx - state.pan.x) * ratio;
        state.pan.y = cy - (cy - state.pan.y) * ratio;
        state.zoom = newZoom;

        applyTransform(false);
    }, { passive: false });

    // Touch support básico
    let touchStart = null;
    let pinchStart = null;

    canvas.addEventListener('touchstart', (e) => {
        if (e.target.closest('.node')) return;
        if (e.touches.length === 1) {
            touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY, panX: state.pan.x, panY: state.pan.y };
        } else if (e.touches.length === 2) {
            const dx = e.touches[0].clientX - e.touches[1].clientX;
            const dy = e.touches[0].clientY - e.touches[1].clientY;
            pinchStart = { dist: Math.hypot(dx, dy), zoom: state.zoom };
        }
    });

    canvas.addEventListener('touchmove', (e) => {
        if (e.touches.length === 1 && touchStart) {
            state.pan.x = touchStart.panX + (e.touches[0].clientX - touchStart.x);
            state.pan.y = touchStart.panY + (e.touches[0].clientY - touchStart.y);
            applyTransform(false);
        } else if (e.touches.length === 2 && pinchStart) {
            const dx = e.touches[0].clientX - e.touches[1].clientX;
            const dy = e.touches[0].clientY - e.touches[1].clientY;
            const dist = Math.hypot(dx, dy);
            state.zoom = Math.max(0.3, Math.min(2.5, pinchStart.zoom * (dist / pinchStart.dist)));
            applyTransform(false);
        }
        e.preventDefault();
    }, { passive: false });

    canvas.addEventListener('touchend', () => {
        touchStart = null;
        pinchStart = null;
    });
}

// ------------------------------------------------------------------
// Búsqueda
// ------------------------------------------------------------------
function setupSearch() {
    const input = document.getElementById('search');
    input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        state.nodes.forEach((node) => {
            node.el.classList.remove('match', 'dimmed');
        });
        document.querySelectorAll('.connection').forEach(p => p.classList.remove('dimmed'));

        if (!q) return;

        let matchCount = 0;
        state.nodes.forEach((node) => {
            const labelText = node.data.label.toLowerCase().replace(/\n/g, ' ');
            const detailsText = (node.data.details || [])
                .map(d => (d.title + ' ' + d.text).toLowerCase()).join(' ');
            const descText = (node.data.description || '').toLowerCase();
            if (labelText.includes(q) || detailsText.includes(q) || descText.includes(q)) {
                node.el.classList.add('match');
                matchCount++;
            } else {
                node.el.classList.add('dimmed');
            }
        });
        document.querySelectorAll('.connection').forEach(p => p.classList.add('dimmed'));
    });
}

// ------------------------------------------------------------------
// Botones
// ------------------------------------------------------------------
function setupButtons() {
    document.getElementById('btn-expand').addEventListener('click', () => {
        state.collapsed.clear();
        applyCollapseState();
    });

    document.getElementById('btn-collapse').addEventListener('click', () => {
        // Colapsar las ramas principales
        state.nodes.forEach((node, id) => {
            if (node.depth === 1) state.collapsed.add(id);
        });
        applyCollapseState();
    });

    document.getElementById('btn-reset').addEventListener('click', () => {
        state.pan = { x: 0, y: 0 };
        state.zoom = 1;
        applyTransform(true);
    });

    document.getElementById('close-detail').addEventListener('click', hideDetail);

    // Click en canvas vacío => cerrar panel
    document.getElementById('canvas').addEventListener('click', (e) => {
        if (e.target.id === 'canvas' || e.target.id === 'viewport') {
            hideDetail();
        }
    });

    // ESC cierra panel
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') hideDetail();
    });
}

// ------------------------------------------------------------------
// Init
// ------------------------------------------------------------------
function init() {
    generateStars();
    computePositions(mindMapData);
    renderNodes();
    renderConnections();
    setupPanZoom();
    setupSearch();
    setupButtons();
    applyTransform(false);

    // Animación de entrada: arrancar colapsado y expandir
    requestAnimationFrame(() => {
        applyCollapseState();
    });
}

document.addEventListener('DOMContentLoaded', init);
