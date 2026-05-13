/**
 * Mapa Mental Interactivo - JS Vanilla
 *
 * Renderiza el mapa mental como nodos absolutos posicionados en un viewport
 * que se puede pan/zoom. Las conexiones se dibujan con curvas Bezier en SVG.
 * Soporta hasta 3 niveles de profundidad bajo la raíz.
 */

// ------------------------------------------------------------------
// Estado global
// ------------------------------------------------------------------
const state = {
    nodes: new Map(),       // id -> { data, el, x, y, parentId, depth, color }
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
function generateStars(count = 140) {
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
// Cálculo de posiciones (recursivo, soporta N niveles)
// ------------------------------------------------------------------
function computePositions(data) {
    // Raíz en (0, 0).
    state.nodes.set(data.id, {
        data,
        x: 0,
        y: 0,
        parentId: null,
        depth: 0,
        color: data.color,
    });

    // Ramas principales: cada una en su ángulo, con sus subcategorías distribuidas en `spread`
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

        if (branch.children && branch.children.length) {
            placeChildren(branch, bx, by, branch.angle, {
                spread: branch.spread,
                radius: branch.childRadius,
                depth: 2,
                color: branch.color,
                // parámetros para grandchildren
                gcSpread: branch.grandchildSpread || 55,
                gcRadius: branch.grandchildRadius || 130,
            });
        }
    });
}

/**
 * Coloca los hijos directos de `parent` en un arco alrededor de `outAngle`.
 * Si esos hijos tienen a su vez hijos (grandchildren), los coloca recursivamente
 * usando gcSpread / gcRadius alrededor del ángulo radial padre→hijo.
 */
