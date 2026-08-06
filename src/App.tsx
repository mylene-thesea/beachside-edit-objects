import { useState, useRef, useCallback, useEffect } from 'react'
import { createPortal } from 'react-dom'
import svgPaths from './imports/ShowObjects2/svg-5dzkomxmmi'
import imgLayerBackground from './imports/ShowObjects2/dcf8cd88e9c8e2b7701c3abf0eca9a86d0dd484f.png'
import imgSceneThumbnail2 from './imports/ShowObjects2/f2e61da543c9b195e76b68d6d4ea79e0d7b4e845.png'
import imgLayerThumbnail from './imports/ShowObjects2/711193a3d227d73d2a902e74af6d5948b1356589.png'
import imgLayerThumbnail1 from './imports/ShowObjects2/32314f097194a2a43f1306ae981e34d1158ea082.png'
import imgCap from './imports/ShowObjects2/29afe20fc0ce51b1ad18e6ef0b03fa24a642d4fa.png'
import imgSceneThumbnail from './imports/ShowObjects2/d002d271c3dbece74fcb1b99ee942c5e229eaee8.png'
import imgSceneThumbnail1 from './imports/ShowObjects2/f47bb2e5cc78077d3deb50010d49028bad75b74e.png'
import imgImage from './imports/ShowObjects2/70aa523876ef10fa86fc60ac0715eb340b2a0549.png'
import imgImage2 from './imports/ShowObjects2/407f93b4f48610335290f530a06b4ba9975f4778.png'
import imgImage5 from './imports/ShowObjects2/80ecd5dfd190f1e3fc6128665306917098ed265c.png'
import imgImage6 from './imports/ShowObjects2/454aa38c63f22d0c18166ee981832758dd2bc9b1.png'
import imgImage1 from './imports/ShowObjects2/32c211212e6fd50b5492a545401078b42bbc8dda.png'

// ─── Types ───────────────────────────────────────────────────────────────────

type Layer = {
  id: string
  src: string
  cx: number   // center x within scene (0–750)
  cy: number   // center y within scene (0–600)
  w: number
  h: number
  rot: number  // degrees
  color: string
  flipX: boolean
  flipY: boolean
  deleted: boolean
  originalId: string // key into the original-layers lookup this instance is compared against — shared by every duplicate of the same source
}

type HandleType = 'move' | 'rotate' | 'tl' | 'tr' | 'bl' | 'br'

type DragState = {
  handle: HandleType
  layerId: string
  startPX: number
  startPY: number
  startCX: number
  startCY: number
  startRot: number
  startW: number
  startH: number
  // fixed point in world space (opposite corner, for resize)
  fixedX: number
  fixedY: number
}

// ─── Math helpers ─────────────────────────────────────────────────────────────

const toRad = (deg: number) => (deg * Math.PI) / 180

function localToWorld(lx: number, ly: number, cx: number, cy: number, rot: number) {
  const r = toRad(rot)
  return {
    x: cx + lx * Math.cos(r) - ly * Math.sin(r),
    y: cy + lx * Math.sin(r) + ly * Math.cos(r),
  }
}

function worldDeltaToLocal(dx: number, dy: number, rot: number) {
  const r = toRad(rot)
  return {
    lx: dx * Math.cos(r) + dy * Math.sin(r),
    ly: -dx * Math.sin(r) + dy * Math.cos(r),
  }
}

// Given a fixed world point (the opposite anchor corner) and new size, compute new center
function centerFromFixed(fixedX: number, fixedY: number, localFromFixed: { lx: number; ly: number }, rot: number) {
  const r = toRad(rot)
  return {
    cx: fixedX + localFromFixed.lx * Math.cos(r) - localFromFixed.ly * Math.sin(r),
    cy: fixedY + localFromFixed.lx * Math.sin(r) + localFromFixed.ly * Math.cos(r),
  }
}

const MIN_SIZE = 20

function boxCorners(layer: Layer) {
  const { cx, cy, w, h, rot } = layer
  const halfW = w / 2
  const halfH = h / 2
  return {
    tl: localToWorld(-halfW, -halfH, cx, cy, rot),
    tr: localToWorld(halfW, -halfH, cx, cy, rot),
    bl: localToWorld(-halfW, halfH, cx, cy, rot),
    br: localToWorld(halfW, halfH, cx, cy, rot),
  }
}

const OPPOSITE_CORNER: Record<'tl' | 'tr' | 'bl' | 'br', 'tl' | 'tr' | 'bl' | 'br'> = {
  tl: 'br',
  tr: 'bl',
  bl: 'tr',
  br: 'tl',
}

const MOVED_EPSILON = 0.5

function hasLayerMoved(layer: Layer, original: Layer) {
  return (
    Math.abs(layer.cx - original.cx) > MOVED_EPSILON ||
    Math.abs(layer.cy - original.cy) > MOVED_EPSILON ||
    Math.abs(layer.w - original.w) > MOVED_EPSILON ||
    Math.abs(layer.h - original.h) > MOVED_EPSILON ||
    Math.abs(layer.rot - original.rot) > MOVED_EPSILON
  )
}

function applyDrag(layers: Layer[], drag: DragState, px: number, py: number): Layer[] {
  return layers.map((layer) => {
    if (layer.id !== drag.layerId) return layer
    const { handle, startCX, startCY, startRot, startPX, startPY } = drag
    const dx = px - startPX
    const dy = py - startPY

    if (handle === 'move') {
      return { ...layer, cx: startCX + dx, cy: startCY + dy }
    }

    if (handle === 'rotate') {
      const startAngle = Math.atan2(startPY - startCY, startPX - startCX)
      const curAngle = Math.atan2(py - startCY, px - startCX)
      const dAngle = (curAngle - startAngle) * (180 / Math.PI)
      return { ...layer, rot: startRot + dAngle }
    }

    // Resize: mouse position is the new "moving" corner, anchored at the opposite corner.
    // Aspect ratio is locked by default — the raw (nw, nh) delta is projected onto the
    // (startW, startH) diagonal to find the closest same-ratio size.
    const { fixedX, fixedY, startW, startH } = drag
    const lockedSize = (nw: number, nh: number) => {
      const s = (nw * startW + nh * startH) / (startW * startW + startH * startH)
      return { newW: Math.max(MIN_SIZE, startW * s), newH: Math.max(MIN_SIZE, startH * s) }
    }
    if (handle === 'br') {
      const { lx: nw, ly: nh } = worldDeltaToLocal(px - fixedX, py - fixedY, startRot)
      const { newW, newH } = lockedSize(nw, nh)
      const { cx, cy } = centerFromFixed(fixedX, fixedY, { lx: newW / 2, ly: newH / 2 }, startRot)
      return { ...layer, cx, cy, w: newW, h: newH }
    }
    if (handle === 'tl') {
      const { lx: nw, ly: nh } = worldDeltaToLocal(fixedX - px, fixedY - py, startRot)
      const { newW, newH } = lockedSize(nw, nh)
      const { cx, cy } = centerFromFixed(fixedX, fixedY, { lx: -newW / 2, ly: -newH / 2 }, startRot)
      return { ...layer, cx, cy, w: newW, h: newH }
    }
    if (handle === 'tr') {
      const local = worldDeltaToLocal(px - fixedX, py - fixedY, startRot)
      const { newW, newH } = lockedSize(local.lx, -local.ly)
      const { cx, cy } = centerFromFixed(fixedX, fixedY, { lx: newW / 2, ly: -newH / 2 }, startRot)
      return { ...layer, cx, cy, w: newW, h: newH }
    }
    if (handle === 'bl') {
      const local = worldDeltaToLocal(fixedX - px, fixedY - py, startRot)
      const { newW, newH } = lockedSize(local.lx, -local.ly)
      const { cx, cy } = centerFromFixed(fixedX, fixedY, { lx: -newW / 2, ly: newH / 2 }, startRot)
      return { ...layer, cx, cy, w: newW, h: newH }
    }

    return layer
  })
}

// ─── Scene canvas ─────────────────────────────────────────────────────────────

const SCENE_W = 750
const SCENE_H = 600

const INITIAL_LAYERS: Layer[] = [
  { id: 'lipstick', src: imgLayerThumbnail, cx: 231.5, cy: 358.5, w: 311, h: 77, rot: 0, color: '#4570ff', flipX: false, flipY: false, deleted: false, originalId: 'lipstick' },
  { id: 'cream', src: imgLayerThumbnail1, cx: 504.094, cy: 368.191, w: 167, h: 395, rot: 0, color: '#f5a7df', flipX: false, flipY: false, deleted: false, originalId: 'cream' },
  { id: 'cap', src: imgCap, cx: 312.5, cy: 522, w: 189, h: 88, rot: 0, color: '#eab22e', flipX: false, flipY: false, deleted: false, originalId: 'cap' },
]

// Fixed at load; never mutated. Every duplicate shares its source's entry via Layer.originalId.
const ORIGINAL_LAYERS_BY_ID: Record<string, Layer> = Object.fromEntries(INITIAL_LAYERS.map((l) => [l.id, l]))

