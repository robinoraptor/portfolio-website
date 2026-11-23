import { useEffect, useImperativeHandle, useLayoutEffect, useRef } from 'react'

// The motion of the project stack: a pile of cards of which one is in front. All the
// cards lie exactly on top of each other (only their tabs show along the top). Every
// card is a damped spring; sending the front card to the back (by clicking a tab, with
// the arrow keys, or by dragging or flinging it away) moves the others up one place. The
// cards sit a very little higher the further back they are, so that their tabs are easy
// to hit. All the cards are always there, but only the first few take part: the others
// wait, invisible, a little below, and are brought in and out one at a time with
// `setActive` (the button next to the heading). `setN` tells the hook how many cards the
// stack is made for right now (a number that may be in between, while ProjectStack animates
// it): the offset between cards depends on it. `setArrival` (0 to 1) moves a card in from
// below the screen, or back out.
//
// The hook only moves the cards (their `transform`, `z-index`, `opacity` and the
// `--dim` custom property, which the CSS uses to darken the cards at the back); what
// they look like is in ProjectStack.jsx and its CSS.

const TAU = Math.PI * 2
const STEP = 1 / 240
const AXES = ['x', 'y', 'r', 'p', 'o']
const DOWN = { x: 0, y: 1 }
// How far below its place a card that is not part of the stack waits.
const PARK = 70

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

// How much higher each card is than the one in front of it, for a stack of `n` cards:
// a few pixels, less the more cards there are, so that the stack stays about as high.
export const stepFor = (n) => clamp(36 / Math.max(n - 1, 1), 3, 7)

// How thick the tabs are, in px: their height with the tabs on top, their width with the
// tabs at the side (the CSS takes it from here).
export const TAB_H = 40
export const TAB_H_SIDE = 32

