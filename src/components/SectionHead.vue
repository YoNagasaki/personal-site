<script setup>
import TrackLabel from './TrackLabel.vue'

defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  desc: { type: String, default: '' }
})
</script>

<template>
  <div class="section-head">
    <div>
      <TrackLabel v-if="eyebrow" :label="eyebrow" />
      <h2>{{ title }}</h2>
      <p v-if="desc" class="desc">{{ desc }}</p>
    </div>
    <slot name="action" />
  </div>
</template>
