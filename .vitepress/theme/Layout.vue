<script setup lang="ts">
import { computed } from 'vue'
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import HomeArt from './components/HomeArt.vue'

const { frontmatter } = useData()
const isHome = computed(() => frontmatter.value.layout === 'home')
</script>

<template>
  <DefaultTheme.Layout>
    <template #home-hero-before>
      <HomeArt v-if="isHome" />
    </template>
  </DefaultTheme.Layout>
</template>