function placeChildren(parent, px, py, outAngle, opts) {
    const children = parent.children;
    const n = children.length;
    const spread = opts.spread;
    const radius = opts.radius;
    const start = outAngle - spread / 2;
    const step = n > 1 ? spread / (n - 1) : 0;

    children.forEach((child, i) => {
        const angle = n > 1 ? start + step * i : outAngle;
        const cx = px + Math.cos(toRad(angle)) * radius;
        const cy = py + Math.sin(toRad(angle)) * radius;

        state.nodes.set(child.id, {
            data: child,
            x: cx,
            y: cy,
            parentId: parent.id,
            depth: opts.depth,
            color: opts.color,
        });

        // Grandchildren – permitir overrides per-subcategoría
        if (child.children && child.children.length) {
            const gcRadius = child.grandchildRadius ?? opts.gcRadius;
            const gcSpread = child.grandchildSpread ?? opts.gcSpread;
            placeChildren(child, cx, cy, angle, {
                spread: gcSpread,
                radius: gcRadius,
                depth: opts.depth + 1,
                color: opts.color,
                gcSpread,
                gcRadius,
            });
        }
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
        else if (node.depth === 2) el.classList.add('sub');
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

        // Sublabel (opcional, sólo en raíz)
        if (node.data.sublabel) {
            html += `<span class="sublabel">${node.data.sublabel}</span>`;
        }

        // Icono de toggle si tiene hijos (no en raíz ni en hojas)
        if (node.data.children && node.data.children.length > 0 && node.depth > 0 && node.depth < 3) {
            html += `<span class="toggle-icon">▼</span>`;
        }
        el.innerHTML = html;

        el.style.left = node.x + 'px';
        el.style.top = node.y + 'px';

        // Click handler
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
//  - depth 0 (raíz): 22px - rama troncal
//  - depth 1 (categorías): 8px
//  - depth 2 (subcategorías): 2.5px
//  - depth 3 (hojas): 1px
// La rama nace con el ancho del padre y termina con el ancho del hijo.
const BRANCH_WIDTH = { 0: 22, 1: 8, 2: 2.5, 3: 1 };

/**
 * Construye un path SVG cerrado que representa una "rama cónica":
 * un ribbon Bezier relleno que va de ancho w1 (en P1) a ancho w2 (en P2).
 */
function buildTaperedPath(x1, y1, x2, y2, w1, w2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const horizontal = Math.abs(dx) >= Math.abs(dy);

    let c1x, c1y, c2x, c2y, perpX, perpY;

    if (horizontal) {
        c1x = x1 + dx * 0.5; c1y = y1;
        c2x = x2 - dx * 0.5; c2y = y2;
        perpX = 0; perpY = 1;
    } else {
        c1x = x1;            c1y = y1 + dy * 0.5;
        c2x = x2;            c2y = y2 - dy * 0.5;
        perpX = 1; perpY = 0;
    }

    const hw1 = w1 / 2;
    const hw2 = w2 / 2;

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

    // Hojas (depth 3) o raíz sin children-toggle => panel
    const hasChildren = node.data.children && node.data.children.length > 0;

    if (hasChildren && node.depth >= 1 && node.depth <= 2) {
        toggleCollapse(id);
    } else if (node.data.details && node.data.details.length > 0) {
        showDetail(id);
    } else if (node.depth === 0) {
        showDetail(id);
    } else {
        // Hojas: mostrar info contextual breve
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
    state.nodes.forEach((node, id) => {
        let hidden = false;
        let cur = node.parentId;
        while (cur) {
            if (state.collapsed.has(cur)) { hidden = true; break; }
            cur = state.nodes.get(cur).parentId;
        }
        if (hidden) node.el.classList.add('hidden');
        else node.el.classList.remove('hidden');

        if (state.collapsed.has(id)) node.el.classList.add('collapsed');
        else node.el.classList.remove('collapsed');
    });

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

    // Breadcrumb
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

    // Si tiene hijos (subcategoría con hojas), mostrarlos como lista
    if (node.data.children && node.data.children.length > 0 && node.depth >= 2) {
        html += '<ul>';
        node.data.children.forEach((c) => {
            html += `<li>${c.label}</li>`;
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
        const newZoom = Math.max(0.25, Math.min(2.5, state.zoom + delta));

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
            state.zoom = Math.max(0.25, Math.min(2.5, pinchStart.zoom * (dist / pinchStart.dist)));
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

        state.nodes.forEach((node) => {
            const labelText = node.data.label.toLowerCase().replace(/\n/g, ' ');
            const detailsText = (node.data.details || [])
                .map(d => (d.title + ' ' + d.text).toLowerCase()).join(' ');
            const descText = (node.data.description || '').toLowerCase();
            if (labelText.includes(q) || detailsText.includes(q) || descText.includes(q)) {
                node.el.classList.add('match');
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
        // Colapsar las ramas principales (depth 1)
        state.nodes.forEach((node, id) => {
            if (node.depth === 1) state.collapsed.add(id);
        });
        applyCollapseState();
    });

    document.getElementById('btn-reset').addEventListener('click', () => {
        autoFitZoom();
        applyTransform(true);
    });

    document.getElementById('close-detail').addEventListener('click', hideDetail);

    document.getElementById('canvas').addEventListener('click', (e) => {
        if (e.target.id === 'canvas' || e.target.id === 'viewport') {
            hideDetail();
        }
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') hideDetail();
    });
}

// ------------------------------------------------------------------
// Auto-fit: calcula el zoom inicial para que todo el mapa entre en pantalla
// ------------------------------------------------------------------
function autoFitZoom() {
    // Calcular el bounding box del contenido
    let minX = 0, maxX = 0, minY = 0, maxY = 0;
    state.nodes.forEach((node) => {
        if (node.x < minX) minX = node.x;
        if (node.x > maxX) maxX = node.x;
        if (node.y < minY) minY = node.y;
        if (node.y > maxY) maxY = node.y;
    });

    // Margen para que las pills no queden cortadas
    const PAD = 180;
    const w = (maxX - minX) + PAD * 2;
    const h = (maxY - minY) + PAD * 2;

    const canvas = document.getElementById('canvas');
    const cw = canvas.clientWidth;
    const ch = canvas.clientHeight - 60; // topbar

    const zoomX = cw / w;
    const zoomY = ch / h;
    state.zoom = Math.min(zoomX, zoomY, 1);
    state.zoom = Math.max(state.zoom, 0.35);

    // Centrar el bounding box dentro del canvas
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    state.pan.x = -cx * state.zoom;
    state.pan.y = -cy * state.zoom;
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
    autoFitZoom();
    applyTransform(false);

    requestAnimationFrame(() => {
        applyCollapseState();
    });

    // Re-fit en resize
    window.addEventListener('resize', () => {
        // Sólo re-ajustar si el usuario no ha tocado pan/zoom recientemente.
        // Simple: recalculamos siempre que cambie la ventana.
        autoFitZoom();
        applyTransform(true);
    });
}

document.addEventListener('DOMContentLoaded', init);
