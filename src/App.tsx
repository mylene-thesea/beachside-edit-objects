import { useState, useRef, useCallback, useEffect } from 'react'
import { createPortal } from 'react-dom'
import svgPaths from './imports/ShowObjects2/svg-5dzkomxmmi'
import imgSceneThumbnail2 from './imports/ShowObjects2/f2e61da543c9b195e76b68d6d4ea79e0d7b4e845.png'
import imgLayerSplitBackground from './imports/ShowObjects2/layer-split-background.png'
import imgLayerSplitBox from './imports/ShowObjects2/layer-split-box.png'
import imgLipstick from './imports/ShowObjects2/layer-split-lipstick.png'
import imgFoundation from './imports/ShowObjects2/layer-split-foundation.png'
import imgLipstickcap from './imports/ShowObjects2/layer-split-lipstickcap.png'
import imgOriginalImage from './imports/ShowObjects2/layer-split-original-image.jpg'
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
  flipX: boolean
  flipY: boolean
  deleted: boolean
  locked: boolean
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

// Maps `targets` (given in the pristine `source` layer's coordinate space) into the space of
// `source`'s current position/size/rotation — so if the original image was moved or resized
// before the split, every split-out layer follows the same transform.
function transformLayersToMatch(pristineSource: Layer, currentSource: Layer, targets: Layer[]): Layer[] {
  const scale = currentSource.w / pristineSource.w
  const rotDelta = currentSource.rot - pristineSource.rot
  return targets.map((t) => {
    const { x, y } = localToWorld(
      (t.cx - pristineSource.cx) * scale,
      (t.cy - pristineSource.cy) * scale,
      currentSource.cx,
      currentSource.cy,
      rotDelta
    )
    return { ...t, cx: x, cy: y, w: t.w * scale, h: t.h * scale, rot: t.rot + rotDelta }
  })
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

// Before the split: the whole photo is itself a single movable/resizable layer.
const ORIGINAL_STAGE_LAYERS: Layer[] = [
  { id: 'original-image', src: imgOriginalImage, cx: 375.66, cy: 300.051, w: 1075.681, h: 599.899, rot: 0, flipX: false, flipY: false, deleted: false, locked: false, originalId: 'original-image' },
]

// After the split: every piece of the photo — including what used to be the flat background — is
// its own movable/resizable layer, from the Figma "layered" group.
const RESULT_STAGE_LAYERS: Layer[] = [
  { id: 'background', src: imgLayerSplitBackground, cx: 374, cy: 300, w: 1076, h: 600, rot: 0, flipX: false, flipY: false, deleted: false, locked: false, originalId: 'background' },
  { id: 'box', src: imgLayerSplitBox, cx: 318, cy: 327.25, w: 865, h: 480.5, rot: 0, flipX: false, flipY: false, deleted: false, locked: false, originalId: 'box' },
  { id: 'lipstick', src: imgLipstick, cx: 192.778, cy: 357.493, w: 311.557, h: 76.986, rot: 0, flipX: false, flipY: false, deleted: false, locked: false, originalId: 'lipstick' },
  { id: 'cream', src: imgFoundation, cx: 467.298, cy: 368.387, w: 168.596, h: 397.774, rot: 0, flipX: false, flipY: false, deleted: false, locked: false, originalId: 'cream' },
  { id: 'cap', src: imgLipstickcap, cx: 274.475, cy: 521.261, w: 189.949, h: 83.522, rot: 0, flipX: false, flipY: false, deleted: false, locked: false, originalId: 'cap' },
]

// Layers with no real alpha transparency (a flat JPEG, an RGB-only background plate) — masking the
// glimmer sweep to these would fall back to CSS mask's luminance mode and punch holes wherever the
// photo is dark, so their sweep just fills the whole box instead.
const OPAQUE_LAYER_IDS = new Set(['original-image', 'background'])

// Fixed at load; never mutated. Every duplicate shares its source's entry via Layer.originalId.
const ORIGINAL_LAYERS_BY_ID: Record<string, Layer> = Object.fromEntries(
  [...ORIGINAL_STAGE_LAYERS, ...RESULT_STAGE_LAYERS].map((l) => [l.id, l])
)

// Every bounding box renders in this color — there's no per-layer color anymore.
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
  onHandleDown,
}: {
  layer: Layer
  onHandleDown: (handle: HandleType, e: React.PointerEvent) => void
}) {
  const { cx, cy, w, h, rot } = layer
  const color = UNIFORM_LAYER_COLOR

  // Bounding box as SVG lines (outline + handles)
  // The box is w×h centered at (cx,cy) rotated by rot
  // We render it as an absolutely-positioned div with CSS transform

  const halfW = w / 2
  const halfH = h / 2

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
  subtext,
  shortcut,
  icon,
  onClick,
}: {
  label: string
  subtext?: string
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
        alignItems: subtext ? 'flex-start' : 'center',
        gap: 8,
        padding: subtext ? '6px 12px' : '0 12px',
        width: 200,
        height: subtext ? 'auto' : 32,
        borderRadius: 8,
        border: 'none',
        flexShrink: 0,
        background: hover ? 'rgba(255,255,255,0.06)' : 'transparent',
        cursor: 'pointer',
        textAlign: 'left',
      }}
    >
      {icon && (
        <div style={{ width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: subtext ? 4 : 0 }}>
          {icon}
        </div>
      )}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <span style={{ ...MENU_ITEM_FONT, color: 'white' }}>{label}</span>
        {subtext && <span style={{ ...MENU_ITEM_FONT, fontSize: 12, lineHeight: '140%', color: 'rgba(255,255,255,0.45)' }}>{subtext}</span>}
      </div>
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

function BringToFrontIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2.25C14.0711 2.25 15.75 3.92893 15.75 6V8.25H18.2305C20.1741 8.25 21.75 9.82591 21.75 11.7695V18.2305C21.75 20.1741 20.1741 21.75 18.2305 21.75H11.7695C9.82591 21.75 8.25 20.1741 8.25 18.2305V15.75H6C3.92893 15.75 2.25 14.0711 2.25 12V6C2.25 3.92893 3.92893 2.25 6 2.25H12ZM15.75 12C15.75 14.0711 14.0711 15.75 12 15.75H9.75V18.2305C9.75 19.3457 10.6543 20.25 11.7695 20.25H18.2305C19.3457 20.25 20.25 19.3457 20.25 18.2305V11.7695C20.25 10.6543 19.3457 9.75 18.2305 9.75H15.75V12Z"
        fill="white"
      />
    </svg>
  )
}

function SendToBackIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2.25C14.0711 2.25 15.75 3.92893 15.75 6V8.25H18.2305C20.1741 8.25 21.75 9.82591 21.75 11.7695V18.2305C21.75 20.1741 20.1741 21.75 18.2305 21.75H11.7695C9.82591 21.75 8.25 20.1741 8.25 18.2305V15.75H6C3.92893 15.75 2.25 14.0711 2.25 12V6C2.25 3.92893 3.92893 2.25 6 2.25H12ZM6 3.75C4.75736 3.75 3.75 4.75736 3.75 6V12C3.75 13.2426 4.75736 14.25 6 14.25H12C13.2426 14.25 14.25 13.2426 14.25 12V6C14.25 4.75736 13.2426 3.75 12 3.75H6Z"
        fill="white"
      />
    </svg>
  )
}

function AddToProductAssetIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M15.3343 0.00683595C16.2988 0.0750169 17.1633 0.647187 17.6 1.52051L20.4623 7.24513C20.9505 8.22215 20.8147 9.39621 20.1156 10.2354L12.4886 19.3867C11.3893 20.7056 9.36345 20.7054 8.264 19.3867L0.637033 10.2354C-0.0623002 9.39615 -0.198014 8.22226 0.290353 7.24513L3.15266 1.52051C3.61852 0.588953 4.57107 0 5.61263 0H15.14L15.3343 0.00683595ZM9.12728 18.0791L5.8597 9.50001H1.97786L9.12728 18.0791ZM11.6244 18.0791L18.7748 9.50001H14.8929L11.6244 18.0791ZM10.3763 17.1426L13.2874 9.50001H7.46517L10.3763 17.1426ZM5.61263 1.5C5.13923 1.5 4.70623 1.76803 4.49446 2.19141L1.63215 7.91505C1.61845 7.94246 1.60853 7.97197 1.597 8.00001H5.91243L9.16244 1.5H5.61263ZM7.59017 8.00001H13.1624L10.3763 2.42676L7.59017 8.00001ZM14.8402 8.00001H19.1556C19.1441 7.97198 19.1341 7.94246 19.1205 7.91505L16.2582 2.19141C16.073 1.82108 15.7184 1.56988 15.3158 1.5127L15.14 1.5H11.5902L14.8402 8.00001Z"
        fill="white"
        transform="translate(1.62 2)"
      />
    </svg>
  )
}

function InsertNewImageIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M9 1.5H3.75C2.50736 1.5 1.5 2.50736 1.5 3.75V8.43652L4.49902 5.4375L13.0293 13.9678L12.9971 14H16.25C17.4925 14 18.4998 12.9925 18.5 11.75V7H20V11.75C19.9998 13.8209 18.321 15.5 16.25 15.5H3.75C1.67903 15.5 0.00015785 13.8209 0 11.75V3.75C1.28853e-07 1.67893 1.67893 0 3.75 0H9V1.5ZM1.5293 10.5283L1.5 10.499V11.75C1.50016 12.9925 2.50746 14 3.75 14H10.9404L4.49902 7.55859L1.5293 10.5283Z"
        fill="white"
        transform="translate(2 5)"
      />
      <path d="M18.7451 5.24512H22V6.74512H18.7451V10H17.2451V6.74512H14V5.24512H17.2451V2H18.7451V5.24512Z" fill="white" />
    </svg>
  )
}

const CONTEXT_MENU_W = 208

function LayersIcon({ color = 'white' }: { color?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M9.97558 1.8545C11.2013 1.04899 12.7987 1.04899 14.0244 1.8545L21.9834 7.08497C23.0055 7.757 23.0055 9.24301 21.9834 9.91505L18.8105 12L21.9834 14.085C23.0055 14.757 23.0055 16.243 21.9834 16.915L14.0244 22.1455C12.7987 22.951 11.2013 22.951 9.97558 22.1455L2.0166 16.915C0.994468 16.243 0.994467 14.757 2.0166 14.085L5.18847 12L2.0166 9.91505C0.994468 9.24301 0.994468 7.757 2.0166 7.08497L9.97558 1.8545ZM14.0244 15.1455C12.7987 15.951 11.2013 15.951 9.97558 15.1455L6.55371 12.8975L2.84082 15.3379C2.71986 15.4174 2.71986 15.5826 2.84082 15.6621L10.7998 20.8926C11.5253 21.3693 12.4747 21.3693 13.2002 20.8926L21.1592 15.6621C21.2801 15.5826 21.2801 15.4174 21.1592 15.3379L17.4453 12.8975L14.0244 15.1455ZM13.2002 3.10743C12.4747 2.63073 11.5253 2.63073 10.7998 3.10743L2.84082 8.3379C2.71986 8.41739 2.71986 8.58263 2.84082 8.66212L10.7998 13.8926C11.5253 14.3693 12.4747 14.3693 13.2002 13.8926L21.1592 8.66212C21.2801 8.58263 21.2801 8.41739 21.1592 8.3379L13.2002 3.10743Z"
        fill={color}
      />
    </svg>
  )
}