// The app's existing accent blue, reused when the prototype's "uniform layer color" setting is on
const UNIFORM_LAYER_COLOR = '#4570FF'

// Any layer moved/resized/rotated/flipped/hidden from its original, or any duplicate added
function hasSceneChanged(layers: Layer[]) {
  return layers.some((layer) => {
    if (layer.originalId !== layer.id) return true
    const original = ORIGINAL_LAYERS_BY_ID[layer.originalId]
    if (!original) return false
    return (
      layer.deleted !== original.deleted ||
      layer.flipX !== original.flipX ||
      layer.flipY !== original.flipY ||
      hasLayerMoved(layer, original)
    )
  })
}

const CURSOR_MAP: Record<HandleType, string> = {
  move: 'grab',
  rotate: 'crosshair',
  tl: 'nwse-resize',
  tr: 'nesw-resize',
  bl: 'nesw-resize',
  br: 'nwse-resize',
}

function BoundingBoxOverlay({
  layer,
  original,
  showOriginalBox,
  showDiagonalLines,
  onHandleDown,
}: {
  layer: Layer
  original: Layer
  showOriginalBox: boolean
  showDiagonalLines: boolean
  onHandleDown: (handle: HandleType, e: React.PointerEvent) => void
}) {
  const { cx, cy, w, h, rot, color } = layer

  // Bounding box as SVG lines (outline + handles)
  // The box is w×h centered at (cx,cy) rotated by rot
  // We render it as an absolutely-positioned div with CSS transform

  const halfW = w / 2
  const halfH = h / 2

  const moved = showOriginalBox && hasLayerMoved(layer, original)
  const currentCorners = boxCorners(layer)
  const originalCorners = boxCorners(original)

  const corners: { id: 'tl' | 'tr' | 'bl' | 'br'; lx: number; ly: number }[] = [
    { id: 'tl', lx: -halfW, ly: -halfH },
    { id: 'tr', lx: halfW, ly: -halfH },
    { id: 'bl', lx: -halfW, ly: halfH },
    { id: 'br', lx: halfW, ly: halfH },
  ]

  return (
    <svg
      style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' }}
      width={SCENE_W}
      height={SCENE_H}
    >
      {/* Original position ghost — only when the layer has moved from its initial transform */}
      {moved && (
        <g style={{ pointerEvents: 'none' }}>
          <rect
            x={original.cx - original.w / 2}
            y={original.cy - original.h / 2}
            width={original.w}
            height={original.h}
            fill="none"
            stroke={color}
            strokeOpacity={0.5}
            strokeWidth={1}
            transform={`rotate(${original.rot} ${original.cx} ${original.cy})`}
          />
          {showDiagonalLines && (['tl', 'tr', 'bl', 'br'] as const).map((id) => (
            <line
              key={id}
              x1={originalCorners[id].x}
              y1={originalCorners[id].y}
              x2={currentCorners[id].x}
              y2={currentCorners[id].y}
              stroke={color}
              strokeOpacity={0.5}
              strokeWidth={1}
            />
          ))}
        </g>
      )}
      {/* Bounding box outline */}
      <rect
        x={cx - halfW}
        y={cy - halfH}
        width={w}
        height={h}
        fill="none"
        stroke={color}
        strokeWidth={1}
        transform={`rotate(${rot} ${cx} ${cy})`}
        style={{ pointerEvents: 'none' }}
      />
      {/* Corner handles — resize on the corner itself, rotate on the ring around it */}
      {corners.map(({ id, lx, ly }) => {
        const { x, y } = localToWorld(lx, ly, cx, cy, rot)
        return (
          <g key={id}>
            <circle
              cx={x}
              cy={y}
              r={16}
              fill="transparent"
              style={{ pointerEvents: 'all', cursor: 'crosshair' }}
              onPointerDown={(e) => { e.stopPropagation(); onHandleDown('rotate', e as unknown as React.PointerEvent) }}
            />
            <rect
              x={x - 6}
              y={y - 6}
              width={12}
              height={12}
              rx={3}
              fill="white"
              stroke={color}
              strokeWidth={1.5}
              style={{ pointerEvents: 'all', cursor: CURSOR_MAP[id] }}
              onPointerDown={(e) => { e.stopPropagation(); onHandleDown(id, e as unknown as React.PointerEvent) }}
            />
          </g>
        )
      })}
    </svg>
  )
}

// ─── Layer context menu ────────────────────────────────────────────────────────

const MENU_ITEM_FONT: React.CSSProperties = {
  fontSize: 14,
  fontFamily: 'Saans, sans-serif',
  letterSpacing: '-0.01em',
  lineHeight: '140%',
}

function MenuItem({
  label,
  shortcut,
  icon,
  onClick,
}: {
  label: string
  shortcut?: string
  icon?: React.ReactNode
  onClick: () => void
}) {
  const [hover, setHover] = useState(false)
  return (
    <button
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '0 12px',
        width: 200,
        height: 32,
        borderRadius: 8,
        border: 'none',
        flexShrink: 0,
        background: hover ? 'rgba(255,255,255,0.06)' : 'transparent',
        cursor: 'pointer',
        textAlign: 'left',
      }}
    >
      {icon && (
        <div style={{ width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          {icon}
        </div>
      )}
      <span style={{ ...MENU_ITEM_FONT, flex: 1, color: 'white' }}>{label}</span>
      {shortcut && <span style={{ ...MENU_ITEM_FONT, lineHeight: '22px', color: 'rgba(255,255,255,0.45)' }}>{shortcut}</span>}
    </button>
  )
}

function MenuDivider() {
  return (
    <div style={{ width: 200, height: 8, flexShrink: 0, display: 'flex', alignItems: 'center' }}>
      <div style={{ flex: 1, borderTop: '1px solid #40404A' }} />
    </div>
  )
}

function FlipHorizontalIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <polygon points="2.25,7.38 8.63,12 2.25,16.62" fill="white" />
      <polygon points="21.75,7.38 15.37,12 21.75,16.62" fill="white" />
      {[3, 7, 11, 15, 19].map((y) => (
        <circle key={y} cx={11} cy={y} r={1} fill="white" />
      ))}
    </svg>
  )
}

function FlipVerticalIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <polygon points="7.38,2.25 16.62,2.25 12,8.63" fill="white" />
      <polygon points="7.38,21.75 16.62,21.75 12,15.37" fill="white" />
      {[3, 7, 11, 15, 19].map((x) => (
        <circle key={x} cx={x} cy={11} r={1} fill="white" />
      ))}
    </svg>
  )
}

const CONTEXT_MENU_W = 208

function LayerContextMenu({
  x,
  y,
  isHidden,
  isDuplicate,
  onClose,
  onDuplicateObject,
  onResetObject,
  onFlipHorizontal,
  onFlipVertical,
  onDeleteLayer,
  onShowLayer,
  onDeleteObject,
}: {
  x: number
  y: number
  isHidden: boolean
  isDuplicate: boolean
  onClose: () => void
  onDuplicateObject: () => void
  onResetObject: () => void
  onFlipHorizontal: () => void
  onFlipVertical: () => void
  onDeleteLayer: () => void
  onShowLayer: () => void
  onDeleteObject: () => void
}) {
  const act = (fn?: () => void) => () => {
    fn?.()
    onClose()
  }
  return createPortal(
    <div
      style={{
        position: 'fixed',
        left: x,
        top: y,
        width: CONTEXT_MENU_W,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        padding: 4,
        background: 'rgba(38,38,44,0.88)',
        border: '1px solid #40404A',
        borderRadius: 8,
        boxShadow: '0px 4px 32px 4px rgba(0,0,0,0.24)',
        backdropFilter: 'blur(16px)',
        zIndex: 10,
      }}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
      onContextMenu={(e) => e.preventDefault()}
    >
      {isHidden ? (
        <MenuItem label="Show object" icon={<EyeIcon />} onClick={act(onShowLayer)} />
      ) : (
        <>
          <MenuItem label="Copy object" shortcut="⌘C" onClick={act()} />
          <MenuItem label="Duplicate object" shortcut="⌘D" onClick={act(onDuplicateObject)} />
          <MenuDivider />
          <MenuItem label="Reset object" onClick={act(onResetObject)} />
          <MenuDivider />
          <MenuItem label="Flip horizontal" icon={<FlipHorizontalIcon />} onClick={act(onFlipHorizontal)} />
          <MenuItem label="Flip vertical" icon={<FlipVerticalIcon />} onClick={act(onFlipVertical)} />
          <MenuDivider />
          <MenuDivider />
          {isDuplicate ? (
            <MenuItem label="Delete object" icon={<TrashIcon />} onClick={act(onDeleteObject)} />
          ) : (
            <MenuItem label="Hide object" icon={<EyeOffIcon />} onClick={act(onDeleteLayer)} />
          )}
        </>
      )}
    </div>,
    document.body
  )
}

// ─── Pre-decomposition states (empty + loading) ────────────────────────────────