export function useCardStack({ rootRef, slotRefs, total, initialVisible, vertical, reducedMotion, onFront, onOpen, ref }) {
  const apiRef = useRef(null)
  const settingsRef = useRef(null)
  settingsRef.current = { total, initialVisible, vertical, reducedMotion, onFront, onOpen }

  useImperativeHandle(
    ref,
    () => ({
      next: () => apiRef.current?.next(),
      prev: () => apiRef.current?.prev(),
      goTo: (index) => apiRef.current?.goTo(index),
      setArrival: (index, value) => apiRef.current?.setArrival(index, value),
      setActive: (index, on) => apiRef.current?.setActive(index, on),
      setN: (n) => apiRef.current?.setN(n),
      activeSet: () => apiRef.current?.activeSet() ?? [],
    }),
    [],
  )

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    const deck = []
    const state = {
      order: [],
      raf: 0,
      last: 0,
      queue: [],
      layers: 0,
      drag: null,
      dragged: false,
      n: settingsRef.current.initialVisible.length,
    }

    const makeCard = (index) => ({
      el: slotRefs.current[index],
      index,
      active: true,
      // How far the card has come in from below the screen (0 = still below it, 1 = in
      // place): all cards start below the screen; `setArrival` brings them in and out (the
      // entrance when the section scrolls into view, and back out when it scrolls away).
      arrival: 0,
      pos: index,
      from: index,
      hold: 0,
      nudge: 0,
      phase: 'rest', // rest | exit | enter | drag
      dir: DOWN,
      tilt: 0,
      top: 0,
      under: false,
      x: 0,
      y: 0,
      r: 0,
      p: 0,
      o: 1,
      v: { x: 0, y: 0, r: 0, p: 0, o: 0 },
    })

    // How far a card is from the front one, counted in tabs along the row(s): the front card
    // is 0, its neighbours 1, and so on. This, not the card's place in the pile, decides how
    // high it sits and how dark it is, so the tabs always form an orderly staircase or V
    // around the front tab, however you jump around.
    // (Counted among the cards that are in the stack: with a filter they are not all there.)
    const rankOf = (index) => {
      let rank = 0
      for (const other of state.order) if (other < index) rank++
      return rank
    }
    const depthOf = (card) => {
      const front = state.order[0]
      return front === undefined ? 0 : Math.abs(rankOf(card.index) - rankOf(front))
    }

    // Where a card sits at a given depth (0 = front). With the tabs on top the front card is
    // the lowest and each step further away is a little higher (the stack keeps that room
    // free above the front card, see --reserve). With the tabs at the right side (`vertical`,
    // on phones) the front card is the left-most and each step further away is a little
    // further to the right. `p`, the depth itself, is what darkens the cards.
    const slot = (depth) => {
      const q = Math.max(0, depth)
      const step = stepFor(state.n)
      if (settingsRef.current.vertical) return { x: q * step, y: 0, r: 0, p: q, o: 1 }
      return { x: 0, y: (state.n - 1) * step - q * step, r: 0, p: q, o: 1 }
    }

    const clearance = (dir) => Math.abs(dir.x) * root.clientWidth + Math.abs(dir.y) * root.clientHeight + 12

    const targetOf = (card) => {
      if (!card.active) return { x: 0, y: PARK, r: 0, p: card.p, o: 0 }
      if (card.phase === 'exit') {
        const base = slot(0)
        const reach = clearance(card.dir) * 1.3
        return { x: base.x + card.dir.x * reach, y: base.y + card.dir.y * reach, r: card.tilt, p: 0, o: 1 }
      }
      if (card.phase === 'enter') {
        const base = slot(0)
        return { x: base.x, y: base.y + clearance(DOWN) * 1.3, r: 0, p: card.p, o: 1 }
      }
      return slot(depthOf(card) + card.nudge)
    }

    const layerOf = (card) => {
      if (!card.active) return 0
      if (card.top) return 1000 + card.top
      if (card.under) return 1
      // The nearer to the front tab, the further in front.
      const after = card.index > (state.order[0] ?? 0) ? 1 : 0
      return 10 + (state.order.length - depthOf(card)) * 2 + after
    }

    const write = (card) => {
      const el = card.el
      if (!el) return
      const lift = (1 - card.arrival) * window.innerHeight
      el.style.transform = `translate3d(${card.x.toFixed(2)}px, ${(card.y + lift).toFixed(2)}px, 0) rotate(${card.r.toFixed(3)}deg)`
      el.style.zIndex = String(layerOf(card))
      el.style.opacity = card.o < 0.999 ? clamp(card.o, 0, 1).toFixed(3) : ''
      // Cards that are not in the stack can neither be seen nor clicked.
      el.style.visibility = !card.active && card.o < 0.01 ? 'hidden' : ''
      el.style.pointerEvents = card.active ? '' : 'none'
      // How much darker a card at the back is: a little more for each place.
      el.style.setProperty('--dim', clamp(card.p * 0.035, 0, 0.3).toFixed(3))

      if (card.active && card.pos === 0) el.setAttribute('data-front', '')
      else el.removeAttribute('data-front')
      el.toggleAttribute('data-dragging', card.phase === 'drag')
    }

    const integrate = (card, target, omega, zeta, dt) => {
      const k = omega * omega
      const d = 2 * zeta * omega
      const steps = Math.max(1, Math.ceil(dt / STEP))
      const h = dt / steps
      for (let i = 0; i < steps; i++) {
        for (const axis of AXES) {
          const velocity = card.v[axis] + (k * (target[axis] - card[axis]) - d * card.v[axis]) * h
          card.v[axis] = velocity
          card[axis] += velocity * h
        }
      }
    }

    const frame = (time) => {
      state.raf = 0
      const s = settingsRef.current
      const dt = state.last ? Math.min(0.05, (time - state.last) / 1000) : 1 / 60
      state.last = time
      const restOmega = TAU * 1.7
      const restZeta = s.reducedMotion ? 1 : 0.8
      const moveOmega = TAU * 1.9
      let busy = false

      for (const card of deck) {
        if (card.phase === 'drag') {
          busy = true
          write(card)
          continue
        }
        const target = targetOf(card)
        if (s.reducedMotion) {
          // No motion: cards simply take their place.
          for (const axis of AXES) {
            card[axis] = target[axis]
            card.v[axis] = 0
          }
          if (card.phase !== 'rest') {
            card.phase = 'rest'
            card.top = 0
            card.under = false
          }
          write(card)
          continue
        }
        const moving = card.phase === 'exit' || card.phase === 'enter'
        integrate(card, target, moving ? moveOmega : restOmega, moving ? 1 : restZeta, dt)
        if (card.phase === 'exit') {
          const base = slot(0)
          const travelled = (card.x - base.x) * card.dir.x + (card.y - base.y) * card.dir.y
          if (travelled >= clearance(card.dir)) {
            card.phase = 'rest'
            card.top = 0
            card.hold = 0
          }
        } else if (card.phase === 'enter') {
          const base = slot(0)
          if (card.y - base.y >= clearance(DOWN)) {
            card.phase = 'rest'
            card.under = false
            card.hold = 0
          }
        }
        if (card.hold > time || card.phase !== 'rest') busy = true
        for (const axis of AXES) {
          const limit = axis === 'p' || axis === 'o' ? 0.001 : 0.02
          if (Math.abs(target[axis] - card[axis]) > limit || Math.abs(card.v[axis]) > limit) busy = true
        }
        write(card)
      }

      if (busy) {
        state.raf = requestAnimationFrame(frame)
      } else {
        state.last = 0
        for (const card of deck) if (card.top && card.phase === 'rest') card.top = 0
      }
    }

    const wake = () => {
      if (!state.raf) state.raf = requestAnimationFrame(frame)
    }

    const settleOrder = (time, stagger) => {
      state.order.forEach((index, position) => {
        const card = deck[index]
        if (card.pos === position) return
        card.from = card.pos
        card.pos = position
        card.hold = time + Math.max(0, position) * stagger
      })
    }

    // Sends the front card away (in `options.dir`) and to the back (direction 1), or
    // brings the back card to the front from below (direction -1).
    const shift = (direction, options = {}) => {
      const s = settingsRef.current
      if (state.order.length < 2) return
      const time = performance.now()
      const stagger = 50
      if (direction > 0) {
        const front = deck[state.order[0]]
        state.order = [...state.order.slice(1), front.index]
        settleOrder(time, stagger)
        front.phase = 'exit'
        front.dir = options.dir ?? DOWN
        front.tilt = options.tilt ?? 0
        front.top = ++state.layers
        front.under = false
        front.nudge = 0
        front.hold = 0
        if (options.velocity) {
          front.v.x = options.velocity.x
          front.v.y = options.velocity.y
        }
      } else {
        const back = deck[state.order[state.order.length - 1]]
        state.order = [back.index, ...state.order.slice(0, state.order.length - 1)]
        settleOrder(time, stagger)
        back.phase = 'enter'
        back.top = 0
        back.under = true
        back.nudge = 0
        back.hold = 0
      }
      deck.forEach((card) => {
        if (card.phase === 'rest') card.nudge = 0
      })
      s.onFront?.(state.order[0])
      wake()
    }

    // Brings a card to the front in one move: the card that was in front flies away down
    // and settles behind, the others only change their height a little. (Not one card after
    // the other, which would send the whole stack round for a jump of a single tab.)
    const goTo = (index) => {
      const position = state.order.indexOf(index)
      if (position < 1) return
      state.queue.forEach(clearTimeout)
      state.queue = []
      const time = performance.now()
      const front = deck[state.order[0]]
      state.order = [...state.order.slice(position), ...state.order.slice(0, position)]
      settleOrder(time, 0)
      front.phase = 'exit'
      front.dir = DOWN
      front.tilt = 0
      front.top = ++state.layers
      front.under = false
      front.nudge = 0
      front.hold = 0
      deck.forEach((card) => {
        if (card.phase === 'rest') card.nudge = 0
      })
      settingsRef.current.onFront?.(state.order[0])
      wake()
    }

    // Creates the cards on the first call; later calls only write them again.
    const sync = () => {
      const s = settingsRef.current
      while (deck.length < s.total) {
        const index = deck.length
        const card = makeCard(index)
        deck.push(card)
        card.p = index
        if (s.initialVisible.includes(index)) {
          card.pos = card.from = state.order.length
          state.order.push(index)
          card.y = slot(index).y
        } else {
          // Waiting below, invisible.
          card.active = false
          card.y = PARK
          card.o = 0
        }
      }
      deck.forEach((card) => {
        card.el = slotRefs.current[card.index]
      })
      deck.forEach((card) => write(card))
      wake()
    }

    // Brings a card into the stack (it slides up into the back of it) or takes it out
    // (it sinks and fades); the others close up.
    const setActive = (index, on) => {
      const card = deck[index]
      if (!card || card.active === on) return
      state.queue.forEach(clearTimeout)
      state.queue = []
      card.phase = 'rest'
      card.top = 0
      card.under = false
      card.nudge = 0
      card.hold = 0
      card.active = on
      if (on) {
        card.pos = card.from = state.order.length
        state.order.push(index)
      } else {
        state.order = state.order.filter((other) => other !== index)
      }
      settleOrder(performance.now(), 0)
      settingsRef.current.onFront?.(state.order[0])
      wake()
    }

    const onMove = (event) => {
      const drag = state.drag
      if (!drag || drag.id !== event.pointerId) return
      const dx = event.clientX - drag.startX
      const dy = event.clientY - drag.startY
      if (!drag.active) {
        if (Math.hypot(dx, dy) < 5) return
        drag.active = true
        state.dragged = true
        const card = deck[drag.index]
        card.phase = 'drag'
        card.v = { x: 0, y: 0, r: 0, p: 0, o: 0 }
        root.setPointerCapture?.(event.pointerId)
        root.style.cursor = 'grabbing'
      }
      const card = deck[drag.index]
      const base = slot(0)
      card.x = base.x + dx
      card.y = base.y + dy
      card.r = clamp(dx * 0.035, -9, 9)
      card.p = 0
      const time = performance.now()
      drag.samples.push({ x: card.x, y: card.y, t: time })
      while (drag.samples.length > 2 && time - drag.samples[0].t > 90) drag.samples.shift()
      // The card behind comes forward a little (a little lighter) as the front one is pulled away.
      const progress = clamp(Math.hypot(dx, dy) / (Math.min(root.clientWidth, root.clientHeight) * 0.3), 0, 1)
      const next = deck[state.order[1]]
      if (next && next.phase === 'rest') next.nudge = -0.22 * progress
      wake()
    }

    const onDown = (event) => {
      state.dragged = false
      if (event.button > 0 || state.order.length < 2) return
      const target = event.target.closest?.('[data-stack-index]')
      if (!target || !root.contains(target)) return
      const index = Number(target.getAttribute('data-stack-index'))
      if (index !== state.order[0] || deck[index].phase !== 'rest') return
      state.drag = { id: event.pointerId, index, startX: event.clientX, startY: event.clientY, active: false, samples: [] }
    }

    const onUp = (event) => {
      const drag = state.drag
      if (!drag || drag.id !== event.pointerId) return
      state.drag = null
      root.style.cursor = ''
      if (!drag.active) return
      root.releasePointerCapture?.(event.pointerId)
      const card = deck[drag.index]
      const base = slot(0)
      const first = drag.samples[0]
      const lastSample = drag.samples[drag.samples.length - 1]
      const span = first && lastSample ? Math.max(0.016, (lastSample.t - first.t) / 1000) : 1
      const velocity =
        first && lastSample && lastSample !== first
          ? { x: (lastSample.x - first.x) / span, y: (lastSample.y - first.y) / span }
          : { x: 0, y: 0 }
      const offset = { x: card.x - base.x, y: card.y - base.y }
      const distance = Math.hypot(offset.x, offset.y)
      const fling = Math.hypot(velocity.x, velocity.y)
      const next = deck[state.order[1]]
      if (next) next.nudge = 0
      const reach = Math.min(root.clientWidth, root.clientHeight) * 0.3
      if (event.type !== 'pointercancel' && (distance > reach || fling > 700)) {
        const aim = { x: offset.x + velocity.x * 0.12, y: offset.y + velocity.y * 0.12 }
        const length = Math.hypot(aim.x, aim.y) || 1
        card.phase = 'rest'
        shift(1, { dir: { x: aim.x / length, y: aim.y / length }, tilt: card.r, velocity })
      } else {
        card.phase = 'rest'
        card.v.x = velocity.x
        card.v.y = velocity.y
        wake()
      }
    }

    // A click on a tab of a card behind brings it to the front; a click on the front card's
    // rectangle opens the project (with a flag for whether it came from the keyboard).
    const onClick = (event) => {
      if (state.dragged) {
        state.dragged = false
        return
      }
      const target = event.target.closest?.('[data-stack-index]')
      if (!target || !root.contains(target)) return
      const index = Number(target.getAttribute('data-stack-index'))
      const position = state.order.indexOf(index)
      if (position > 0) goTo(index)
      else if (event.target.closest('[data-part="body"]')) settingsRef.current.onOpen?.(index, event.detail === 0)
    }

    apiRef.current = {
      next: () => shift(1),
      prev: () => shift(-1),
      goTo,
      setArrival: (index, value) => {
        const card = deck[index]
        if (!card) return
        card.arrival = value
        write(card)
      },
      setActive,
      refresh: () => sync(),
      setN: (n) => {
        state.n = n
        wake()
      },
      activeSet: () => [...state.order].sort((a, b) => a - b),
    }

    sync()
    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerdown', onDown)
    root.addEventListener('pointerup', onUp)
    root.addEventListener('pointercancel', onUp)
    root.addEventListener('click', onClick)

    return () => {
      cancelAnimationFrame(state.raf)
      state.queue.forEach(clearTimeout)
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerdown', onDown)
      root.removeEventListener('pointerup', onUp)
      root.removeEventListener('pointercancel', onUp)
      root.removeEventListener('click', onClick)
      apiRef.current = null
    }
  }, [rootRef, slotRefs])

  // Writes the cards again when the window is resized (the reveal depends on its height).
  useEffect(() => {
    const onResize = () => apiRef.current?.refresh()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
}