function LayerContextMenu({
  x,
  y,
  isHidden,
  isDuplicate,
  isLocked,
  onClose,
  onDuplicateObject,
  onSplit,
  onToggleLock,
  onBringToFront,
  onSendToBack,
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
  isLocked: boolean
  onClose: () => void
  onDuplicateObject: () => void
  onSplit: () => void
  onToggleLock: () => void
  onBringToFront: () => void
  onSendToBack: () => void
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
        <MenuItem label="Show layer" icon={<EyeIcon />} onClick={act(onShowLayer)} />
      ) : (
        <>
          <MenuItem label="Copy layer" shortcut="⌘C" onClick={act()} />
          <MenuItem label="Duplicate layer" shortcut="⌘D" onClick={act(onDuplicateObject)} />
          <MenuItem label={isLocked ? 'Unlock layer' : 'Lock layer'} onClick={act(onToggleLock)} />
          <MenuDivider />
          {/* Only the pre-split original-image layer actually splits; on an already-split layer this just
              replays the loading animation on that one layer for a few seconds, as a stand-in for
              "split this piece further" (not implemented in this prototype). */}
          <MenuItem label="Split into layers" subtext="Takes a few minutes" icon={<LayersIcon />} onClick={act(onSplit)} />
          <MenuDivider />
          <MenuItem label="Bring to front" icon={<BringToFrontIcon />} onClick={act(onBringToFront)} />
          <MenuItem label="Send to back" icon={<SendToBackIcon />} onClick={act(onSendToBack)} />
          <MenuDivider />
          <MenuItem label="Flip horizontal" icon={<FlipHorizontalIcon />} onClick={act(onFlipHorizontal)} />
          <MenuItem label="Flip vertical" icon={<FlipVerticalIcon />} onClick={act(onFlipVertical)} />
          <MenuDivider />
          <MenuItem label="Add to product asset" icon={<AddToProductAssetIcon />} onClick={act()} />
          <MenuDivider />
          <MenuItem label="Insert new image" icon={<InsertNewImageIcon />} onClick={act()} />
          <MenuDivider />
          {isDuplicate ? (
            <MenuItem label="Delete layer" icon={<TrashIcon />} onClick={act(onDeleteObject)} />
          ) : (
            <MenuItem label="Hide layer" icon={<EyeOffIcon />} onClick={act(onDeleteLayer)} />
          )}
        </>
      )}
    </div>,
    document.body
  )
}

// A single scene layer, extracted from the layers.map() below for readability.
function SceneLayer({
  layer,
  isSelected,
  isFrozen,
  isLoadingLayer,
  justSplit,
  onLayerDown,
  openContextMenu,
}: {
  layer: Layer
  isSelected: boolean
  isFrozen: boolean
  isLoadingLayer: boolean
  justSplit: boolean
  onLayerDown: (layerId: string, e: React.PointerEvent) => void
  openContextMenu: (layerId: string, e: React.MouseEvent) => void
}) {
  const glimmerStyle = { animationDuration: '2.2s' }

  return (
    <div
      style={{
        position: 'absolute',
        left: layer.cx - layer.w / 2,
        top: layer.cy - layer.h / 2,
        width: layer.w,
        height: layer.h,
        transform: `rotate(${layer.rot}deg)`,
        transformOrigin: 'center',
        cursor: isFrozen || layer.locked ? 'default' : 'grab',
        touchAction: 'none',
        userSelect: 'none',
        overflow: 'hidden',
      }}
      onPointerDown={(e) => !isFrozen && !layer.locked && onLayerDown(layer.id, e)}
      onContextMenu={(e) => {
        if (isFrozen) { e.preventDefault(); return }
        openContextMenu(layer.id, e)
      }}
    >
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
      {/* Glimmer sweep — only while this layer is actively splitting. Masked to the layer's own
          alpha shape (when it has real transparency) so a cutout's transparent margin doesn't
          fill in with white; the sweep itself lives inside the mask so only IT moves, not the mask. */}
      {isLoadingLayer && (
        OPAQUE_LAYER_IDS.has(layer.originalId) ? (
          <div className="layer-glimmer-sweep" style={glimmerStyle} />
        ) : (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              overflow: 'hidden',
              WebkitMaskImage: `url(${layer.src})`,
              maskImage: `url(${layer.src})`,
              WebkitMaskSize: 'contain',
              maskSize: 'contain',
              WebkitMaskPosition: 'center',
              maskPosition: 'center',
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
              transform: `scale(${layer.flipX ? -1 : 1}, ${layer.flipY ? -1 : 1})`,
            } as React.CSSProperties}
          >
            <div className="layer-glimmer-sweep" style={glimmerStyle} />
          </div>
        )
      )}
      {/* Border — every layer flashes "selected" right after the split finishes, until the
          user actually selects one; after that only the truly selected layer shows an outline. */}
      {justSplit && !isSelected && (
        <div style={{
          position: 'absolute',
          inset: 0,
          boxShadow: `inset 0 0 0 1px ${UNIFORM_LAYER_COLOR}`,
          pointerEvents: 'none',
        }} />
      )}
    </div>
  )
}

