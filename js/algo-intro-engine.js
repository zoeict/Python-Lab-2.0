/* ============================================================
   PYTHON LAB — AlgoIntroEngine (Soft Rounded Isometric 3D)
   Reusable, data-driven concept visualizer engine
   ============================================================ */
(function (global) {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  // --- 1. Core Isometric 3D Math & Rounded SVG Primitives ---

  function isoProject(x, y, z, opts) {
    const o = opts || {};
    const ox = o.ox != null ? o.ox : 320;
    const oy = o.oy != null ? o.oy : 210;
    const sx = o.sx != null ? o.sx : 44;
    const sy = o.sy != null ? o.sy : 24;
    const sz = o.sz != null ? o.sz : 30;
    return {
      x: ox + (x - y) * sx,
      y: oy + (x + y) * sy - z * sz
    };
  }

  /**
   * Convert polygon vertices into a smooth rounded SVG path using quadratic Bezier corners (Q).
   */
  function roundedIsoPath(points, radius) {
    if (!points || points.length < 3) return '';
    const rMax = radius != null ? radius : 6;
    const n = points.length;
    let d = '';
    for (let i = 0; i < n; i++) {
      const prev = points[(i - 1 + n) % n];
      const curr = points[i];
      const next = points[(i + 1) % n];

      const v1x = prev.x - curr.x;
      const v1y = prev.y - curr.y;
      const len1 = Math.hypot(v1x, v1y) || 1;

      const v2x = next.x - curr.x;
      const v2y = next.y - curr.y;
      const len2 = Math.hypot(v2x, v2y) || 1;

      const r = Math.min(rMax, len1 * 0.34, len2 * 0.34);
      const p1x = curr.x + (v1x / len1) * r;
      const p1y = curr.y + (v1y / len1) * r;
      const p2x = curr.x + (v2x / len2) * r;
      const p2y = curr.y + (v2y / len2) * r;

      if (i === 0) {
        d += `M ${p1x.toFixed(2)} ${p1y.toFixed(2)} `;
      } else {
        d += `L ${p1x.toFixed(2)} ${p1y.toFixed(2)} `;
      }
      d += `Q ${curr.x.toFixed(2)} ${curr.y.toFixed(2)} ${p2x.toFixed(2)} ${p2y.toFixed(2)} `;
    }
    return d + 'Z';
  }

  function blockPalette(state) {
    switch (state) {
      case 'active':
        return {
          top: 'var(--algo-block-active-top)',
          left: 'var(--algo-block-active-left)',
          right: 'var(--algo-block-active-right)',
          stroke: 'var(--algo-block-active-stroke)',
          ink: '#111111'
        };
      case 'shifted':
        return {
          top: 'var(--algo-block-shifted-top)',
          left: 'var(--algo-block-shifted-left)',
          right: 'var(--algo-block-shifted-right)',
          stroke: 'var(--algo-block-shifted-stroke)',
          ink: 'var(--algo-ink)'
        };
      case 'done':
        return {
          top: 'var(--algo-block-done-top)',
          left: 'var(--algo-block-done-left)',
          right: 'var(--algo-block-done-right)',
          stroke: 'var(--algo-block-done-stroke)',
          ink: 'var(--algo-ink)'
        };
      case 'aux':
        return {
          top: 'var(--algo-block-aux-top)',
          left: 'var(--algo-block-aux-left)',
          right: 'var(--algo-block-aux-right)',
          stroke: 'var(--algo-block-aux-stroke)',
          ink: 'var(--algo-ink)'
        };
      case 'dimmed':
        return {
          top: 'var(--algo-block-dim-top)',
          left: 'var(--algo-block-dim-left)',
          right: 'var(--algo-block-dim-right)',
          stroke: 'var(--algo-block-dim-stroke)',
          ink: 'var(--algo-ink-muted)'
        };
      case 'base':
        return {
          top: 'var(--algo-base-top)',
          left: 'var(--algo-base-left)',
          right: 'var(--algo-base-right)',
          stroke: 'var(--algo-base-stroke)',
          ink: 'var(--algo-ink-muted)'
        };
      case 'ghost':
        return {
          top: 'var(--algo-primary-soft)',
          left: 'var(--algo-primary-soft)',
          right: 'var(--algo-primary-soft)',
          stroke: 'var(--algo-block-active-stroke)',
          ink: 'var(--algo-ink)',
          ghost: true
        };
      default:
        return {
          top: 'var(--algo-block-idle-top)',
          left: 'var(--algo-block-idle-left)',
          right: 'var(--algo-block-idle-right)',
          stroke: 'var(--algo-block-idle-stroke)',
          ink: 'var(--algo-ink)'
        };
    }
  }

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /**
   * Draw a soft rounded isometric 3D block with 3 faces, optional hatch, label, index, and badge.
   */
  function drawRoundedIsoBlock(cfg, projOpts) {
    const x = cfg.x || 0;
    const y = cfg.y || 0;
    const z = (cfg.z || 0) + (cfg.lift || 0);
    const w = cfg.w != null ? cfg.w : 0.92;
    const d = cfg.d != null ? cfg.d : 0.92;
    const h = cfg.h != null ? cfg.h : 0.72;
    const rad = cfg.radius != null ? cfg.radius : 6;
    const pal = blockPalette(cfg.state || 'idle');

    // 8 vertices of the 3D box
    const t0 = isoProject(x, y, z + h, projOpts);
    const t1 = isoProject(x + w, y, z + h, projOpts);
    const t2 = isoProject(x + w, y + d, z + h, projOpts);
    const t3 = isoProject(x, y + d, z + h, projOpts);

    const b1 = isoProject(x + w, y, z, projOpts);
    const b2 = isoProject(x + w, y + d, z, projOpts);
    const b3 = isoProject(x, y + d, z, projOpts);

    const topPath = roundedIsoPath([t0, t1, t2, t3], rad);
    const leftPath = roundedIsoPath([t3, t2, b2, b3], Math.max(4, rad - 1));
    const rightPath = roundedIsoPath([t2, t1, b1, b2], Math.max(4, rad - 1));

    const centerTop = isoProject(x + w / 2, y + d / 2, z + h, projOpts);
    const leftFaceCenter = isoProject(x + w / 2, y + d, z + h * 0.44, projOpts);
    const opacity = cfg.state === 'dimmed' ? 0.45 : (pal.ghost ? 0.72 : 1);
    const dashAttr = pal.ghost ? ' stroke-dasharray="5 4"' : '';
    const filterAttr = (cfg.state === 'base' || cfg.state === 'dimmed') ? '' : ' filter="url(#algoSoftShadow)"';
    const animClass = cfg.pop ? ' algo-intro-pop' : '';

    let svg = `<g class="algo-intro-anim-group${animClass}" opacity="${opacity}"${filterAttr}>`;
    svg += `<path d="${leftPath}" fill="${pal.left}" stroke="${pal.stroke}" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"${dashAttr}/>`;
    svg += `<path d="${rightPath}" fill="${pal.right}" stroke="${pal.stroke}" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"${dashAttr}/>`;
    svg += `<path d="${topPath}" fill="${pal.top}" stroke="${pal.stroke}" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round"${dashAttr}/>`;

    if (cfg.hatched) {
      svg += `<path d="${topPath}" fill="url(#algoHatchPattern)" opacity="0.55"/>`;
      svg += `<path d="${leftPath}" fill="url(#algoHatchPattern)" opacity="0.35"/>`;
    }

    if (cfg.label != null && cfg.label !== '') {
      const fSize = cfg.fontSize || (String(cfg.label).length > 5 ? 11 : 13.5);
      const labelY = cfg.sublabel ? centerTop.y - 2 : centerTop.y + 4;
      svg += `<text x="${centerTop.x.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" fill="${pal.ink}" font-family="var(--font-code, monospace)" font-size="${fSize}" font-weight="700">${escHtml(cfg.label)}</text>`;
    }

    if (cfg.sublabel != null && cfg.sublabel !== '') {
      svg += `<text x="${centerTop.x.toFixed(1)}" y="${(centerTop.y + 11).toFixed(1)}" text-anchor="middle" fill="${pal.ink}" opacity="0.72" font-family="var(--font-code, monospace)" font-size="9.5" font-weight="600">${escHtml(cfg.sublabel)}</text>`;
    }

    if (cfg.indexLabel != null && cfg.indexLabel !== '') {
      svg += `<text x="${leftFaceCenter.x.toFixed(1)}" y="${(leftFaceCenter.y + 3.5).toFixed(1)}" text-anchor="middle" fill="var(--algo-ink-muted)" font-family="var(--font-code, monospace)" font-size="10" font-weight="700">${escHtml(cfg.indexLabel)}</text>`;
    }

    if (cfg.badge != null && cfg.badge !== '') {
      svg += drawRoundOrderBadge({ x: centerTop.x + 18, y: centerTop.y - 16, text: cfg.badge, tone: cfg.badgeTone || 'primary' });
    }

    svg += '</g>';
    return { svg, centerTop, leftFaceCenter, topPts: [t0, t1, t2, t3] };
  }

  function drawSoftPointerPill(cfg) {
    const text = String(cfg.text || '');
    const x = cfg.x || 0;
    const y = cfg.y || 0;
    const w = Math.max(46, text.length * 7.8 + 18);
    const h = 22;
    const rx = 11;
    let fill = 'var(--algo-pill-bg)';
    let stroke = 'var(--algo-pill-stroke)';
    let ink = 'var(--algo-ink)';

    if (cfg.tone === 'primary') {
      fill = 'var(--algo-primary)';
      stroke = 'var(--algo-block-active-stroke)';
      ink = '#111111';
    } else if (cfg.tone === 'secondary') {
      fill = 'var(--algo-secondary-soft)';
      stroke = 'var(--algo-secondary)';
      ink = 'var(--algo-secondary-ink)';
    } else if (cfg.tone === 'tertiary') {
      fill = 'var(--algo-tertiary-soft)';
      stroke = 'var(--algo-tertiary)';
      ink = 'var(--algo-tertiary-ink)';
    } else if (cfg.tone === 'warn') {
      fill = 'var(--algo-err-soft)';
      stroke = 'var(--algo-err)';
      ink = 'var(--algo-err)';
    }

    let svg = '<g class="algo-intro-pop">';
    if (cfg.tx != null && cfg.ty != null) {
      svg += `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${cfg.tx.toFixed(1)}" y2="${cfg.ty.toFixed(1)}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="3 3"/>`;
      svg += `<circle cx="${cfg.tx.toFixed(1)}" cy="${cfg.ty.toFixed(1)}" r="3.2" fill="${stroke}"/>`;
    }
    svg += `<rect x="${(x - w / 2).toFixed(1)}" y="${(y - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h}" rx="${rx}" ry="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.35" filter="url(#algoSoftShadow)"/>`;
    svg += `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle" fill="${ink}" font-family="var(--font-code, monospace)" font-size="10.8" font-weight="700">${escHtml(text)}</text>`;
    svg += '</g>';
    return svg;
  }

  function drawCurvedFlowArrow(cfg) {
    const x1 = cfg.x1, y1 = cfg.y1, x2 = cfg.x2, y2 = cfg.y2;
    const lift = cfg.lift != null ? cfg.lift : -38;
    const mx = (x1 + x2) / 2 + (cfg.dx || 0);
    const my = (y1 + y2) / 2 + lift;
    const stroke = cfg.active
      ? 'var(--algo-block-active-stroke)'
      : (cfg.tone === 'secondary' ? 'var(--algo-secondary)' : (cfg.tone === 'tertiary' ? 'var(--algo-tertiary-ink)' : 'var(--algo-stroke)'));
    const width = cfg.active ? 2.4 : 1.7;
    const marker = cfg.active ? 'url(#algoArrowActive)' : (cfg.tone === 'secondary' ? 'url(#algoArrowSec)' : 'url(#algoArrowIdle)');
    const cls = cfg.dashed ? ' class="algo-intro-flow-dash"' : '';
    const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;

    let svg = '<g>';
    svg += `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" marker-end="${marker}"${cls}/>`;
    if (cfg.animatedDot) {
      svg += `<circle r="4.2" fill="var(--algo-primary)" stroke="var(--algo-block-active-stroke)" stroke-width="1.4"><animateMotion dur="1.3s" repeatCount="indefinite" path="${d}"/></circle>`;
    }
    if (cfg.label) {
      const lx = mx;
      const ly = my - 4;
      svg += drawSoftPointerPill({ x: lx, y: ly, text: cfg.label, tone: cfg.active ? 'primary' : (cfg.tone || 'default') });
    }
    svg += '</g>';
    return svg;
  }

  function drawRoundOrderBadge(cfg) {
    const fill = cfg.tone === 'secondary' ? 'var(--algo-secondary)' : 'var(--algo-primary)';
    const stroke = cfg.tone === 'secondary' ? 'var(--algo-secondary-ink)' : 'var(--algo-block-active-stroke)';
    return `<g class="algo-intro-pop">
      <circle cx="${cfg.x.toFixed(1)}" cy="${cfg.y.toFixed(1)}" r="10.5" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>
      <text x="${cfg.x.toFixed(1)}" y="${(cfg.y + 3.6).toFixed(1)}" text-anchor="middle" fill="#111111" font-family="var(--font-code, monospace)" font-size="10" font-weight="800">${escHtml(cfg.text)}</text>
    </g>`;
  }

  function drawIsoGridBackdrop(vw, vh) {
    let lines = '<g opacity="0.9">';
    const step = 36;
    for (let i = -8; i <= 18; i++) {
      const x1 = i * step;
      lines += `<line x1="${x1}" y1="0" x2="${x1 + vh * 1.73}" y2="${vh}" stroke="var(--algo-grid-line)" stroke-width="1"/>`;
      lines += `<line x1="${x1}" y1="${vh}" x2="${x1 + vh * 1.73}" y2="0" stroke="var(--algo-grid-line)" stroke-width="1"/>`;
    }
    lines += '</g>';
    return lines;
  }

  // --- 2. Scene Renderers (All 12 Term 2 Metaphors) ---

  function renderSceneSvg(topic, step) {
    const vw = 640;
    const vh = 400;
    const sc = step.scene || {};
    let body = drawIsoGridBackdrop(vw, vh);

    switch (topic.sceneType) {
      case 'nested_loop':
        body += renderNestedLoopScene(sc);
        break;
      case 'matrix_2d':
        body += renderMatrix2DScene(sc);
        break;
      case 'matrix_to_1d':
        body += renderMatrixTo1DScene(sc);
        break;
      case 'call_stack':
        body += renderCallStackScene(sc);
        break;
      case 'scope_memory':
        body += renderScopeMemoryScene(sc);
        break;
      case 'stack_pillar':
        body += renderStackPillarScene(sc);
        break;
      case 'circular_queue':
        body += renderCircularQueueScene(sc);
        break;
      case 'linked_list':
        body += renderLinkedListScene(sc);
        break;
      case 'binary_search':
        body += renderBinarySearchScene(sc);
        break;
      case 'sort_array':
        body += renderSortArrayScene(sc);
        break;
      case 'string_file':
        body += renderStringFileScene(sc);
        break;
      default:
        body += renderSortArrayScene(sc);
    }

    return `<svg class="algo-intro-svg" viewBox="0 0 ${vw} ${vh}" role="img" aria-label="${escHtml(topic.title)}">
      <defs>
        <filter id="algoSoftShadow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#000000" flood-opacity="0.12"/>
        </filter>
        <pattern id="algoHatchPattern" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="var(--algo-block-active-stroke)" stroke-width="2" opacity="0.28"/>
        </pattern>
        <marker id="algoArrowActive" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--algo-block-active-stroke)"/>
        </marker>
        <marker id="algoArrowSec" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--algo-secondary)"/>
        </marker>
        <marker id="algoArrowIdle" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--algo-stroke)"/>
        </marker>
      </defs>
      ${body}
    </svg>`;
  }

  // Ch 12: Nested Loop Dual Track + Output Grid
  function renderNestedLoopScene(sc) {
    let svg = '';
    // Left: Rounded racetrack ovals (Outer i & Inner j)
    const outerActive = sc.phase === 'outer';
    const innerActive = sc.phase === 'inner' || sc.phase === 'body';
    svg += `<rect x="34" y="76" width="230" height="236" rx="46" ry="46" fill="var(--algo-bg-card)" stroke="${outerActive ? 'var(--algo-block-active-stroke)' : 'var(--algo-stroke)'}" stroke-width="${outerActive ? 3 : 1.8}" filter="url(#algoSoftShadow)"/>`;
    svg += `<text x="149" y="102" text-anchor="middle" fill="var(--algo-ink-sub)" font-family="var(--font-code, monospace)" font-size="11.5" font-weight="700">外循環 for i in range(1, 4)</text>`;

    svg += `<rect x="64" y="128" width="170" height="148" rx="34" ry="34" fill="var(--algo-bg-surface)" stroke="${innerActive ? 'var(--algo-block-active-stroke)' : 'var(--algo-stroke)'}" stroke-width="${innerActive ? 2.6 : 1.6}" ${innerActive ? 'class="algo-intro-flow-dash"' : ''}/>`;
    svg += `<text x="149" y="156" text-anchor="middle" fill="var(--algo-ink-sub)" font-family="var(--font-code, monospace)" font-size="11" font-weight="700">內循環 for j in range(1, 3)</text>`;

    // Glowing runner dot
    const dotPos = sc.dotPos || { x: 64, y: 200 };
    svg += `<circle cx="${dotPos.x}" cy="${dotPos.y}" r="8" fill="var(--algo-primary)" stroke="var(--algo-block-active-stroke)" stroke-width="2" filter="url(#algoSoftShadow)"/>`;

    if (sc.iVal != null) {
      svg += drawSoftPointerPill({ x: 110, y: 210, text: `i = ${sc.iVal}`, tone: outerActive ? 'primary' : 'tertiary' });
    }
    if (sc.jVal != null) {
      svg += drawSoftPointerPill({ x: 188, y: 210, text: `j = ${sc.jVal}`, tone: innerActive ? 'primary' : 'default' });
    }
    if (sc.runs != null) {
      svg += drawSoftPointerPill({ x: 149, y: 248, text: `已執行 ${sc.runs} / 6 次`, tone: sc.runs === 6 ? 'secondary' : 'default' });
    }

    // Right: Isometric 3x2 output block grid
    const proj = { ox: 448, oy: 120, sx: 46, sy: 25, sz: 28 };
    const filled = sc.filled || [];
    const cur = sc.current || null;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 2; c++) {
        const key = `${r + 1},${c + 1}`;
        const isCur = cur === key;
        const isDone = filled.includes(key);
        const state = isCur ? 'active' : (isDone ? 'done' : 'idle');
        const blk = drawRoundedIsoBlock({
          x: c * 1.15,
          y: r * 1.15,
          z: 0,
          w: 0.96,
          d: 0.96,
          h: isCur ? 0.85 : 0.58,
          lift: isCur ? 0.25 : 0,
          label: `(${r + 1},${c + 1})`,
          state,
          pop: isCur
        }, proj);
        svg += blk.svg;
      }
    }
    svg += drawSoftPointerPill({ x: 462, y: 66, text: '產出矩陣 (3 × 2 = 6)', tone: 'default' });
    return svg;
  }

  // Ch 13: 2D Matrix Row-Major Scan
  function renderMatrix2DScene(sc) {
    let svg = '';
    const proj = { ox: 270, oy: 112, sx: 50, sy: 27, sz: 28 };
    const grid = sc.grid || [[70, 80, 90], [60, 85, 75], [95, 88, 92]];
    const activeCell = sc.activeCell || null; // [r, c]
    const activeRow = sc.activeRow;
    const visited = sc.visited || [];

    // Row/Col axis labels
    for (let r = 0; r < grid.length; r++) {
      const p = isoProject(-0.55, r * 1.15 + 0.45, 0.3, proj);
      svg += `<text x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}" text-anchor="middle" fill="${activeRow === r ? 'var(--algo-primary-text)' : 'var(--algo-ink-muted)'}" font-family="var(--font-code, monospace)" font-size="11" font-weight="700">row ${r}</text>`;
    }
    for (let c = 0; c < grid[0].length; c++) {
      const p = isoProject(c * 1.15 + 0.45, -0.5, 0.3, proj);
      svg += `<text x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}" text-anchor="middle" fill="${activeCell && activeCell[1] === c ? 'var(--algo-primary-text)' : 'var(--algo-ink-muted)'}" font-family="var(--font-code, monospace)" font-size="11" font-weight="700">col ${c}</text>`;
    }

    let activeTop = null;
    for (let r = 0; r < grid.length; r++) {
      for (let c = 0; c < grid[r].length; c++) {
        const key = `${r},${c}`;
        const isAct = activeCell && activeCell[0] === r && activeCell[1] === c;
        const isVis = visited.includes(key);
        const state = isAct ? 'active' : (isVis ? 'done' : (activeRow === r ? 'shifted' : 'idle'));
        const blk = drawRoundedIsoBlock({
          x: c * 1.15,
          y: r * 1.15,
          z: 0,
          w: 0.96,
          d: 0.96,
          h: isAct ? 0.88 : 0.62,
          lift: isAct ? 0.28 : 0,
          label: grid[r][c],
          sublabel: `[${r}][${c}]`,
          state,
          pop: isAct
        }, proj);
        svg += blk.svg;
        if (isAct) activeTop = blk.centerTop;
      }
    }

    // Right-side accumulator 3D block
    const sumBlk = drawRoundedIsoBlock({
      x: 4.1,
      y: 0.8,
      z: 0,
      w: 1.25,
      d: 1.25,
      h: 0.9,
      label: sc.rowSum != null ? sc.rowSum : 0,
      sublabel: 'row_sum',
      state: sc.sumChanged ? 'aux' : 'idle',
      pop: !!sc.sumChanged
    }, proj);
    svg += sumBlk.svg;

    if (activeTop && sc.sumChanged) {
      svg += drawCurvedFlowArrow({
        x1: activeTop.x + 16,
        y1: activeTop.y - 8,
        x2: sumBlk.centerTop.x - 16,
        y2: sumBlk.centerTop.y - 10,
        lift: -48,
        active: true,
        animatedDot: true,
        label: `+ ${grid[activeCell[0]][activeCell[1]]}`
      });
    }

    if (activeCell && activeTop) {
      svg += drawSoftPointerPill({
        x: activeTop.x - 10,
        y: activeTop.y - 44,
        tx: activeTop.x,
        ty: activeTop.y - 12,
        text: `A[${activeCell[0]}][${activeCell[1]}]`,
        tone: 'primary'
      });
    }
    return svg;
  }

  // Ch 14: 2D -> 1D Flattening & Symmetry Mapping
  function renderMatrixTo1DScene(sc) {
    let svg = '';
    const projTop = { ox: 255, oy: 74, sx: 46, sy: 24, sz: 24 };
    const grid = sc.grid || [['X', 'O', 'X'], ['O', 'X', 'O']];
    const flat = sc.flat || ['', '', '', '', '', ''];
    const activeRC = sc.activeRC || null;
    const targetIdx = sc.targetIdx;

    let srcPt = null;
    let dstPt = null;

    // 2x3 matrix above
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        const isAct = activeRC && activeRC[0] === r && activeRC[1] === c;
        const idx = r * 3 + c;
        const isDone = flat[idx] !== '' && !isAct;
        const blk = drawRoundedIsoBlock({
          x: c * 1.15,
          y: r * 1.15,
          z: 0,
          w: 0.96,
          d: 0.96,
          h: 0.62,
          lift: isAct ? 0.25 : 0,
          label: grid[r][c],
          sublabel: `[${r}][${c}]`,
          state: isAct ? 'active' : (isDone ? 'done' : 'idle'),
          pop: isAct
        }, projTop);
        svg += blk.svg;
        if (isAct) srcPt = blk.centerTop;
      }
    }

    // 1D continuous 6-slot base below
    const projBot = { ox: 120, oy: 282, sx: 40, sy: 20, sz: 24 };
    for (let k = 0; k < 6; k++) {
      const isTgt = targetIdx === k;
      const val = flat[k];
      const state = isTgt ? 'active' : (val ? 'done' : 'base');
      const blk = drawRoundedIsoBlock({
        x: k * 1.08,
        y: 0,
        z: 0,
        w: 0.95,
        d: 0.95,
        h: val || isTgt ? 0.65 : 0.35,
        lift: isTgt ? 0.22 : 0,
        label: val || '·',
        indexLabel: String(k),
        state,
        pop: isTgt
      }, projBot);
      svg += blk.svg;
      if (isTgt) dstPt = blk.centerTop;
    }

    if (srcPt && dstPt) {
      svg += drawCurvedFlowArrow({
        x1: srcPt.x,
        y1: srcPt.y + 8,
        x2: dstPt.x,
        y2: dstPt.y - 12,
        lift: 14,
        dx: 28,
        active: true,
        animatedDot: true,
        label: sc.formulaLabel || `idx = ${targetIdx}`
      });
    }
    svg += drawSoftPointerPill({ x: 528, y: 84, text: '2D 矩陣 (2×3)', tone: 'default' });
    svg += drawSoftPointerPill({ x: 530, y: 318, text: '1D 連續陣列 flat[0..5]', tone: 'tertiary' });
    return svg;
  }

  // Ch 15: Call Stack Layered 3D Frames
  function renderCallStackScene(sc) {
    let svg = '';
    const proj = { ox: 280, oy: 266, sx: 48, sy: 24, sz: 34 };
    const frames = sc.frames || [];
    const centers = {};

    frames.forEach((f, idx) => {
      const blk = drawRoundedIsoBlock({
        x: 0,
        y: 0,
        z: idx * 1.45,
        w: 2.8,
        d: 1.7,
        h: 0.92,
        radius: 10,
        label: f.name,
        sublabel: f.vars,
        state: f.state || 'idle',
        pop: !!f.pop
      }, proj);
      svg += blk.svg;
      centers[f.id] = blk.centerTop;
    });

    if (sc.callArrow && centers.main && centers.fn) {
      svg += drawCurvedFlowArrow({
        x1: centers.main.x - 105,
        y1: centers.main.y,
        x2: centers.fn.x - 105,
        y2: centers.fn.y,
        dx: -42,
        lift: 0,
        active: true,
        animatedDot: true,
        label: sc.callArrow
      });
    }
    if (sc.returnArrow && centers.fn && centers.main) {
      svg += drawCurvedFlowArrow({
        x1: centers.fn.x + 105,
        y1: centers.fn.y,
        x2: centers.main.x + 105,
        y2: centers.main.y,
        dx: 46,
        lift: 0,
        active: true,
        tone: 'secondary',
        animatedDot: true,
        label: sc.returnArrow
      });
    }
    if (sc.statusPill) {
      svg += drawSoftPointerPill({ x: 500, y: 74, text: sc.statusPill, tone: sc.statusTone || 'primary' });
    }
    return svg;
  }

  // Ch 16: Global vs Local Scope Memory Platforms
  function renderScopeMemoryScene(sc) {
    let svg = '';
    // Two rounded platforms
    svg += `<rect x="34" y="54" width="268" height="292" rx="22" fill="var(--algo-bg-card)" stroke="var(--algo-stroke)" stroke-width="1.6" filter="url(#algoSoftShadow)"/>`;
    svg += `<text x="168" y="82" text-anchor="middle" fill="var(--algo-ink)" font-family="var(--font-ui, sans-serif)" font-size="12.5" font-weight="800">全程空間（Global Scope）</text>`;

    svg += `<rect x="338" y="54" width="268" height="292" rx="22" fill="var(--algo-bg-card)" stroke="${sc.localActive ? 'var(--algo-block-active-stroke)' : 'var(--algo-stroke)'}" stroke-width="${sc.localActive ? 2.4 : 1.6}" stroke-dasharray="${sc.localReleased ? '6 5' : 'none'}" opacity="${sc.localReleased ? 0.5 : 1}" filter="url(#algoSoftShadow)"/>`;
    svg += `<text x="472" y="82" text-anchor="middle" fill="var(--algo-ink)" font-family="var(--font-ui, sans-serif)" font-size="12.5" font-weight="800">局部空間（Local: add_bonus）</text>`;

    const projL = { ox: 158, oy: 150, sx: 42, sy: 22, sz: 24 };
    const projR = { ox: 462, oy: 150, sx: 42, sy: 22, sz: 24 };
    const pts = {};

    (sc.globals || []).forEach((g, idx) => {
      const blk = drawRoundedIsoBlock({
        x: 0,
        y: idx * 1.75,
        z: 0,
        w: 1.5,
        d: 1.05,
        h: 0.72,
        label: g.val,
        sublabel: g.name,
        state: g.state || 'idle',
        pop: !!g.pop
      }, projL);
      svg += blk.svg;
      pts['g_' + g.name] = blk.centerTop;
    });

    (sc.locals || []).forEach((l, idx) => {
      const blk = drawRoundedIsoBlock({
        x: 0,
        y: idx * 1.75,
        z: 0,
        w: 1.5,
        d: 1.05,
        h: 0.72,
        label: l.val,
        sublabel: l.name,
        state: l.state || 'idle',
        pop: !!l.pop
      }, projR);
      svg += blk.svg;
      pts['l_' + l.name] = blk.centerTop;
    });

    if (sc.link && pts[sc.link.from] && pts[sc.link.to]) {
      const p1 = pts[sc.link.from];
      const p2 = pts[sc.link.to];
      svg += drawCurvedFlowArrow({
        x1: p1.x,
        y1: p1.y,
        x2: p2.x,
        y2: p2.y,
        lift: -44,
        active: true,
        animatedDot: true,
        label: sc.link.label
      });
    }
    return svg;
  }

  // Ch 17: Vertical Stack Pillar (LIFO)
  function renderStackPillarScene(sc) {
    let svg = '';
    const proj = { ox: 300, oy: 300, sx: 44, sy: 23, sz: 42 };
    const items = sc.items || [];
    const maxCap = sc.maxCap || 4;

    // Base platform
    svg += drawRoundedIsoBlock({ x: -0.3, y: -0.3, z: -0.45, w: 2.1, d: 1.8, h: 0.42, state: 'base', label: 'STACK' }, proj).svg;

    // Capacity frame outline (rounded vertical guide rails)
    const railLBot = isoProject(0, 1.2, 0, proj);
    const railLTop = isoProject(0, 1.2, maxCap + 0.2, proj);
    const railRBot = isoProject(1.5, 0, 0, proj);
    const railRTop = isoProject(1.5, 0, maxCap + 0.2, proj);
    svg += `<line x1="${railLBot.x}" y1="${railLBot.y}" x2="${railLTop.x}" y2="${railLTop.y}" stroke="var(--algo-stroke)" stroke-width="2" stroke-linecap="round" stroke-dasharray="5 5"/>`;
    svg += `<line x1="${railRBot.x}" y1="${railRBot.y}" x2="${railRTop.x}" y2="${railRTop.y}" stroke="var(--algo-stroke)" stroke-width="2" stroke-linecap="round" stroke-dasharray="5 5"/>`;

    // Hatched capacity roof when full/overflow
    if (sc.showLimit) {
      svg += drawRoundedIsoBlock({
        x: 0, y: 0, z: maxCap + 0.05, w: 1.5, d: 1.2, h: 0.28,
        state: 'ghost', hatched: true, label: 'MAX = 4'
      }, proj).svg;
    }

    // Stack items
    let topCenter = isoProject(0.75, 0.6, 0.2, proj);
    items.forEach((it, idx) => {
      const blk = drawRoundedIsoBlock({
        x: 0, y: 0, z: idx * 0.96, w: 1.5, d: 1.2, h: 0.78,
        label: it.val,
        indexLabel: String(idx),
        state: it.state || 'idle',
        pop: !!it.pop
      }, proj);
      svg += blk.svg;
      if (idx === items.length - 1) topCenter = blk.centerTop;
    });

    // Flying incoming/outgoing block
    if (sc.flying) {
      const f = sc.flying;
      const fBlk = drawRoundedIsoBlock({
        x: f.dir === 'in' ? -2.3 : 2.5,
        y: 0,
        z: maxCap - 0.3,
        w: 1.35,
        d: 1.1,
        h: 0.72,
        label: f.val,
        state: f.state || 'active',
        pop: true
      }, proj);
      svg += fBlk.svg;
      const targetPt = isoProject(0.75, 0.6, Math.min(maxCap, items.length) * 0.96 + 0.5, proj);
      svg += drawCurvedFlowArrow({
        x1: f.dir === 'in' ? fBlk.centerTop.x + 28 : targetPt.x + 28,
        y1: f.dir === 'in' ? fBlk.centerTop.y - 6 : targetPt.y - 12,
        x2: f.dir === 'in' ? targetPt.x - 16 : fBlk.centerTop.x - 24,
        y2: f.dir === 'in' ? targetPt.y - 16 : fBlk.centerTop.y - 6,
        lift: -36,
        active: true,
        animatedDot: true,
        label: f.dir === 'in' ? 'PUSH' : 'POP'
      });
    }

    // Sliding top pointer
    const topIdx = sc.top != null ? sc.top : items.length - 1;
    const ptrY = items.length > 0 ? topCenter.y : 292;
    svg += drawSoftPointerPill({
      x: 132,
      y: ptrY,
      tx: 238,
      ty: ptrY,
      text: `top = ${topIdx}`,
      tone: 'primary'
    });

    // In-canvas OPERATIONS HUD bar
    const ops = ['PUSH', 'POP', 'OVERFLOW'];
    ops.forEach((op, idx) => {
      const isAct = sc.activeOp === op;
      svg += drawSoftPointerPill({
        x: 525,
        y: 112 + idx * 36,
        text: op,
        tone: isAct ? (op === 'OVERFLOW' ? 'warn' : 'primary') : 'default'
      });
    });

    return svg;
  }

  // Ch 18: Circular Queue (4-slot ring)
  function renderCircularQueueScene(sc) {
    let svg = '';
    const proj = { ox: 320, oy: 120, sx: 58, sy: 30, sz: 28 };
    const coords = [
      { x: 0, y: 0 },
      { x: 1.8, y: 0 },
      { x: 1.8, y: 1.8 },
      { x: 0, y: 1.8 }
    ];
    const slots = sc.slots || ['', '', '', ''];
    const centers = [];

    // Soft circular ring track underneath
    const ringPts = coords.map((c) => isoProject(c.x + 0.55, c.y + 0.55, 0.1, proj));
    svg += `<path d="${roundedIsoPath(ringPts, 28)}" fill="none" stroke="var(--algo-stroke)" stroke-width="5" opacity="0.45"/>`;

    coords.forEach((c, idx) => {
      const val = slots[idx];
      const isActive = sc.activeSlot === idx;
      const state = isActive ? 'active' : (val ? 'done' : 'base');
      const blk = drawRoundedIsoBlock({
        x: c.x,
        y: c.y,
        z: 0,
        w: 1.1,
        d: 1.1,
        h: val || isActive ? 0.78 : 0.36,
        lift: isActive ? 0.22 : 0,
        label: val || '空',
        indexLabel: `[${idx}]`,
        state,
        pop: isActive
      }, proj);
      svg += blk.svg;
      centers.push(blk.centerTop);
    });

    if (sc.wrapArrow && centers[sc.wrapArrow.from] && centers[sc.wrapArrow.to]) {
      const p1 = centers[sc.wrapArrow.from];
      const p2 = centers[sc.wrapArrow.to];
      svg += drawCurvedFlowArrow({
        x1: p1.x,
        y1: p1.y - 14,
        x2: p2.x,
        y2: p2.y - 14,
        lift: -52,
        active: true,
        animatedDot: true,
        label: sc.wrapArrow.label
      });
    }

    if (sc.front != null && centers[sc.front]) {
      const pf = centers[sc.front];
      svg += drawSoftPointerPill({
        x: pf.x - 76,
        y: pf.y - 36,
        tx: pf.x - 10,
        ty: pf.y - 6,
        text: `front = ${sc.front}`,
        tone: 'tertiary'
      });
    }
    if (sc.rear != null && centers[sc.rear]) {
      const pr = centers[sc.rear];
      svg += drawSoftPointerPill({
        x: pr.x + 82,
        y: pr.y + 34,
        tx: pr.x + 12,
        ty: pr.y + 6,
        text: `rear = ${sc.rear}`,
        tone: 'primary'
      });
    }

    return svg;
  }

  // Ch 19: Linked List 2-Cell Nodes + Ghost Insert
  function renderLinkedListScene(sc) {
    let svg = '';
    const proj = { ox: 120, oy: 205, sx: 40, sy: 18, sz: 26 };
    const nodes = sc.nodes || [];
    const anchors = {};

    nodes.forEach((nd) => {
      const x = nd.posX;
      const y = nd.posY || 0;
      const z = nd.lift || 0;
      // Left cell (data)
      const dataBlk = drawRoundedIsoBlock({
        x, y, z, w: 1.0, d: 1.0, h: 0.72,
        label: nd.data,
        sublabel: nd.addr,
        state: nd.state || 'idle',
        pop: !!nd.pop
      }, proj);
      // Right cell (ptr)
      const ptrBlk = drawRoundedIsoBlock({
        x: x + 1.04, y, z, w: 0.68, d: 1.0, h: 0.72,
        label: nd.ptrLabel,
        state: nd.state === 'ghost' ? 'ghost' : 'aux',
        pop: !!nd.pop
      }, proj);
      svg += dataBlk.svg + ptrBlk.svg;
      anchors[nd.id] = { in: dataBlk.centerTop, out: ptrBlk.centerTop };
    });

    // Null terminator pill
    const nullPt = isoProject(9.4, 0.3, 0.35, proj);
    svg += drawSoftPointerPill({ x: nullPt.x, y: nullPt.y, text: 'null (-1)', tone: 'default' });
    anchors.null = { in: { x: nullPt.x - 32, y: nullPt.y } };

    // Edges
    (sc.edges || []).forEach((e) => {
      const from = anchors[e.from];
      const to = anchors[e.to];
      if (!from || !to) return;
      svg += drawCurvedFlowArrow({
        x1: from.out.x + 8,
        y1: from.out.y - 2,
        x2: to.in.x - 16,
        y2: to.in.y - 2,
        lift: e.lift != null ? e.lift : -34,
        active: !!e.active,
        dashed: !!e.dashed,
        animatedDot: !!e.active,
        label: e.label
      });
    });

    // Pointer pills (head, prev, new_node)
    (sc.pills || []).forEach((p) => {
      const a = anchors[p.target];
      if (!a) return;
      const dy = p.pos === 'bottom' ? 54 : -48;
      svg += drawSoftPointerPill({
        x: a.in.x,
        y: a.in.y + dy,
        tx: a.in.x,
        ty: a.in.y + (p.pos === 'bottom' ? 14 : -14),
        text: p.text,
        tone: p.tone || 'primary'
      });
    });

    return svg;
  }

  // Ch 20: Binary Search Sorted Array + Eliminated Halves
  function renderBinarySearchScene(sc) {
    let svg = '';
    const arr = sc.arr || [12, 25, 38, 44, 59, 71, 86];
    const proj = { ox: 120, oy: 245, sx: 42, sy: 17, sz: 28 };
    const centers = [];

    arr.forEach((val, idx) => {
      const outOfRange = idx < sc.start || idx > sc.end;
      const isMid = idx === sc.mid;
      const isFound = isMid && sc.found;
      const state = isFound ? 'done' : (isMid ? 'active' : (outOfRange ? 'dimmed' : 'idle'));
      const blk = drawRoundedIsoBlock({
        x: idx * 1.12,
        y: 0,
        z: 0,
        w: 0.98,
        d: 0.98,
        h: isMid ? 0.95 : 0.65,
        lift: isMid ? 0.34 : 0,
        label: val,
        indexLabel: String(idx),
        state,
        pop: isMid
      }, proj);
      svg += blk.svg;
      centers.push(blk.centerTop);
    });

    if (sc.target != null) {
      svg += drawSoftPointerPill({ x: 112, y: 66, text: `target = ${sc.target}`, tone: 'tertiary' });
    }

    if (sc.start != null && centers[sc.start]) {
      const p = centers[sc.start];
      svg += drawSoftPointerPill({ x: p.x - 10, y: p.y + 66, tx: p.x, ty: p.y + 24, text: `start=${sc.start}`, tone: 'default' });
    }
    if (sc.end != null && centers[sc.end]) {
      const p = centers[sc.end];
      svg += drawSoftPointerPill({ x: p.x + 12, y: p.y + 66, tx: p.x, ty: p.y + 24, text: `end=${sc.end}`, tone: 'default' });
    }
    if (sc.mid != null && centers[sc.mid]) {
      const p = centers[sc.mid];
      svg += drawSoftPointerPill({
        x: p.x,
        y: p.y - 52,
        tx: p.x,
        ty: p.y - 16,
        text: sc.midLabel || `mid=${sc.mid} → ${arr[sc.mid]}`,
        tone: sc.found ? 'secondary' : 'primary'
      });
    }
    return svg;
  }

  // Ch 21 & Ch 22: Bubble Sort / Insertion Sort Array
  function renderSortArrayScene(sc) {
    let svg = '';
    const arr = sc.arr || [];
    const proj = { ox: 155, oy: 252, sx: 48, sy: 19, sz: 28 };
    const centers = [];

    arr.forEach((val, idx) => {
      const isSorted = (sc.sorted || []).includes(idx);
      const isCompare = (sc.compare || []).includes(idx);
      const isShifted = (sc.shifted || []).includes(idx);
      const isHole = sc.hole === idx;
      const state = isHole ? 'ghost' : (isCompare ? 'active' : (isShifted ? 'shifted' : (isSorted ? 'done' : 'idle')));
      const blk = drawRoundedIsoBlock({
        x: idx * 1.18,
        y: 0,
        z: 0,
        w: 1.02,
        d: 1.02,
        h: isHole ? 0.35 : (0.42 + (Number(val) || 10) * 0.015),
        lift: isCompare ? 0.32 : 0,
        label: isHole ? '空位' : val,
        indexLabel: String(idx),
        state,
        pop: isCompare || isShifted
      }, proj);
      svg += blk.svg;
      centers.push(blk.centerTop);
    });

    // Hovering key block (Insertion Sort)
    if (sc.hoverKey != null) {
      const hx = sc.hoverKey.idx * 1.18;
      const kBlk = drawRoundedIsoBlock({
        x: hx,
        y: 0,
        z: 2.15,
        w: 1.02,
        d: 1.02,
        h: 0.7,
        label: sc.hoverKey.val,
        sublabel: 'key',
        state: 'active',
        pop: true
      }, proj);
      svg += kBlk.svg;
    }

    // Swap arc (Bubble Sort)
    if (sc.swapPair && centers[sc.swapPair[0]] && centers[sc.swapPair[1]]) {
      const p1 = centers[sc.swapPair[0]];
      const p2 = centers[sc.swapPair[1]];
      svg += drawCurvedFlowArrow({
        x1: p1.x,
        y1: p1.y - 16,
        x2: p2.x,
        y2: p2.y - 16,
        lift: -48,
        active: true,
        animatedDot: true,
        label: 'SWAP 交換'
      });
    }

    // Shift arrow (Insertion Sort)
    if (sc.shiftArrow && centers[sc.shiftArrow[0]] && centers[sc.shiftArrow[1]]) {
      const p1 = centers[sc.shiftArrow[0]];
      const p2 = centers[sc.shiftArrow[1]];
      svg += drawCurvedFlowArrow({
        x1: p1.x,
        y1: p1.y - 14,
        x2: p2.x,
        y2: p2.y - 14,
        lift: -36,
        active: true,
        animatedDot: true,
        label: '右移 1 格'
      });
    }

    // Bottom pointer pills
    (sc.pointers || []).forEach((ptr) => {
      const p = centers[ptr.idx];
      if (!p) return;
      svg += drawSoftPointerPill({
        x: p.x,
        y: p.y + (ptr.offsetY || 68),
        tx: p.x,
        ty: p.y + 22,
        text: ptr.text,
        tone: ptr.tone || 'primary'
      });
    });

    if (sc.banner) {
      svg += drawSoftPointerPill({ x: 320, y: 54, text: sc.banner, tone: sc.bannerTone || 'tertiary' });
    }
    return svg;
  }

  // Ch 23: String Processing, ASCII & File I/O
  function renderStringFileScene(sc) {
    let svg = '';
    const chars = sc.chars || [];
    const proj = { ox: 112, oy: 138, sx: 36, sy: 15, sz: 24 };

    // Top character strip
    chars.forEach((ch, idx) => {
      const state = ch.state || 'idle';
      const blk = drawRoundedIsoBlock({
        x: idx * 1.06,
        y: 0,
        z: 0,
        w: 0.94,
        d: 0.92,
        h: 0.62,
        lift: state === 'active' ? 0.25 : 0,
        label: ch.text,
        indexLabel: String(idx),
        state,
        pop: state === 'active'
      }, proj);
      svg += blk.svg;
    });

    // Middle rounded processing gate
    svg += `<rect x="195" y="206" width="250" height="44" rx="22" fill="var(--algo-bg-card)" stroke="${sc.gateActive ? 'var(--algo-block-active-stroke)' : 'var(--algo-stroke)'}" stroke-width="${sc.gateActive ? 2.4 : 1.6}" filter="url(#algoSoftShadow)"/>`;
    svg += `<text x="320" y="233" text-anchor="middle" fill="var(--algo-ink)" font-family="var(--font-code, monospace)" font-size="12.5" font-weight="700">${escHtml(sc.gateText || 'line.strip().split(",")')}</text>`;

    // Bottom output result blocks
    const outputs = sc.outputs || [];
    const projOut = { ox: 205, oy: 312, sx: 44, sy: 18, sz: 24 };
    outputs.forEach((out, idx) => {
      const blk = drawRoundedIsoBlock({
        x: idx * 2.1,
        y: 0,
        z: 0,
        w: 1.7,
        d: 1.0,
        h: 0.68,
        label: out.val,
        sublabel: out.label,
        state: out.state || 'done',
        pop: !!out.pop
      }, projOut);
      svg += blk.svg;
    });

    if (sc.gateActive) {
      svg += drawCurvedFlowArrow({ x1: 320, y1: 168, x2: 320, y2: 204, lift: 0, active: true, animatedDot: true });
    }
    if (outputs.length > 0) {
      svg += drawCurvedFlowArrow({ x1: 320, y1: 252, x2: 320, y2: 288, lift: 0, active: true, tone: 'secondary' });
    }
    return svg;
  }

  // --- 3. Lightweight Python Syntax Highlighter ---

  function highlightPythonLine(line) {
    const escaped = escHtml(line);
    // Split comment
    const hashIdx = escaped.indexOf('#');
    let codePart = hashIdx >= 0 ? escaped.slice(0, hashIdx) : escaped;
    const cmPart = hashIdx >= 0 ? `<span class="algo-intro-tok-cm">${escaped.slice(hashIdx)}</span>` : '';

    // Strings
    codePart = codePart.replace(/(&quot;[^&]*?&quot;|'[^']*?')/g, '<span class="algo-intro-tok-str">$1</span>');
    // Keywords
    codePart = codePart.replace(/\b(def|return|for|in|while|if|elif|else|global|and|or|not|True|False|None|with|open|as)\b/g, '<span class="algo-intro-tok-kw">$1</span>');
    // Builtins
    codePart = codePart.replace(/\b(range|len|print|int|str|ord|chr|strip|split|append|pop)\b/g, '<span class="algo-intro-tok-fn">$1</span>');
    // Numbers (outside spans)
    codePart = codePart.replace(/(^|[^a-zA-Z0-9_#&;])(\d+)(?![a-zA-Z0-9_])/g, '$1<span class="algo-intro-tok-num">$2</span>');

    return codePart + cmPart;
  }

  // --- 4. Dynamic Context Card Renderer (Card 3) ---

  function renderStateCardHtml(stateCard) {
    if (!stateCard) return '';
    let inner = '';
    if (stateCard.metrics && stateCard.metrics.length) {
      inner += '<div class="algo-intro-metrics-grid">';
      stateCard.metrics.forEach((m) => {
        inner += `<div class="algo-intro-metric-tile${m.changed ? ' is-changed' : ''}">
          <div class="algo-intro-metric-label">${escHtml(m.label)}</div>
          <div class="algo-intro-metric-val">${escHtml(m.value)}</div>
        </div>`;
      });
      inner += '</div>';
    }
    if (stateCard.headers && stateCard.rows) {
      inner += '<table class="algo-intro-state-table"><thead><tr>';
      stateCard.headers.forEach((h) => { inner += `<th>${escHtml(h)}</th>`; });
      inner += '</tr></thead><tbody>';
      stateCard.rows.forEach((r) => {
        const cls = r.changed ? 'is-changed' : (r.done ? 'is-done' : '');
        inner += `<tr class="${cls}">`;
        (r.cells || []).forEach((c) => { inner += `<td>${escHtml(c)}</td>`; });
        inner += '</tr>';
      });
      inner += '</tbody></table>';
    }
    if (stateCard.note) {
      inner += `<p class="algo-intro-state-note">${escHtml(stateCard.note)}</p>`;
    }

    return `<div class="algo-intro-card">
      <div class="algo-intro-state-head">
        <h4 class="algo-intro-state-title">${escHtml(stateCard.title || '即時狀態追蹤')}</h4>
        ${stateCard.badge ? `<span class="algo-intro-state-badge">${escHtml(stateCard.badge)}</span>` : ''}
      </div>
      ${inner}
    </div>`;
  }

  // --- 5. Engine Controller ---

  class AlgoIntroEngine {
    constructor(mountId) {
      this.mountId = mountId || 'algoIntroMount';
      this.currentCh = null;
      this.stepIdx = 0;
      this.collapsed = false;
      this.autoTimer = null;
      this.kbdBound = false;
      this.bindKeyboard();
    }

    getMountEl() {
      return document.getElementById(this.mountId);
    }

    getTopic(ch) {
      const map = global.TOPIC_ANIMATIONS || {};
      return map[String(ch)] || map[Number(ch)] || null;
    }

    mountForChapter(ch) {
      const el = this.getMountEl();
      if (!el) return;
      const topic = this.getTopic(ch);
      if (!topic) {
        this.hide();
        return;
      }
      const changedChapter = Number(this.currentCh) !== Number(ch);
      this.currentCh = Number(ch);
      if (changedChapter) {
        this.stopAuto();
        this.stepIdx = 0;
      }
      el.classList.remove('hidden');
      this.render();
    }

    hide() {
      this.stopAuto();
      const el = this.getMountEl();
      if (el) el.classList.add('hidden');
    }

    toggleCollapse() {
      this.collapsed = !this.collapsed;
      if (this.collapsed) this.stopAuto();
      this.render();
    }

    goToStep(idx) {
      const topic = this.getTopic(this.currentCh);
      if (!topic) return;
      const max = topic.steps.length - 1;
      this.stepIdx = Math.max(0, Math.min(max, idx));
      this.render();
    }

    nextStep() {
      const topic = this.getTopic(this.currentCh);
      if (!topic) return;
      if (this.stepIdx < topic.steps.length - 1) {
        this.stepIdx += 1;
        this.render();
      } else {
        this.stopAuto();
      }
    }

    prevStep() {
      if (this.stepIdx > 0) {
        this.stepIdx -= 1;
        this.render();
      }
    }

    replayStep() {
      this.render();
    }

    toggleAuto() {
      if (this.autoTimer) {
        this.stopAuto();
        this.render();
        return;
      }
      const topic = this.getTopic(this.currentCh);
      if (!topic) return;
      if (this.stepIdx >= topic.steps.length - 1) {
        this.stepIdx = 0;
        this.render();
      }
      this.autoTimer = setInterval(() => {
        const t = this.getTopic(this.currentCh);
        if (!t || this.stepIdx >= t.steps.length - 1) {
          this.stopAuto();
          this.render();
          return;
        }
        this.stepIdx += 1;
        this.render();
      }, 2200);
      this.render();
    }

    stopAuto() {
      if (this.autoTimer) {
        clearInterval(this.autoTimer);
        this.autoTimer = null;
      }
    }

    scrollToPractice() {
      this.stopAuto();
      const targets = ['coding-workbench', 'debug-quiz-workbench', 'dryrun-findout-workbench'];
      for (const id of targets) {
        const node = document.getElementById(id);
        if (node && !node.classList.contains('hidden')) {
          node.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
    }

    bindKeyboard() {
      if (this.kbdBound) return;
      this.kbdBound = true;
      document.addEventListener('keydown', (e) => {
        const mount = this.getMountEl();
        if (!mount || mount.classList.contains('hidden') || this.collapsed) return;
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) {
          return;
        }
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          this.stopAuto();
          this.nextStep();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          this.stopAuto();
          this.prevStep();
        } else if (e.key === ' ') {
          e.preventDefault();
          this.toggleAuto();
        }
      });
    }

    render() {
      const el = this.getMountEl();
      const topic = this.getTopic(this.currentCh);
      if (!el || !topic) return;

      const step = topic.steps[this.stepIdx] || topic.steps[0];
      const total = topic.steps.length;
      const isFirst = this.stepIdx === 0;
      const isLast = this.stepIdx === total - 1;
      const isPlaying = Boolean(this.autoTimer);

      const codeHtml = (topic.code || []).map((line, i) => {
        const lineNo = i + 1;
        const isAct = (step.lines || []).includes(lineNo);
        return `<div class="algo-intro-code-line${isAct ? ' is-active' : ''}">
          <span class="algo-intro-line-no">${lineNo}</span>
          <span class="algo-intro-code-text">${highlightPythonLine(line)}</span>
        </div>`;
      }).join('');

      const timelineHtml = topic.steps.map((st, i) => {
        const cls = i === this.stepIdx ? 'is-active' : (i < this.stepIdx ? 'is-visited' : '');
        return `<button type="button" class="algo-intro-step-node ${cls}" data-algo-step="${i}">
          <span class="algo-intro-step-dot"></span>
          <span>${i + 1}. ${escHtml(st.shortLabel || st.op)}</span>
        </button>`;
      }).join('');

      el.innerHTML = `<section class="algo-intro-root${this.collapsed ? ' is-collapsed' : ''}" aria-label="概念互動步驟動畫導覽">
        <header class="algo-intro-header">
          <div class="algo-intro-title-group">
            <span class="algo-intro-kicker">3D 概念導覽 · ${escHtml(topic.lcode)}</span>
            <h2 class="algo-intro-title">${escHtml(topic.title)}<span class="algo-intro-subtitle">（${total} 步互動拆解）</span></h2>
          </div>
          <div class="algo-intro-header-actions">
            <button type="button" class="algo-intro-btn" data-algo-action="toggle-collapse">
              ${this.collapsed ? '展開 3D 動畫導覽 ▼' : '收合導覽 ▲'}
            </button>
          </div>
        </header>

        <div class="algo-intro-body">
          <div class="algo-intro-stage-col">
            <div class="algo-intro-canvas-card">
              <div class="algo-intro-canvas-bar">
                <span class="algo-intro-metaphor-tag">
                  <span class="algo-intro-metaphor-dot"></span>
                  <span>${escHtml(topic.metaphorLabel)}</span>
                </span>
                <div class="algo-intro-canvas-controls">
                  <button type="button" class="algo-intro-btn" data-algo-action="replay" title="重播本步動畫">↺ 重播本步</button>
                  <button type="button" class="algo-intro-btn algo-intro-btn-auto${isPlaying ? ' is-playing' : ''}" data-algo-action="auto">
                    ${isPlaying ? '❚❚ 暫停演示' : '▶ 自動演示'}
                  </button>
                </div>
              </div>
              <div class="algo-intro-svg-wrap">
                ${renderSceneSvg(topic, step)}
              </div>
            </div>

            <div class="algo-intro-timeline-card">
              <div class="algo-intro-timeline-head">
                <span>本課步驟時間軸</span>
                <span class="algo-intro-kbd-hint">快捷鍵：← / → 切步 · Space 自動演示</span>
              </div>
              <div class="algo-intro-timeline-track">${timelineHtml}</div>
            </div>
          </div>

          <div class="algo-intro-cards-col">
            <div class="algo-intro-card">
              <div class="algo-intro-step-meta">
                <span class="algo-intro-step-counter">STEP ${this.stepIdx + 1} / ${total}</span>
                <span class="algo-intro-op-badge" data-tone="${escHtml(step.opTone || 'primary')}">${escHtml(step.op)}</span>
              </div>
              <h3 class="algo-intro-step-heading">${escHtml(step.title)}</h3>
              <p class="algo-intro-step-desc">${escHtml(step.desc)}</p>
              ${step.tip ? `<div class="algo-intro-tip-box"><strong>重點提示：</strong>${escHtml(step.tip)}</div>` : ''}
              <div class="algo-intro-nav-row">
                <button type="button" class="algo-intro-btn" data-algo-action="prev" ${isFirst ? 'disabled' : ''}>← 上一步</button>
                ${isLast
                  ? `<button type="button" class="algo-intro-btn algo-intro-btn-primary" data-algo-action="start-practice">開始本課練習 ↓</button>`
                  : `<button type="button" class="algo-intro-btn algo-intro-btn-primary" data-algo-action="next">下一步 →</button>`}
              </div>
            </div>

            <div class="algo-intro-code-card">
              <div class="algo-intro-code-head">
                <span>HKDSE 標準 Python 示範</span>
                <span>${escHtml(topic.codeFile || 'demo.py')}</span>
              </div>
              <div class="algo-intro-code-lines">${codeHtml}</div>
            </div>

            ${renderStateCardHtml(step.stateCard)}
          </div>
        </div>
      </section>`;

      // Bind button events
      el.querySelectorAll('[data-algo-step]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.stopAuto();
          this.goToStep(Number(btn.dataset.algoStep));
        });
      });
      el.querySelectorAll('[data-algo-action]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const act = btn.dataset.algoAction;
          if (act === 'toggle-collapse') this.toggleCollapse();
          else if (act === 'prev') { this.stopAuto(); this.prevStep(); }
          else if (act === 'next') { this.stopAuto(); this.nextStep(); }
          else if (act === 'replay') this.replayStep();
          else if (act === 'auto') this.toggleAuto();
          else if (act === 'start-practice') this.scrollToPractice();
        });
      });
    }
  }

  global.AlgoIntroEngine = AlgoIntroEngine;
  global.AlgoIntro = new AlgoIntroEngine('algoIntroMount');
})(window);
