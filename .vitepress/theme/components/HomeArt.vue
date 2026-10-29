<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const scenes = [
  '/bg/artwork_1.gif',
  '/bg/sanctuary_in_the_grove.gif',
  '/bg/coffeeshop.webp',
]

const artEl = ref<HTMLElement | null>(null)
const active = ref(0)
const previous = ref(-1)

const FADE_MS = 1600
const HOLD_MS = 10000

let rotateTimer: ReturnType<typeof setInterval> | undefined
let fadeTimer: ReturnType<typeof setTimeout> | undefined
let observer: ResizeObserver | undefined

function advance() {
  previous.value = active.value
  active.value = (active.value + 1) % scenes.length
  clearTimeout(fadeTimer)
  fadeTimer = setTimeout(() => {
    previous.value = -1
  }, FADE_MS)
}

// hero 在桌面端已让出固定导航栏高度，移动端没有，需要手动让出
function layout() {
  const hero = document.querySelector<HTMLElement>('.VPHomeHero')
  const home = hero?.parentElement
  if (!hero || !home || !artEl.value) return
  const navHeight =
    parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--vp-nav-height')) || 64
  const heroTop = hero.getBoundingClientRect().top - home.getBoundingClientRect().top
  const top = Math.max(0, navHeight - heroTop)
  artEl.value.style.setProperty('--home-art-top', `${top}px`)
  artEl.value.style.setProperty('--home-art-height', `${hero.offsetHeight - top}px`)
}

onMounted(() => {
  layout()
  artEl.value?.classList.add('is-ready')
  scenes.slice(1).forEach((src) => {
    const img = new Image()
    img.src = src
  })
  const hero = document.querySelector('.VPHomeHero')
  if (hero) {
    observer = new ResizeObserver(layout)
    observer.observe(hero)
  }
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    rotateTimer = setInterval(advance, HOLD_MS)
  }
})

onBeforeUnmount(() => {
  clearInterval(rotateTimer)
  clearTimeout(fadeTimer)
  observer?.disconnect()
})
</script>

<template>
  <div ref="artEl" class="home-art" aria-hidden="true">
    <div
      v-for="(scene, i) in scenes"
      :key="scene"
      class="home-art__scene"
      :class="{ 'is-active': i === active }"
      :style="{
        backgroundImage: i === active || i === previous ? `url(${scene})` : 'none',
      }"
    />
  </div>
</template>