// edit-object · layer-split loop. One pane splits into three layered panes and back.
// `paused` freezes it on the resting (single-pane) frame for the empty state; the loading
// state runs it live.
function EditObjectAnimatedIcon({ paused }: { paused: boolean }) {
  return (
    <svg
      className={`eo${paused ? ' is-paused' : ''}`}
      width="120"
      height="120"
      viewBox="0 0 120 120"
      role="img"
      aria-label="An object splitting into three layers and merging back"
    >
      <defs>
        <path id="eo-pane" d="M52.0109 25.8466C57.0902 22.5754 63.6015 22.5311 68.7249 25.7328L115.11 54.72C118.84 57.0511 118.877 62.4708 115.179 64.8525L68.6526 94.817C63.5734 98.0882 57.062 98.1326 51.9387 94.9309L5.55354 65.9437C1.82331 63.6126 1.78638 58.1929 5.48451 55.8112L52.0109 25.8466Z" />
        <path id="eo-star" d="M24.3133 47.7541C23.9628 46.8046 25.4806 45.9283 27.1252 46.1306L31.0674 46.6157C32.1486 46.7488 33.2734 46.4073 33.7292 45.8075L35.391 43.6209C36.0843 42.7087 38.1654 42.4923 39.2464 43.22L41.8376 44.9644C42.5483 45.4428 43.7767 45.5396 44.7447 45.1935L48.2737 43.9314C49.746 43.405 51.5954 43.9311 51.7 44.9062L51.9505 47.2435C52.0192 47.8846 52.882 48.3828 53.9924 48.4224L58.0407 48.5671C59.7296 48.6274 60.641 49.6952 59.7291 50.5452L57.5432 52.5827C56.9437 53.1415 57.1114 53.8508 57.94 54.2611L60.9613 55.7571C62.2218 56.3813 61.8469 57.5828 60.2669 57.983L56.4796 58.9425C55.4408 59.2056 54.8493 59.855 55.0797 60.4793L55.9199 62.7553C56.2705 63.7048 54.7526 64.5811 53.108 64.3788L49.1659 63.8937C48.0847 63.7606 46.9598 64.1021 46.5041 64.7019L44.8422 66.8885C44.1489 67.8007 42.0679 68.0171 40.9869 67.2894L38.3957 65.545C37.685 65.0666 36.4565 64.9698 35.4886 65.3159L31.9595 66.578C30.4872 67.1045 28.6378 66.5783 28.5333 65.6032L28.2828 63.2659C28.2141 62.6248 27.3512 62.1266 26.2409 62.087L22.1925 61.9423C20.5036 61.882 19.5923 60.8142 20.5042 59.9642L22.69 57.9267C23.2896 57.3679 23.1219 56.6586 22.2932 56.2483L19.2719 54.7523C18.0115 54.1282 18.3863 52.9266 19.9663 52.5264L23.7537 51.5669C24.7924 51.3038 25.3839 50.6544 25.1535 50.0301L24.3133 47.7541Z" />
        <path id="eo-yel" d="M75.6275 74.4666C76.2689 73.1272 76.916 71.7674 76.957 70.4335C77.001 69.0979 76.3638 67.7685 74.7482 66.961C73.328 66.2528 71.2864 66.0152 69.2538 66.0706C67.2211 66.1261 65.1582 66.4484 63.1195 66.7711C57.6116 67.6402 52.1013 68.5079 46.5905 69.3788C43.9742 69.7913 41.2598 70.2317 39.0117 71.2258C36.2955 72.427 34.7098 74.3316 34.6343 76.1298C34.5551 78.0104 37.2647 79.4191 39.6563 80.2717C42.278 81.2064 45.2954 81.8583 47.455 83.1086C49.3073 84.178 50.3996 85.6144 51.695 86.948C52.9908 88.2784 54.6142 89.5746 57.1028 90.1447C60.1899 90.8538 64.3809 90.2231 67.0507 88.6329C69.4856 87.1813 71.3809 83.3462 71.3809 83.3462C71.3809 83.3462 74.2113 77.4264 75.6275 74.4666Z" />
        <path id="eo-pink" d="M94.317 48.4022C100.537 49.8186 100.537 54.9012 94.317 56.3176L93.2886 56.5518C91.3895 56.9842 89.8862 57.8521 89.1372 58.9485L88.7316 59.5423C86.2783 63.1336 77.4751 63.1336 75.0218 59.5423L74.6162 58.9485C73.8672 57.8521 72.364 56.9842 70.4649 56.5518L69.4364 56.3176C63.2161 54.9012 63.2161 49.8186 69.4364 48.4022L70.4649 48.1681C72.364 47.7356 73.8672 46.8677 74.6162 45.7713L75.0218 45.1775C77.4751 41.5862 86.2783 41.5862 88.7316 45.1775L89.1372 45.7713C89.8862 46.8677 91.3895 47.7356 93.2886 48.1681L94.317 48.4022Z" />
        <linearGradient id="eo-gPane" x1="88.7336" y1="115.734" x2="37.1336" y2="37.1336" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" stopOpacity=".6" /><stop offset="1" stopColor="#fff" stopOpacity=".1" />
        </linearGradient>
        <linearGradient id="eo-gStar" x1="40.1166" y1="72.7433" x2="38.1412" y2="52.6735" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="eo-gYel" x1="36.6111" y1="69.728" x2="60.1492" y2="86.778" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="eo-gPink" x1="99.8587" y1="52.1778" x2="82.984" y2="52.2748" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* layer 1 · bottom pane */}
      <g className="split l-bottom"><g className="bob bob-1"><use href="#eo-pane" fill="url(#eo-gPane)" /></g></g>
      {/* layer 1 · yellow blob */}
      <g className="split l-bottom"><g className="bob bob-1">
        <use href="#eo-yel" fill="#EAB22E" /><use href="#eo-yel" fill="url(#eo-gYel)" />
      </g></g>

      {/* layer 2 · middle pane */}
      <g className="split l-mid"><g className="bob bob-2"><use className="fade" href="#eo-pane" fill="url(#eo-gPane)" /></g></g>
      {/* layer 2 · blue star */}
      <g className="split l-mid"><g className="bob bob-2">
        <use href="#eo-star" fill="#4570FF" /><use href="#eo-star" fill="url(#eo-gStar)" fillOpacity=".5" />
      </g></g>

      {/* layer 3 · top pane */}
      <g className="split l-top"><g className="bob bob-3"><use className="fade" href="#eo-pane" fill="url(#eo-gPane)" /></g></g>
      {/* layer 3 · pink blob */}
      <g className="split l-top"><g className="bob bob-3">
        <use href="#eo-pink" fill="#F5A7DF" /><use href="#eo-pink" fill="url(#eo-gPink)" />
      </g></g>
    </svg>
  )
}