function InteractiveScene({
  sceneStage,
  justSplit,
  splittingLayerIds,
  selectedId,
  setSelectedId,
  layers,
  setLayers,
  openContextMenu,
  closeContextMenu,
}: {
  sceneStage: 'original' | 'loading' | 'result'
  justSplit: boolean
  splittingLayerIds: Set<string>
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
    if (sceneStage === 'loading' || splittingLayerIds.has(layerId)) return // frozen while (fake-)splitting
    e.preventDefault()
    e.stopPropagation()
    closeContextMenu()
    const layer = layers.find((l) => l.id === layerId)!
    setSelectedId(layerId)
    if (layer.deleted || layer.locked) return // hidden/locked layers can't be moved, resized, or rotated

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
  }, [sceneStage, splittingLayerIds, layers, getSceneOffset, closeContextMenu, setSelectedId])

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
      if (sceneStage === 'loading' || splittingLayerIds.has(selectedId)) return // frozen while (fake-)splitting
      if (layers.find((l) => l.id === selectedId)?.locked) return
      const delta = ARROW_DELTAS[e.key]
      if (!delta) return
      e.preventDefault()
      const step = e.shiftKey ? 10 : 1
      const [dx, dy] = delta
      setLayers((prev) => prev.map((l) => (l.id === selectedId ? { ...l, cx: l.cx + dx * step, cy: l.cy + dy * step } : l)))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedId, closeContextMenu, sceneStage, splittingLayerIds, layers])

  const selectedLayer = layers.find((l) => l.id === selectedId)

  return (
    <div
      ref={sceneRef}
      style={{ width: SCENE_W, height: SCENE_H, position: 'relative', cursor: dragRef.current ? CURSOR_MAP[dragRef.current.handle] : 'default' }}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerDown={() => closeContextMenu()}
      onClick={(e) => { if (e.target === sceneRef.current) setSelectedId(null) }}
    >
      {/* Crop mask — clips the imagery to the 750×600 frame. Bounding-box handles live outside this
          wrapper (below) so they stay reachable even when a layer extends past the frame's edge. */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        {/* Interactive layers — everything in the scene, from the original photo pre-split to
            every piece (including the background) once it's been split, is a movable/resizable layer */}
        {layers.map((layer) => {
          if (layer.deleted) return null // hidden layers are gone from the canvas entirely
          const isFrozen = sceneStage === 'loading' || splittingLayerIds.has(layer.id)
          const isLoadingLayer = (sceneStage === 'loading' && layer.id === 'original-image') || splittingLayerIds.has(layer.id)
          return (
            <SceneLayer
              key={layer.id}
              layer={layer}
              isSelected={layer.id === selectedId}
              isFrozen={isFrozen}
              isLoadingLayer={isLoadingLayer}
              justSplit={justSplit}
              onLayerDown={onLayerDown}
              openContextMenu={openContextMenu}
            />
          )
        })}
      </div>

      {/* Bounding box SVG overlay for selected layer — hidden/locked layers can't be moved/resized/rotated,
          so no handles. None while splitting, either: the layer is frozen until the split finishes.
          Rendered outside the crop mask above so its handles stay clickable even past the frame's edge. */}
      {selectedLayer && !selectedLayer.deleted && !selectedLayer.locked && sceneStage !== 'loading' && !splittingLayerIds.has(selectedLayer.id) && (
        <BoundingBoxOverlay
          layer={selectedLayer}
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

// Every layer's display name, keyed by originalId so duplicates share their source's label
const LAYER_LABELS: Record<string, string> = {
  'original-image': 'Original image',
  background: 'Background',
  box: 'Box',
  lipstick: 'Lipstick',
  cream: 'Foundation',
  cap: 'Cap',
}

function LeftSidebar({
  selectedId,
  onSelectLayer,
  layers,
  setLayers,
  openContextMenu,
}: {
  selectedId: string | null
  onSelectLayer: (id: string) => void
  layers: Layer[]
  setLayers: React.Dispatch<React.SetStateAction<Layer[]>>
  openContextMenu: (layerId: string, e: React.MouseEvent) => void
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
            {/* Layer items — every layer in the scene, front-most first, matching canvas stacking */}
            <div style={{ paddingLeft: 44, marginTop: 8, display: 'flex', flexDirection: 'column', gap: 4 }}>
              {[...layers].reverse().map((layer) => {
                const isSelected = layer.id === selectedId
                const isDeleted = layer.deleted
                const label = LAYER_LABELS[layer.originalId] ?? layer.originalId
                return (
                  <div
                    key={layer.id}
                    onClick={() => onSelectLayer(layer.id)}
                    onContextMenu={(e) => openContextMenu(layer.id, e)}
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
                      <img src={layer.src} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </div>
                    <span style={{ flex: 1, fontSize: 12, color: isDeleted ? 'rgba(255,255,255,0.3)' : isSelected ? 'white' : 'rgba(255,255,255,0.45)', fontFamily: 'Saans, sans-serif' }}>{label}</span>
                    {isDeleted && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          setLayers((prev) => prev.map((l) => (l.id === layer.id ? { ...l, deleted: false } : l)))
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
        {TASKS.map(({ label, iconPath, w, h, vb }) => (
          <button
            key={label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 12px',
              borderRadius: 8,
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              width: '100%',
              textAlign: 'left',
            }}
          >
            <div style={{ width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <svg width={w} height={h} viewBox={vb} fill="none">
                <path d={iconPath} fill="white" />
              </svg>
            </div>
            <span style={{ flex: 1, fontSize: 14, color: 'white', fontFamily: 'Saans, sans-serif', letterSpacing: '-0.14px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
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
          one object before generating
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
        <span style={{ fontSize: 14, color: 'white', fontFamily: 'Saans, sans-serif', letterSpacing: '-0.14px' }}>Generation settings</span>
        <button style={{ width: 24, height: 24, borderRadius: 8, border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d={svgPaths.p342b780} fill="white" transform="rotate(-45 5 5)" />
          </svg>
        </button>
      </div>
      {/* Content */}
      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 24 }}>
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
              <span style={{ color: 'white', fontFamily: 'Saans, sans-serif', fontSize: 16, fontWeight: 600, letterSpacing: '-0.16px' }}>Generate</span>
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

// ─── Main canvas ──────────────────────────────────────────────────────────────

function MainCanvas({
  selectedId,
  setSelectedId,
  selectLayer,
  justSplit,
  setJustSplit,
  splittingLayerIds,
  layers,
  setLayers,
  openContextMenu,
  closeContextMenu,
  sceneStage,
  setSceneStage,
}: {
  selectedId: string | null
  setSelectedId: (id: string | null) => void
  selectLayer: (id: string | null) => void
  justSplit: boolean
  setJustSplit: (value: boolean) => void
  splittingLayerIds: Set<string>
  layers: Layer[]
  setLayers: React.Dispatch<React.SetStateAction<Layer[]>>
  openContextMenu: (layerId: string, e: React.MouseEvent) => void
  closeContextMenu: () => void
  sceneStage: 'original' | 'loading' | 'result'
  setSceneStage: (stage: 'original' | 'loading' | 'result') => void
}) {
  // Fake decomposition delay — auto-advance from the loading state to the result after 15s,
  // swapping the single original-image layer out for the fully split set. If that original
  // layer was moved or resized before the split, carry the same transform onto every split layer.
  useEffect(() => {
    if (sceneStage !== 'loading') return
    const timer = setTimeout(() => {
      setLayers((prev) => {
        const currentOriginal = prev.find((l) => l.id === 'original-image')
        if (!currentOriginal) return RESULT_STAGE_LAYERS
        const pristineOriginal = ORIGINAL_LAYERS_BY_ID['original-image']
        return transformLayersToMatch(pristineOriginal, currentOriginal, RESULT_STAGE_LAYERS)
      })
      setSelectedId(null)
      setJustSplit(true) // every layer flashes "selected" until the user picks one
      setSceneStage('result')
    }, 15000)
    return () => clearTimeout(timer)
  }, [sceneStage, setSceneStage, setLayers, setSelectedId, setJustSplit])

  return (
    <div style={{ flex: 1, position: 'relative', background: '#131316', overflow: 'hidden' }}>
      {/* Background dots feel */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.14) 1px, transparent 1px)', backgroundSize: '24px 24px', pointerEvents: 'none' }} />

      {/* Scene card + settings panel, centered together */}
      <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', display: 'flex', alignItems: 'flex-start', gap: 16 }}>
        {/* Scene card — no overflow clip, so bounding-box handles stay reachable past the scene's edge */}
        <div style={{ background: '#131316', borderRadius: 16, border: '0.5px solid rgba(255,255,255,0.1)' }}>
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

            {/* Scene content — everything is a movable/resizable layer, from the original photo pre-split
                through every split-out piece (including the background) post-split */}
            <InteractiveScene
              sceneStage={sceneStage}
              justSplit={justSplit}
              splittingLayerIds={splittingLayerIds}
              selectedId={selectedId}
              setSelectedId={selectLayer}
              layers={layers}
              setLayers={setLayers}
              openContextMenu={openContextMenu}
              closeContextMenu={closeContextMenu}
            />

            {/* Bottom row */}
            <div className="flex items-center justify-end">
              <button style={{ width: 32, height: 32, borderRadius: 8, background: '#26262c', border: '1px solid #40404a', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="2" height="10" viewBox="0 0 2 10" fill="none">
                  <path d={svgPaths.p1a158f00} fill="white" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Settings panel — inline, top-aligned; shown from the start, before and after the split */}
        <GenerationSettingsPanel layers={layers} />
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
    </div>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [layers, setLayers] = useState<Layer[]>(ORIGINAL_STAGE_LAYERS)
  const [contextMenu, setContextMenu] = useState<{ layerId: string; x: number; y: number } | null>(null)
  const [sceneStage, setSceneStage] = useState<'original' | 'loading' | 'result'>('original')
  // Right after the split finishes, every layer flashes "selected" until the user actually picks one.
  const [justSplit, setJustSplit] = useState(false)
  // Already-split layers the user re-triggered "Split into layers" on — each replays the loading
  // animation on just that one layer for 5s without actually re-splitting anything. Multiple layers
  // can be mid-animation at once, each tracked independently, so splitting one never interrupts another.
  const [splittingLayerIds, setSplittingLayerIds] = useState<Set<string>>(new Set())
  const duplicateCounterRef = useRef(0)

  // Any deliberate selection (click, right-click, duplicate, ...) ends the post-split "all selected" flash.
  const selectLayer = useCallback((id: string | null) => {
    setJustSplit(false)
    setSelectedId(id)
  }, [])

  const openContextMenu = useCallback((layerId: string, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    selectLayer(layerId)
    setContextMenu({ layerId, x: e.clientX, y: e.clientY })
  }, [selectLayer])

  const closeContextMenu = useCallback(() => setContextMenu(null), [])

  const onSplitLayer = useCallback((layerId: string) => {
    if (layerId === 'original-image') {
      setSceneStage('loading')
      return
    }
    setSplittingLayerIds((prev) => new Set(prev).add(layerId))
    setTimeout(() => {
      setSplittingLayerIds((prev) => {
        const next = new Set(prev)
        next.delete(layerId)
        return next
      })
    }, 5000)
  }, [])

  const resetLayerFields = useCallback((layerId: string, fields: Partial<Layer>) => {
    setLayers((prev) => prev.map((l) => (l.id === layerId ? { ...l, ...fields } : l)))
  }, [])

  const onBringToFront = useCallback((layerId: string) => {
    setLayers((prev) => {
      const layer = prev.find((l) => l.id === layerId)
      if (!layer) return prev
      return [...prev.filter((l) => l.id !== layerId), layer]
    })
  }, [])

  const onSendToBack = useCallback((layerId: string) => {
    setLayers((prev) => {
      const layer = prev.find((l) => l.id === layerId)
      if (!layer) return prev
      return [layer, ...prev.filter((l) => l.id !== layerId)]
    })
  }, [])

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

  const onToggleLock = useCallback((layerId: string) => {
    setLayers((prev) => prev.map((l) => (l.id === layerId ? { ...l, locked: !l.locked } : l)))
  }, [])

  const onDuplicateObject = useCallback((layerId: string) => {
    const source = layers.find((l) => l.id === layerId)
    if (!source) return
    duplicateCounterRef.current += 1
    // originalId carries over unchanged, so the duplicate shares the same fixed reference box as its source
    const duplicate: Layer = { ...source, id: `${source.id}-copy-${duplicateCounterRef.current}` }
    setLayers((prev) => [...prev, duplicate])
    selectLayer(duplicate.id)
  }, [layers, selectLayer])

  const onDeleteObject = useCallback((layerId: string) => {
    setJustSplit(false)
    setLayers((prev) => prev.filter((l) => l.id !== layerId))
    setSelectedId((prev) => (prev === layerId ? null : prev))
  }, [])

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: '#131316' }}>
      <AppHeader />
      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        <LeftSidebar
          selectedId={selectedId}
          onSelectLayer={selectLayer}
          layers={layers}
          setLayers={setLayers}
          openContextMenu={openContextMenu}
        />
        <MainCanvas
          selectedId={selectedId}
          setSelectedId={setSelectedId}
          selectLayer={selectLayer}
          justSplit={justSplit}
          setJustSplit={setJustSplit}
          splittingLayerIds={splittingLayerIds}
          layers={layers}
          setLayers={setLayers}
          openContextMenu={openContextMenu}
          closeContextMenu={closeContextMenu}
          sceneStage={sceneStage}
          setSceneStage={setSceneStage}
        />
        <RightSidebar />
      </div>

      {/* Layer right-click context menu — shared by the canvas and the left sidebar, portaled to <body>
          so it floats free of any transformed ancestor. Identical for every layer; "Split into layers"
          only actually does anything on the pre-split original-image layer. */}
      {contextMenu && (
        <LayerContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          isHidden={layers.find((l) => l.id === contextMenu.layerId)?.deleted ?? false}
          isLocked={layers.find((l) => l.id === contextMenu.layerId)?.locked ?? false}
          isDuplicate={(() => {
            const layer = layers.find((l) => l.id === contextMenu.layerId)
            return layer ? layer.id !== layer.originalId : false
          })()}
          onClose={closeContextMenu}
          onDuplicateObject={() => onDuplicateObject(contextMenu.layerId)}
          onSplit={() => onSplitLayer(contextMenu.layerId)}
          onToggleLock={() => onToggleLock(contextMenu.layerId)}
          onBringToFront={() => onBringToFront(contextMenu.layerId)}
          onSendToBack={() => onSendToBack(contextMenu.layerId)}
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