// Shared background/frost/copy shell for the empty and loading states — only the icon and the
// action area (button vs. loading indicator) differ between them.
function PreDecompositionBackdrop({ icon, action }: { icon: React.ReactNode; action: React.ReactNode }) {
  return (
    <div style={{ width: SCENE_W, height: SCENE_H, position: 'relative', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.15)' }}>
      {/* Original, un-decomposed photo */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <img src={imgLayerBackground} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      {/* red_2 tint overlay — matches the interactive scene's background treatment */}
      <div style={{ position: 'absolute', left: '50%', top: 1, width: 1072, height: 598, transform: 'translateX(calc(-50% + 39px))', pointerEvents: 'none' }}>
        <img src={imgSceneThumbnail2} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      {/* Dimmed product layers — static, no borders/handles/glimmer; nothing has been "found" yet */}
      {INITIAL_LAYERS.map((layer) => (
        <div
          key={layer.id}
          style={{
            position: 'absolute',
            left: layer.cx - layer.w / 2,
            top: layer.cy - layer.h / 2,
            width: layer.w,
            height: layer.h,
            opacity: 0.5,
            pointerEvents: 'none',
          }}
        >
          <img src={layer.src} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} draggable={false} />
        </div>
      ))}

      {/* Frosted overlay + content */}
      <div
        style={{
          position: 'absolute',
          inset: -1,
          backdropFilter: 'blur(16px)',
          background: 'rgba(38,38,44,0.88)',
          opacity: 0.9,
          boxShadow: '0px 4px 32px 4px rgba(0,0,0,0.24)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
            width: 260,
          }}
        >
          {icon}
          <p
            style={{
              margin: 0,
              width: '100%',
              fontFamily: 'Saans, sans-serif',
              fontWeight: 500,
              fontSize: 16,
              lineHeight: '24px',
              letterSpacing: '-0.16px',
              color: 'white',
              textAlign: 'center',
              wordBreak: 'break-word',
            }}
          >
            Break your image into objects you can move, resize, or remove
          </p>
          {action}
        </div>
      </div>
    </div>
  )
}

function EmptyStateScene({ onFindObjects }: { onFindObjects: () => void }) {
  return (
    <PreDecompositionBackdrop
      icon={<EditObjectAnimatedIcon paused />}
      action={
        <button
          onClick={onFindObjects}
          style={{
            height: 40,
            padding: '0 24px',
            borderRadius: 100,
            border: 'none',
            background: '#4570FF',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0px 1px 1px rgba(0,0,0,0.03), 0px 1px 3px rgba(0,0,0,0.02), 0px 2px 2px rgba(0,0,0,0.02)',
          }}
        >
          <span style={{ fontFamily: 'Saans, sans-serif', fontWeight: 600, fontSize: 16, lineHeight: '24px', letterSpacing: '-0.16px', color: 'white', whiteSpace: 'nowrap' }}>
            Find objects
          </span>
        </button>
      }
    />
  )
}

// A white highlight sweeps around the ring instead of a solid border — the inner disc masks
// everything but a thin edge, so the conic-gradient behind it reads as a moving glow.
function LoadingIndicator() {
  return (
    <div style={{ width: 40, height: 40, position: 'relative', boxShadow: '0px 1px 2px rgba(0,0,0,0.03), 0px 1px 6px rgba(0,0,0,0.02), 0px 2px 4px rgba(0,0,0,0.02)', borderRadius: '50%' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          background: 'conic-gradient(rgba(255,255,255,0) 0deg, rgba(255,255,255,0) 220deg, rgba(255,255,255,0.95) 270deg, rgba(255,255,255,0) 320deg)',
          animation: 'loading-ring-spin 1.6s linear infinite',
        }}
      />
      <div style={{ position: 'absolute', inset: 3, borderRadius: '50%', background: '#4570FF' }} />
    </div>
  )
}

function LoadingStateScene() {
  return <PreDecompositionBackdrop icon={<EditObjectAnimatedIcon paused={false} />} action={<LoadingIndicator />} />
}

function InteractiveScene({
  showOriginalBox,
  showDiagonalLines,
  showGlimmer,
  layerOpacity,
  uniformLayerColor,
  showObjectThumbnail,
  selectedId,
  setSelectedId,
  layers,
  setLayers,
  openContextMenu,
  closeContextMenu,
}: {
  showOriginalBox: boolean
  showDiagonalLines: boolean
  showGlimmer: boolean
  layerOpacity: number
  uniformLayerColor: boolean
  showObjectThumbnail: boolean
  selectedId: string | null
  setSelectedId: (id: string | null) => void
  layers: Layer[]
  setLayers: React.Dispatch<React.SetStateAction<Layer[]>>
  openContextMenu: (layerId: string, e: React.MouseEvent) => void
  closeContextMenu: () => void
}) {
  const [isDragging, setIsDragging] = useState(false)
  const dragRef = useRef<DragState | null>(null)
  const sceneRef = useRef<HTMLDivElement>(null)

  const getSceneOffset = useCallback(() => {
    const rect = sceneRef.current?.getBoundingClientRect()
    return rect ? { x: rect.left, y: rect.top } : { x: 0, y: 0 }
  }, [])

  const startDrag = useCallback((handle: HandleType, layerId: string, e: React.PointerEvent) => {
    e.preventDefault()
    e.stopPropagation()
    closeContextMenu()
    const layer = layers.find((l) => l.id === layerId)!
    setSelectedId(layerId)
    if (layer.deleted) return // hidden layers can't be moved, resized, or rotated

    const offset = getSceneOffset()
    const px = e.clientX - offset.x
    const py = e.clientY - offset.y

    let fixedX = 0
    let fixedY = 0
    if (handle === 'tl' || handle === 'tr' || handle === 'bl' || handle === 'br') {
      const fixed = boxCorners(layer)[OPPOSITE_CORNER[handle]]
      fixedX = fixed.x
      fixedY = fixed.y
    }

    dragRef.current = {
      handle,
      layerId,
      startPX: px,
      startPY: py,
      startCX: layer.cx,
      startCY: layer.cy,
      startRot: layer.rot,
      startW: layer.w,
      startH: layer.h,
      fixedX,
      fixedY,
    }

    ;(e.target as Element).setPointerCapture(e.pointerId)
    setIsDragging(true)
  }, [layers, getSceneOffset, closeContextMenu, setSelectedId])

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    const drag = dragRef.current
    if (!drag) return
    const offset = getSceneOffset()
    const px = e.clientX - offset.x
    const py = e.clientY - offset.y
    setLayers((prev) => applyDrag(prev, drag, px, py))
  }, [getSceneOffset])

  const onPointerUp = useCallback(() => {
    dragRef.current = null
    setIsDragging(false)
  }, [])

  const onLayerDown = useCallback((layerId: string, e: React.PointerEvent) => {
    if (e.button !== 0) return
    startDrag('move', layerId, e)
  }, [startDrag])

  const onHandleDown = useCallback((layerId: string, handle: HandleType, e: React.PointerEvent) => {
    startDrag(handle, layerId, e)
  }, [startDrag])

  useEffect(() => {
    if (!selectedId) return
    const ARROW_DELTAS: Record<string, [number, number]> = {
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { closeContextMenu(); return }
      const delta = ARROW_DELTAS[e.key]
      if (!delta) return
      e.preventDefault()
      const step = e.shiftKey ? 10 : 1
      const [dx, dy] = delta
      setLayers((prev) => prev.map((l) => (l.id === selectedId ? { ...l, cx: l.cx + dx * step, cy: l.cy + dy * step } : l)))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedId, closeContextMenu])

  const selectedLayer = layers.find((l) => l.id === selectedId)

  return (
    <div
      ref={sceneRef}
      style={{ width: SCENE_W, height: SCENE_H, position: 'relative', overflow: 'hidden', cursor: dragRef.current ? CURSOR_MAP[dragRef.current.handle] : 'default' }}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerDown={() => closeContextMenu()}
      onClick={(e) => { if (e.target === sceneRef.current) setSelectedId(null) }}
    >
      {/* red_2 background overlay */}
      <div style={{ position: 'absolute', left: '50%', top: 1, width: 1072, height: 598, transform: 'translateX(calc(-50% + 39px))', pointerEvents: 'none' }}>
        <img src={imgSceneThumbnail2} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      {/* Interactive layers */}
      {layers.map((layer, i) => {
        const isSelected = layer.id === selectedId
        const displayColor = uniformLayerColor ? UNIFORM_LAYER_COLOR : layer.color
        // Stagger glimmer: each layer fires every 5.5s, offset by 1.8s each
        const glimmerDelay = `${i * 1.8}s`
        const glimmerDuration = '5.5s'
        return (
          <div
            key={layer.id}
            style={{
              position: 'absolute',
              left: layer.cx - layer.w / 2,
              top: layer.cy - layer.h / 2,
              width: layer.w,
              height: layer.h,
              transform: `rotate(${layer.rot}deg)`,
              transformOrigin: 'center',
              cursor: 'grab',
              touchAction: 'none',
              userSelect: 'none',
              overflow: 'hidden',
            }}
            onPointerDown={(e) => onLayerDown(layer.id, e)}
            onContextMenu={(e) => openContextMenu(layer.id, e)}
          >
            {/* Content wrapper — carries the layer's own opacity, independent of the border below */}
            <div style={{ width: '100%', height: '100%', opacity: layerOpacity }}>
              {showObjectThumbnail && (
                <img
                  src={layer.src}
                  alt={layer.id}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    pointerEvents: 'none',
                    display: 'block',
                    transform: `scale(${layer.flipX ? -1 : 1}, ${layer.flipY ? -1 : 1})`,
                  }}
                  draggable={false}
                />
              )}
              {/* Glimmer sweep — hidden when any layer is selected, deleted, or disabled in prototype settings */}
              {showGlimmer && !selectedId && !layer.deleted && (
                <div
                  className="layer-glimmer-sweep"
                  style={{
                    '--glimmer-delay': glimmerDelay,
                    animationDuration: glimmerDuration,
                  } as React.CSSProperties}
                />
              )}
            </div>
            {/* Deleted-state hatch overlay — diagonal stripes in the layer's own bounding-box color */}
            {layer.deleted && (
              <div style={{
                position: 'absolute',
                inset: 0,
                background: `repeating-linear-gradient(45deg, ${displayColor} 0px, ${displayColor} 2px, transparent 2px, transparent 10px)`,
                opacity: 0.5,
                pointerEvents: 'none',
              }} />
            )}
            {/* Border — inset box-shadow paints inside the box, never clipped by overflow:hidden. Dimmed at rest; deleted layers always show their (dimmed) border regardless of selection. */}
            {layer.deleted ? (
              <div style={{
                position: 'absolute',
                inset: 0,
                boxShadow: `inset 0 0 0 1px ${displayColor}`,
                opacity: 0.5,
                pointerEvents: 'none',
              }} />
            ) : (
              !isSelected && !selectedId && (
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  boxShadow: `inset 0 0 0 1px ${displayColor}`,
                  opacity: 0.5,
                  pointerEvents: 'none',
                }} />
              )
            )}
          </div>
        )
      })}

      {/* Bounding box SVG overlay for selected layer — hidden layers can't be moved/resized/rotated, so no handles */}
      {selectedLayer && !selectedLayer.deleted && (
        <BoundingBoxOverlay
          layer={{ ...selectedLayer, color: uniformLayerColor ? UNIFORM_LAYER_COLOR : selectedLayer.color }}
          original={ORIGINAL_LAYERS_BY_ID[selectedLayer.originalId]}
          showOriginalBox={showOriginalBox}
          showDiagonalLines={showDiagonalLines}
          onHandleDown={(handle, e) => onHandleDown(selectedLayer.id, handle, e)}
        />
      )}

      {/* Scene border */}
      <div style={{ position: 'absolute', inset: 0, border: '1px solid rgba(255,255,255,0.15)', pointerEvents: 'none' }} />
    </div>
  )
}

// ─── Header ──────────────────────────────────────────────────────────────────

function AppHeader() {
  return (
    <div
      className="relative shrink-0 flex items-center justify-between px-3"
      style={{ height: 56, background: '#131316', borderBottom: '1px solid #40404a' }}
    >
      {/* Logo + breadcrumb */}
      <div className="flex items-center gap-4">
        <svg width="32" height="32" viewBox="0 0 32 32.067" fill="none">
          <path d={svgPaths.p2d74a820} fill="white" />
        </svg>
        <div className="flex items-center gap-2">
          <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: 14, fontFamily: 'Saans, sans-serif', letterSpacing: '-0.14px' }}>Makeup</span>
          <div style={{ width: 1, height: 16, background: '#26262c' }} />
          <span style={{ color: 'white', fontSize: 14, fontFamily: 'Saans, sans-serif', letterSpacing: '-0.14px' }}>Beauty product</span>
        </div>
      </div>
      {/* Right: user */}
      <div className="flex items-center gap-2">
        <span style={{ color: 'white', fontSize: 14, fontFamily: 'Saans, sans-serif', letterSpacing: '-0.14px' }}>English</span>
        <div style={{ width: 32, height: 32, borderRadius: '50%', overflow: 'hidden', background: 'rgba(255,255,255,0.25)' }}>
          <img src={imgImage} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </div>
    </div>
  )
}

// ─── Left sidebar ────────────────────────────────────────────────────────────

function EyeOffIcon({ color = 'white' }: { color?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M2 2l12 12M6.5 6.7A2.2 2.2 0 0 0 8 10.2c.55 0 1.05-.2 1.44-.53M4.1 4.4C2.6 5.4 1.5 7 1 8c1.2 2.6 3.9 4.7 7 4.7 1.1 0 2.1-.25 3-.68M9.9 3.55c-.6-.16-1.24-.25-1.9-.25 3.1 0 5.8 2.1 7 4.7-.35.75-.85 1.55-1.5 2.27"
        stroke={color}
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function EyeIcon({ color = 'white' }: { color?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M1 8c1.2-2.6 3.9-4.7 7-4.7s5.8 2.1 7 4.7c-1.2 2.6-3.9 4.7-7 4.7S2.2 10.6 1 8Z"
        stroke={color}
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="8" r="2.2" stroke={color} strokeWidth="1.3" />
    </svg>
  )
}

function TrashIcon({ color = 'white' }: { color?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2.5 4.5h11" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
      <path d="M6 4.5V3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1.5" stroke={color} strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M3.5 4.5l0.7 9a1.3 1.3 0 0 0 1.3 1.2h5a1.3 1.3 0 0 0 1.3-1.2l0.7-9" stroke={color} strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M6.5 7.3v5M9.5 7.3v5" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

const SIDEBAR_LAYER_ITEMS = [
  { id: 'lipstick', label: 'Lipstick', thumb: imgLayerThumbnail },
  { id: 'cream', label: 'Foundation', thumb: imgLayerThumbnail1 },
  { id: 'cap', label: 'Cap', thumb: imgCap },
]

function LeftSidebar({
  selectedId,
  onSelectLayer,
  layers,
  setLayers,
  openContextMenu,
  sceneStage,
  showObjectThumbnail,
}: {
  selectedId: string | null
  onSelectLayer: (id: string) => void
  layers: Layer[]
  setLayers: React.Dispatch<React.SetStateAction<Layer[]>>
  openContextMenu: (layerId: string, e: React.MouseEvent) => void
  sceneStage: 'empty' | 'loading' | 'result'
  showObjectThumbnail: boolean
}) {
  return (
    <div
      style={{ width: 300, background: '#131316', borderRight: '1px solid #2f2f37', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
    >
      {/* Scenes section */}
      <div style={{ borderBottom: '1px solid #2f2f37', height: '50vh', overflow: 'auto', flexShrink: 0 }}>
        <div style={{ padding: '24px 24px 8px' }}>
          <div className="flex items-center justify-between">
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', fontFamily: 'Saans, sans-serif', letterSpacing: 0 }}>SCENES</span>
            <div className="flex items-center gap-1">
              <button style={{ width: 24, height: 24, borderRadius: '50%', background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <svg width="11" height="11" viewBox="0 0 10.75 11.25" fill="none">
                  <path d={svgPaths.p36e59000} fill="rgba(255,255,255,0.45)" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        {/* Scene 12 row */}
        <div style={{ padding: '0 16px 16px' }}>
          <div style={{ borderRadius: 16, padding: 8 }}>
            <div className="flex items-center gap-3">
              <div style={{ width: 40, height: 40, borderRadius: 8, overflow: 'hidden', flexShrink: 0 }}>
                <img src={imgSceneThumbnail2} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <span style={{ flex: 1, fontSize: 14, color: 'white', fontFamily: 'Saans, sans-serif' }}>Scene 12</span>
              <div className="flex items-center gap-0.5">
                <button style={{ width: 24, height: 24, borderRadius: '50%', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="10" height="7" viewBox="0 0 10.3905 7" fill="none">
                    <path d={svgPaths.p55617c0} fill="rgba(255,255,255,0.45)" />
                  </svg>
                </button>
              </div>
            </div>
            {/* Layer items — before decomposition there's just the one full image, not yet split into objects */}
            <div style={{ paddingLeft: 44, marginTop: 8, display: 'flex', flexDirection: 'column', gap: 4 }}>
              {sceneStage !== 'result' ? (
                <div className="flex items-center gap-3" style={{ padding: '8px', borderRadius: 8, width: '100%' }}>
                  <div style={{ width: 24, height: 24, borderRadius: 8, overflow: 'hidden', flexShrink: 0 }}>
                    <img src={imgSceneThumbnail2} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <span style={{ flex: 1, fontSize: 12, color: 'rgba(255,255,255,0.45)', fontFamily: 'Saans, sans-serif' }}>Full image</span>
                </div>
              ) : SIDEBAR_LAYER_ITEMS.map(({ id, label, thumb }) => {
                const isSelected = id === selectedId
                const isDeleted = layers.find((l) => l.id === id)?.deleted ?? false
                return (
                  <div
                    key={id}
                    onClick={() => onSelectLayer(id)}
                    onContextMenu={(e) => openContextMenu(id, e)}
                    className="flex items-center gap-3"
                    style={{
                      padding: '8px',
                      borderRadius: 8,
                      background: isSelected ? '#26262c' : 'transparent',
                      cursor: 'pointer',
                      textAlign: 'left',
                      width: '100%',
                    }}
                  >
                    <div style={{ width: 24, height: 24, borderRadius: 8, overflow: 'hidden', background: '#40404a', flexShrink: 0, opacity: isDeleted ? 0.4 : 1 }}>
                      {showObjectThumbnail && <img src={thumb} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />}
                    </div>
                    <span style={{ flex: 1, fontSize: 12, color: isDeleted ? 'rgba(255,255,255,0.3)' : isSelected ? 'white' : 'rgba(255,255,255,0.45)', fontFamily: 'Saans, sans-serif' }}>{label}</span>
                    {isDeleted && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          setLayers((prev) => prev.map((l) => (l.id === id ? { ...l, deleted: false } : l)))
                        }}
                        style={{ width: 24, height: 24, borderRadius: 8, border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
                      >
                        <EyeOffIcon color="rgba(255,255,255,0.45)" />
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Library section */}
      <div style={{ flex: 1, overflow: 'auto' }}>
        <div style={{ padding: '24px 24px 8px' }}>
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', fontFamily: 'Saans, sans-serif' }}>LIBRARY</span>
        </div>

        {/* Products */}
        <div style={{ padding: '0 16px 8px' }}>
          <div className="flex items-center justify-between" style={{ padding: '0 8px 8px' }}>
            <span style={{ fontSize: 12, color: 'white', fontFamily: 'Saans, sans-serif' }}>Products</span>
          </div>
          <div style={{ paddingLeft: 8, display: 'flex', gap: 8 }}>
            {[imgImage2, imgImage5, imgImage6].map((img, i) => (
              <div key={i} style={{ width: 100, height: 100, borderRadius: 8, overflow: 'hidden', border: '1px solid #2f2f37', position: 'relative', flexShrink: 0 }}>
                <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', bottom: 4, right: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 16, width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.85)', fontFamily: 'Saans, sans-serif' }}>2</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Uploads */}
        <div style={{ padding: '8px 16px' }}>
          <div className="flex items-center justify-between" style={{ padding: '0 8px 8px' }}>
            <span style={{ fontSize: 12, color: 'white', fontFamily: 'Saans, sans-serif' }}>Uploads</span>
          </div>
          <div style={{ paddingLeft: 8, display: 'flex', gap: 8 }}>
            <div style={{ width: 100, height: 100, borderRadius: 8, overflow: 'hidden', border: '1px solid #2f2f37', position: 'relative', flexShrink: 0 }}>
              <img src={imgImage1} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Right sidebar ────────────────────────────────────────────────────────────

function RightSidebar() {
  return (
    <div style={{ width: 56, background: '#131316', borderLeft: '1px solid #40404a', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 12 }}>
      <button style={{ width: 32, height: 32, borderRadius: 8, background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="15.5" height="13.5" viewBox="0 0 15.5 13.5" fill="none">
          <path d={svgPaths.p25e48380} fill="white" />
        </svg>
      </button>
    </div>
  )
}

// ─── Task bar (left floating panel) ──────────────────────────────────────────

const TASKS = [
  { label: 'Models', iconPath: svgPaths.p379000, w: 21, h: 19.5, vb: '0 0 21 19.5003' },
  { label: 'Combo', iconPath: svgPaths.pac99580, w: 21.59, h: 21.52, vb: '0 0 21.5897 21.5233' },
  { label: 'Variation', iconPath: svgPaths.p3cfc6b80, w: 22.59, h: 17.24, vb: '0 0 22.5913 17.238' },
  {
    label: 'Edit objects',
    iconPath:
      'M9.97558 1.8545C11.2013 1.04899 12.7987 1.04899 14.0244 1.8545L21.9834 7.08497C23.0055 7.757 23.0055 9.24301 21.9834 9.91505L18.8105 12L21.9834 14.085C23.0055 14.757 23.0055 16.243 21.9834 16.915L14.0244 22.1455C12.7987 22.951 11.2013 22.951 9.97558 22.1455L2.0166 16.915C0.994468 16.243 0.994467 14.757 2.0166 14.085L5.18847 12L2.0166 9.91505C0.994468 9.24301 0.994468 7.757 2.0166 7.08497L9.97558 1.8545ZM14.0244 15.1455C12.7987 15.951 11.2013 15.951 9.97558 15.1455L6.55371 12.8975L2.84082 15.3379C2.71986 15.4174 2.71986 15.5826 2.84082 15.6621L10.7998 20.8926C11.5253 21.3693 12.4747 21.3693 13.2002 20.8926L21.1592 15.6621C21.2801 15.5826 21.2801 15.4174 21.1592 15.3379L17.4453 12.8975L14.0244 15.1455ZM13.2002 3.10743C12.4747 2.63073 11.5253 2.63073 10.7998 3.10743L2.84082 8.3379C2.71986 8.41739 2.71986 8.58263 2.84082 8.66212L10.7998 13.8926C11.5253 14.3693 12.4747 14.3693 13.2002 13.8926L21.1592 8.66212C21.2801 8.58263 21.2801 8.41739 21.1592 8.3379L13.2002 3.10743Z',
    w: 24,
    h: 24,
    vb: '0 0 24 24',
    active: true,
  },
  { label: 'Blend', iconPath: svgPaths.p257d3280, w: 23.5, h: 23.5, vb: '0 0 23.5 23.5' },
  { label: 'Angle', iconPath: svgPaths.p2b4b0270, w: 19.5, h: 21.5, vb: '0 0 19.5 21.5004' },
  { label: 'Light', iconPath: svgPaths.p3a1e9a80, w: 16.5, h: 21.5, vb: '0 0 16.5 21.5' },
  { label: 'Remove', iconPath: svgPaths.p1b67ff00, w: 21.5, h: 20.5, vb: '0 0 21.4987 20.5003' },
  { label: 'Segment', iconPath: svgPaths.p37f31a80, w: 21.5, h: 21.5, vb: '0 0 21.4995 21.4998' },
  { label: 'Retouch', iconPath: svgPaths.p21318c00, w: 18.87, h: 20.84, vb: '0 0 18.8691 20.8399' },
  { label: 'Upscale', iconPath: svgPaths.p397f1c80, w: 19.5, h: 19.5, vb: '0 0 19.5 19.5' },
  { label: 'Expand', iconPath: svgPaths.p17bab570, w: 19.5, h: 19.5, vb: '0 0 19.5 19.5' },
  { label: 'Replicate', iconPath: svgPaths.p3aab4780, w: 21.17, h: 15.51, vb: '0 0 21.1663 15.5101' },
]

function TaskBarPanel() {
  return (
    <div
      style={{
        position: 'absolute',
        left: 16,
        top: 16,
        width: 180,
        background: 'rgba(38,38,44,0.88)',
        backdropFilter: 'blur(16px)',
        borderRadius: 16,
        border: '1px solid #2f2f37',
        boxShadow: '0 4px 32px 4px rgba(0,0,0,0.24)',
        overflow: 'hidden',
      }}
    >
      <div style={{ padding: 8, display: 'flex', flexDirection: 'column', gap: 4 }}>
        {TASKS.map(({ label, iconPath, w, h, vb, active }) => (
          <button
            key={label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 12px',
              borderRadius: 8,
              border: 'none',
              background: active ? '#131316' : 'transparent',
              cursor: 'pointer',
              width: '100%',
              textAlign: 'left',
            }}
          >
            <div style={{ width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <svg width={w} height={h} viewBox={vb} fill="none">
                <path d={iconPath} fill={active ? '#4570FF' : 'white'} />
              </svg>
            </div>
            <span style={{ flex: 1, fontSize: 14, color: active ? '#4570FF' : 'white', fontFamily: 'Saans, sans-serif', letterSpacing: '-0.14px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {label}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

// ─── Generation settings panel ────────────────────────────────────────────────

function ApplyTooltip({ anchor }: { anchor: { x: number; y: number } }) {
  return createPortal(
    <div
      style={{
        position: 'fixed',
        left: anchor.x,
        top: anchor.y,
        transform: 'translate(-50%, -100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        pointerEvents: 'none',
        zIndex: 1000,
      }}
    >
      <div style={{ background: '#50505d', borderRadius: 6, padding: '4px 8px' }}>
        <p
          style={{
            margin: 0,
            fontFamily: 'Saans, sans-serif',
            fontSize: 14,
            lineHeight: 1.4,
            letterSpacing: '-0.14px',
            color: 'white',
            textAlign: 'center',
            whiteSpace: 'nowrap',
          }}
        >
          Move, resize or rotate at least
          <br />
          one object before applying
        </p>
      </div>
      <svg width="16" height="7.17157" viewBox="0 0 16 7.17157" fill="none">
        <path d="M0 0H8H16L9.41421 6.58579C8.63316 7.36684 7.36683 7.36683 6.58579 6.58579L0 0Z" fill="#50505D" />
      </svg>
    </div>,
    document.body
  )
}

function GenerationSettingsPanel({ layers }: { layers: Layer[] }) {
  const hasChanges = hasSceneChanged(layers)
  const [tooltipAnchor, setTooltipAnchor] = useState<{ x: number; y: number } | null>(null)
  const applyWrapRef = useRef<HTMLDivElement>(null)
  return (
    <div
      style={{
        width: 360,
        background: 'rgba(38,38,44,0.88)',
        backdropFilter: 'blur(16px)',
        borderRadius: 16,
        overflow: 'hidden',
        boxShadow: '0 4px 32px 4px rgba(0,0,0,0.24)',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 24px', borderBottom: '1px solid #50505d' }}>
        <span style={{ fontSize: 14, color: 'white', fontFamily: 'Saans, sans-serif', letterSpacing: '-0.14px' }}>Edit objects settings</span>
        <button style={{ width: 24, height: 24, borderRadius: 8, border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d={svgPaths.p342b780} fill="white" transform="rotate(-45 5 5)" />
          </svg>
        </button>
      </div>
      {/* Content */}
      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 24 }}>
        {/* Description */}
        <span
          style={{
            width: 312,
            height: 40,
            flex: 'none',
            flexGrow: 1,
            fontFamily: 'Saans, sans-serif',
            fontStyle: 'normal',
            fontWeight: 400,
            fontSize: 14,
            lineHeight: '140%',
            letterSpacing: '-0.01em',
            color: '#FFFFFF',
          }}
        >
          Move, rotate, resize or remove any objects to recompose your scene.
        </span>
        {/* Resolution row */}
        <div className="flex items-center justify-between">
          <span style={{ fontSize: 14, color: 'white', fontFamily: 'Saans, sans-serif' }}>Resolution</span>
          <div style={{ display: 'flex', gap: 2, padding: 2, background: '#26262c', borderRadius: 8, border: '1px solid #40404a' }}>
            <div style={{ padding: '2px 8px', borderRadius: 6, background: '#26262c' }}>
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', fontFamily: 'Saans, sans-serif' }}>1K</span>
            </div>
            <div style={{ padding: '2px 8px', borderRadius: 6, background: '#50505d' }}>
              <span style={{ fontSize: 12, color: 'white', fontFamily: 'Saans, sans-serif' }}>2K</span>
            </div>
          </div>
        </div>
        {/* Actions row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button style={{ width: 24, height: 24, borderRadius: '50%', background: '#26262c', border: '1px solid #40404a', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: 'white', fontSize: 14 }}>−</span>
            </button>
            <span style={{ color: 'white', fontFamily: 'Saans, sans-serif', fontSize: 16 }}>4</span>
            <button style={{ width: 24, height: 24, borderRadius: '50%', background: '#26262c', border: '1px solid #40404a', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d={svgPaths.p342b780} fill="white" />
              </svg>
            </button>
          </div>
          <div
            ref={applyWrapRef}
            style={{ position: 'relative' }}
            onMouseEnter={() => {
              if (hasChanges) return
              const rect = applyWrapRef.current?.getBoundingClientRect()
              if (rect) setTooltipAnchor({ x: rect.left + rect.width / 2, y: rect.top - 8 })
            }}
            onMouseLeave={() => setTooltipAnchor(null)}
          >
            {!hasChanges && tooltipAnchor && <ApplyTooltip anchor={tooltipAnchor} />}
            <button
              style={{ height: 40, padding: '0 24px', borderRadius: 100, background: '#4570FF', border: 'none', cursor: hasChanges ? 'pointer' : 'not-allowed' }}
            >
              <span style={{ color: 'white', fontFamily: 'Saans, sans-serif', fontSize: 16, fontWeight: 600, letterSpacing: '-0.16px' }}>Apply</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Bottom toolbar ───────────────────────────────────────────────────────────

function BottomToolbar() {
  return (
    <div style={{ position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 4px', background: '#131316', border: '1px solid #26262c', borderRadius: 100, height: 48 }}>
        {/* Cursor (active) */}
        <button style={{ width: 40, height: 40, borderRadius: '50%', background: '#4570FF', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d={svgPaths.p5a4cc00} fill="white" />
          </svg>
        </button>
        {/* Hand */}
        <button style={{ width: 40, height: 40, borderRadius: '50%', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="21" height="23.5" viewBox="0 0 21.1405 23.5105" fill="none">
            <path d={svgPaths.p298fe2f0} fill="white" />
          </svg>
        </button>
        <div style={{ width: 1, height: '100%', background: '#2f2f37' }} />
        {/* Paint */}
        <button style={{ width: 40, height: 40, borderRadius: '50%', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d={svgPaths.p9239600} fill="white" />
          </svg>
        </button>
        {/* Text */}
        <button style={{ width: 40, height: 40, borderRadius: '50%', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d={svgPaths.p2b8af680} fill="white" />
          </svg>
        </button>
        {/* Rectangle */}
        <button style={{ width: 40, height: 40, borderRadius: '50%', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="17.5" height="17.5" viewBox="0 0 17.5 17.5" fill="none">
            <path d={svgPaths.p1cc06d50} fill="white" />
          </svg>
        </button>
      </div>
    </div>
  )
}

// ─── Prototype settings panel ─────────────────────────────────────────────────

function Switch({ checked, onChange }: { checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      role="switch"
      aria-checked={checked}
      style={{
        width: 36,
        height: 20,
        borderRadius: 999,
        border: 'none',
        cursor: 'pointer',
        position: 'relative',
        flexShrink: 0,
        background: checked ? '#4570FF' : '#40404A',
        transition: 'background 0.15s ease',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 2,
          left: checked ? 18 : 2,
          width: 16,
          height: 16,
          borderRadius: '50%',
          background: 'white',
          transition: 'left 0.15s ease',
        }}
      />
    </button>
  )
}

function Slider({ value, onChange, min = 0, max = 1, step = 0.01 }: { value: number; onChange: (value: number) => void; min?: number; max?: number; step?: number }) {
  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      style={{ width: 96, accentColor: '#4570FF', cursor: 'pointer' }}
    />
  )
}

function PrototypeSettingsPanel({
  showOriginalBox,
  onToggleShowOriginalBox,
  showDiagonalLines,
  onToggleShowDiagonalLines,
  showGlimmer,
  onToggleShowGlimmer,
  layerOpacity,
  onChangeLayerOpacity,
  uniformLayerColor,
  onToggleUniformLayerColor,
  showObjectThumbnail,
  onToggleShowObjectThumbnail,
}: {
  showOriginalBox: boolean
  onToggleShowOriginalBox: (value: boolean) => void
  showDiagonalLines: boolean
  onToggleShowDiagonalLines: (value: boolean) => void
  showGlimmer: boolean
  onToggleShowGlimmer: (value: boolean) => void
  layerOpacity: number
  onChangeLayerOpacity: (value: number) => void
  uniformLayerColor: boolean
  onToggleUniformLayerColor: (value: boolean) => void
  showObjectThumbnail: boolean
  onToggleShowObjectThumbnail: (value: boolean) => void
}) {
  const [collapsed, setCollapsed] = useState(false)
  return (
    <div
      style={{
        position: 'absolute',
        right: 16,
        top: 16,
        width: 280,
        background: 'rgba(38,38,44,0.88)',
        backdropFilter: 'blur(16px)',
        borderRadius: 16,
        border: '1px solid #2f2f37',
        boxShadow: '0 4px 32px 4px rgba(0,0,0,0.24)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 16px',
          borderBottom: collapsed ? 'none' : '1px solid #2f2f37',
        }}
      >
        <span style={{ fontSize: 13, color: 'white', fontFamily: 'Saans, sans-serif', letterSpacing: '-0.13px' }}>
          Prototype settings
        </span>
        <button
          onClick={() => setCollapsed((c) => !c)}
          style={{ width: 24, height: 24, borderRadius: 8, border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <svg
            width="10"
            height="6"
            viewBox="0 0 10 6"
            fill="none"
            style={{ transform: collapsed ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s ease' }}
          >
            <path d="M1 1l4 4 4-4" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      {!collapsed && (
        <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', fontFamily: 'Saans, sans-serif' }}>
              Show original bounding box
            </span>
            <Switch checked={showOriginalBox} onChange={onToggleShowOriginalBox} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', fontFamily: 'Saans, sans-serif' }}>
              Show diagonal lines
            </span>
            <Switch checked={showDiagonalLines} onChange={onToggleShowDiagonalLines} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', fontFamily: 'Saans, sans-serif' }}>
              Show layer glimmer
            </span>
            <Switch checked={showGlimmer} onChange={onToggleShowGlimmer} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', fontFamily: 'Saans, sans-serif' }}>
              Layer opacity
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Slider value={layerOpacity} onChange={onChangeLayerOpacity} />
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', fontFamily: 'Saans, sans-serif', minWidth: 34, textAlign: 'right' }}>
                {Math.round(layerOpacity * 100)}%
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', fontFamily: 'Saans, sans-serif' }}>
              Same color for all objects
            </span>
            <Switch checked={uniformLayerColor} onChange={onToggleUniformLayerColor} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', fontFamily: 'Saans, sans-serif' }}>
              Show object thumbnail
            </span>
            <Switch checked={showObjectThumbnail} onChange={onToggleShowObjectThumbnail} />
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Main canvas ──────────────────────────────────────────────────────────────

function MainCanvas({
  selectedId,
  setSelectedId,
  layers,
  setLayers,
  openContextMenu,
  closeContextMenu,
  sceneStage,
  setSceneStage,
  showObjectThumbnail,
  setShowObjectThumbnail,
}: {
  selectedId: string | null
  setSelectedId: (id: string | null) => void
  layers: Layer[]
  setLayers: React.Dispatch<React.SetStateAction<Layer[]>>
  openContextMenu: (layerId: string, e: React.MouseEvent) => void
  closeContextMenu: () => void
  sceneStage: 'empty' | 'loading' | 'result'
  setSceneStage: (stage: 'empty' | 'loading' | 'result') => void
  showObjectThumbnail: boolean
  setShowObjectThumbnail: (value: boolean) => void
}) {
  const [showOriginalBox, setShowOriginalBox] = useState(true)
  const [showGlimmer, setShowGlimmer] = useState(true)
  const [layerOpacity, setLayerOpacity] = useState(0.5)
  const [showDiagonalLines, setShowDiagonalLines] = useState(false)
  const [uniformLayerColor, setUniformLayerColor] = useState(true)

  // Fake decomposition delay — auto-advance from the loading state to the result after 15s.
  useEffect(() => {
    if (sceneStage !== 'loading') return
    const timer = setTimeout(() => setSceneStage('result'), 15000)
    return () => clearTimeout(timer)
  }, [sceneStage, setSceneStage])

  return (
    <div style={{ flex: 1, position: 'relative', background: '#131316', overflow: 'hidden' }}>
      {/* Background dots feel */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.14) 1px, transparent 1px)', backgroundSize: '24px 24px', pointerEvents: 'none' }} />

      {/* Scene card + settings panel, centered together */}
      <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', display: 'flex', alignItems: 'flex-start', gap: 16 }}>
        {/* Scene card */}
        <div style={{ background: '#131316', borderRadius: 16, border: '0.5px solid rgba(255,255,255,0.1)', overflow: 'hidden' }}>
          <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {/* Scene title row */}
            <div className="flex items-center justify-between">
              <span style={{ fontSize: 14, color: 'white', fontFamily: 'Saans, sans-serif', letterSpacing: '-0.14px' }}>Scene 12</span>
              <button style={{ width: 32, height: 32, borderRadius: '50%', background: '#26262c', border: '1px solid #40404a', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d={svgPaths.p342b780} fill="white" transform="rotate(-45 5 5)" />
                </svg>
              </button>
            </div>

            {/* Scene content — empty → loading (fake delay) → interactive result */}
            {sceneStage === 'empty' ? (
              <EmptyStateScene onFindObjects={() => setSceneStage('loading')} />
            ) : sceneStage === 'loading' ? (
              <LoadingStateScene />
            ) : (
              <InteractiveScene
                showOriginalBox={showOriginalBox}
                showDiagonalLines={showDiagonalLines}
                showGlimmer={showGlimmer}
                layerOpacity={layerOpacity}
                uniformLayerColor={uniformLayerColor}
                showObjectThumbnail={showObjectThumbnail}
                selectedId={selectedId}
                setSelectedId={setSelectedId}
                layers={layers}
                setLayers={setLayers}
                openContextMenu={openContextMenu}
                closeContextMenu={closeContextMenu}
              />
            )}

            {/* Bottom row */}
            <div className="flex items-center justify-between">
              {sceneStage === 'result' ? (
                <button
                  onClick={() => setSceneStage('loading')}
                  style={{
                    height: 32,
                    padding: '0 12px',
                    borderRadius: 8,
                    background: '#26262c',
                    border: '1px solid #40404a',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0px 1px 1px rgba(0,0,0,0.03), 0px 1px 3px rgba(0,0,0,0.02), 0px 2px 2px rgba(0,0,0,0.02)',
                  }}
                >
                  <span style={{ fontSize: 14, color: 'white', fontFamily: 'Saans, sans-serif', letterSpacing: '-0.14px' }}>Re-detect objects</span>
                </button>
              ) : (
                <div />
              )}
              <button style={{ width: 32, height: 32, borderRadius: 8, background: '#26262c', border: '1px solid #40404a', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="2" height="10" viewBox="0 0 2 10" fill="none">
                  <path d={svgPaths.p1a158f00} fill="white" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Settings panel — inline, top-aligned; only relevant once objects have been found */}
        {sceneStage === 'result' && <GenerationSettingsPanel layers={layers} />}
      </div>

      {/* Floating zoom control */}
      <div style={{ position: 'absolute', bottom: 16, right: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 8px 8px 16px', background: '#131316', border: '1px solid #26262c', borderRadius: 100 }}>
          <span style={{ color: 'white', fontSize: 14, fontFamily: 'Saans, sans-serif', minWidth: 36, textAlign: 'center' }}>40%</span>
          <svg width="7" height="4.28" viewBox="0 0 7.06055 4.28039" fill="none">
            <path d={svgPaths.p3bddaf00} fill="white" />
          </svg>
          <div style={{ width: 1, height: 32, background: '#2f2f37' }} />
          <button style={{ width: 32, height: 32, borderRadius: '50%', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="15.14" height="15.14" viewBox="0 0 15.1429 15.1429" fill="none">
              <path d={svgPaths.p376c76f0} fill="rgba(255,255,255,0.85)" />
            </svg>
          </button>
        </div>
      </div>

      <TaskBarPanel />
      <BottomToolbar />
      <PrototypeSettingsPanel
        showOriginalBox={showOriginalBox}
        onToggleShowOriginalBox={setShowOriginalBox}
        showDiagonalLines={showDiagonalLines}
        onToggleShowDiagonalLines={setShowDiagonalLines}
        showGlimmer={showGlimmer}
        onToggleShowGlimmer={setShowGlimmer}
        layerOpacity={layerOpacity}
        onChangeLayerOpacity={setLayerOpacity}
        uniformLayerColor={uniformLayerColor}
        onToggleUniformLayerColor={setUniformLayerColor}
        showObjectThumbnail={showObjectThumbnail}
        onToggleShowObjectThumbnail={setShowObjectThumbnail}
      />
    </div>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [layers, setLayers] = useState<Layer[]>(INITIAL_LAYERS)
  const [contextMenu, setContextMenu] = useState<{ layerId: string; x: number; y: number } | null>(null)
  const [sceneStage, setSceneStage] = useState<'empty' | 'loading' | 'result'>('empty')
  const [showObjectThumbnail, setShowObjectThumbnail] = useState(true)
  const duplicateCounterRef = useRef(0)

  const openContextMenu = useCallback((layerId: string, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setSelectedId(layerId)
    setContextMenu({ layerId, x: e.clientX, y: e.clientY })
  }, [])

  const closeContextMenu = useCallback(() => setContextMenu(null), [])

  const resetLayerFields = useCallback((layerId: string, fields: Partial<Layer>) => {
    setLayers((prev) => prev.map((l) => (l.id === layerId ? { ...l, ...fields } : l)))
  }, [])

  const onResetObject = useCallback((layerId: string) => {
    const layer = layers.find((l) => l.id === layerId)
    if (!layer) return
    const original = ORIGINAL_LAYERS_BY_ID[layer.originalId]
    resetLayerFields(layerId, {
      cx: original.cx,
      cy: original.cy,
      w: original.w,
      h: original.h,
      rot: original.rot,
      flipX: original.flipX,
      flipY: original.flipY,
      deleted: false,
    })
  }, [resetLayerFields, layers])

  const onFlipHorizontal = useCallback((layerId: string) => {
    setLayers((prev) => prev.map((l) => (l.id === layerId ? { ...l, flipX: !l.flipX } : l)))
  }, [])

  const onFlipVertical = useCallback((layerId: string) => {
    setLayers((prev) => prev.map((l) => (l.id === layerId ? { ...l, flipY: !l.flipY } : l)))
  }, [])

  const onDeleteLayer = useCallback((layerId: string) => {
    const layer = layers.find((l) => l.id === layerId)
    if (!layer) return
    const original = ORIGINAL_LAYERS_BY_ID[layer.originalId]
    resetLayerFields(layerId, {
      cx: original.cx,
      cy: original.cy,
      w: original.w,
      h: original.h,
      rot: original.rot,
      flipX: original.flipX,
      flipY: original.flipY,
      deleted: true,
    })
  }, [resetLayerFields, layers])

  const onShowLayer = useCallback((layerId: string) => {
    resetLayerFields(layerId, { deleted: false })
  }, [resetLayerFields])

  const onDuplicateObject = useCallback((layerId: string) => {
    const source = layers.find((l) => l.id === layerId)
    if (!source) return
    duplicateCounterRef.current += 1
    // originalId carries over unchanged, so the duplicate shares the same fixed reference box as its source
    const duplicate: Layer = { ...source, id: `${source.id}-copy-${duplicateCounterRef.current}` }
    setLayers((prev) => [...prev, duplicate])
    setSelectedId(duplicate.id)
  }, [layers])

  const onDeleteObject = useCallback((layerId: string) => {
    setLayers((prev) => prev.filter((l) => l.id !== layerId))
    setSelectedId((prev) => (prev === layerId ? null : prev))
  }, [])

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: '#131316' }}>
      <AppHeader />
      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        <LeftSidebar
          selectedId={selectedId}
          onSelectLayer={setSelectedId}
          layers={layers}
          setLayers={setLayers}
          openContextMenu={openContextMenu}
          sceneStage={sceneStage}
          showObjectThumbnail={showObjectThumbnail}
        />
        <MainCanvas
          selectedId={selectedId}
          setSelectedId={setSelectedId}
          layers={layers}
          setLayers={setLayers}
          openContextMenu={openContextMenu}
          closeContextMenu={closeContextMenu}
          sceneStage={sceneStage}
          setSceneStage={setSceneStage}
          showObjectThumbnail={showObjectThumbnail}
          setShowObjectThumbnail={setShowObjectThumbnail}
        />
        <RightSidebar />
      </div>

      {/* Layer right-click context menu — shared by the canvas and the left sidebar, portaled to <body> so it floats free of any transformed ancestor */}
      {contextMenu && (
        <LayerContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          isHidden={layers.find((l) => l.id === contextMenu.layerId)?.deleted ?? false}
          isDuplicate={(() => {
            const layer = layers.find((l) => l.id === contextMenu.layerId)
            return layer ? layer.id !== layer.originalId : false
          })()}
          onClose={closeContextMenu}
          onDuplicateObject={() => onDuplicateObject(contextMenu.layerId)}
          onResetObject={() => onResetObject(contextMenu.layerId)}
          onFlipHorizontal={() => onFlipHorizontal(contextMenu.layerId)}
          onFlipVertical={() => onFlipVertical(contextMenu.layerId)}
          onDeleteLayer={() => onDeleteLayer(contextMenu.layerId)}
          onShowLayer={() => onShowLayer(contextMenu.layerId)}
          onDeleteObject={() => onDeleteObject(contextMenu.layerId)}
        />
      )}
    </div>
  )
}
