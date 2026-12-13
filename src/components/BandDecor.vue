<script setup>
defineProps({
  kind: {
    type: String,
    default: 'bass',
    validator: (v) => ['bass', 'pick', 'sparkle', 'drum', 'keys'].includes(v)
  }
})
</script>

<template>
  <!-- 4-string electric bass guitar silhouette (BanG Dream! style) -->
  <svg
    v-if="kind === 'bass'"
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <g transform="rotate(-38 60 60)">
      <!-- Headstock + 4 tuning pegs -->
      <path
        d="M54 8h10c3.5 0 6 2.6 5.4 6l-1.5 9.5H54.5L54 8Z"
        fill="currentColor"
        fill-opacity="0.22"
        stroke="currentColor"
        stroke-width="2.4"
        stroke-linejoin="round"
      />
      <circle cx="50" cy="11.5" r="2" fill="currentColor" />
      <circle cx="50" cy="15.5" r="2" fill="currentColor" />
      <circle cx="50" cy="19.5" r="2" fill="currentColor" />
      <circle cx="50" cy="23.5" r="2" fill="currentColor" />
      <!-- Long bass neck + 4 strings -->
      <rect
        x="56"
        y="23"
        width="8"
        height="42"
        rx="2"
        fill="currentColor"
        fill-opacity="0.14"
        stroke="currentColor"
        stroke-width="2.2"
      />
      <path d="M56 31h8M56 39h8M56 47h8M56 55h8" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.5" />
      <!-- Offset Jazz/Precision-style bass body -->
      <path
        d="M54 63c-6-4-14-3-16 4-1.6 5.2 2.2 10.5 1.4 16.5-.9 6.6-7.8 11-5.8 19.2 2.2 9.2 12.6 13.3 25.4 13.3 13.8 0 24.4-5.4 25.8-15.6 1.1-8.2-5.4-13.2-6.2-19.5-.7-5.6 3.5-9.8 1.6-14.4-2.2-5.4-9.8-5.8-14.2-1.8l-1.8 2.3h-8.4l-1.8-4Z"
        fill="currentColor"
        fill-opacity="0.18"
        stroke="currentColor"
        stroke-width="2.6"
        stroke-linejoin="round"
      />
      <!-- Pickguard curve -->
      <path
        d="M47 72c-3.5 5-2 15 4 19 5.5 3.6 15.5 3.2 21.5-1"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-opacity="0.55"
      />
      <!-- Split & bridge pickups -->
      <rect x="51.5" y="76" width="17" height="4.8" rx="2.2" fill="currentColor" />
      <rect x="51.5" y="85" width="17" height="4.8" rx="2.2" fill="currentColor" fill-opacity="0.85" />
      <!-- Bridge -->
      <rect x="52" y="96" width="16" height="5.2" rx="1.8" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.3" />
      <!-- 4 bass strings running down to bridge -->
      <path d="M57.6 24v73M59.2 24v73M60.8 24v73M62.4 24v73" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.55" />
      <!-- Control knobs -->
      <circle cx="71.5" cy="95" r="2.1" fill="currentColor" />
      <circle cx="68" cy="101.5" r="2.1" fill="currentColor" />
    </g>
    <!-- BanG Dream! style 4-point & 5-point sparkle stars -->
    <path
      d="M96 20l2.2 5.4 5.4 2.2-5.4 2.2-2.2 5.4-2.2-5.4-5.4-2.2 5.4-2.2L96 20Z"
      fill="currentColor"
      fill-opacity="0.85"
    />
    <path
      d="M22 86l1.5 3.6 3.6 1.5-3.6 1.5-1.5 3.6-1.5-3.6-3.6-1.5 3.6-1.5L22 86Z"
      fill="currentColor"
      fill-opacity="0.65"
    />
    <circle cx="88" cy="42" r="2" fill="currentColor" fill-opacity="0.55" />
  </svg>

  <!-- Guitar/Bass pick with BanG Dream! star emblem -->
  <svg
    v-else-if="kind === 'pick'"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M16 3.5c6.5 0 11.2 3.1 11.2 8.8 0 6.8-6.4 14.3-10 16.4a2.4 2.4 0 0 1-2.4 0C11.2 26.6 4.8 19.1 4.8 12.3 4.8 6.6 9.5 3.5 16 3.5Z"
      fill="currentColor"
      fill-opacity="0.16"
      stroke="currentColor"
      stroke-width="1.9"
      stroke-linejoin="round"
    />
    <path
      d="M16 8.8l1.6 3.9 4.2.3-3.2 2.7 1 4.1-3.6-2.2-3.6 2.2 1-4.1-3.2-2.7 4.2-.3L16 8.8Z"
      fill="currentColor"
    />
  </svg>

  <svg v-else-if="kind === 'drum'" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">
    <path d="M4 14v10c0 6 24 6 24 0V14" fill="currentColor" fill-opacity=".14" />
    <ellipse cx="16" cy="14" rx="12" ry="4" />
    <path d="m5 18 5 8 6-8 6 8 5-8M6 3l8 10m11-10-6 11" />
  </svg>
  <svg v-else-if="kind === 'keys'" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <rect x="2" y="7" width="28" height="18" rx="3" />
    <path d="M9 7v18m7-18v18m7-18v18" />
    <path d="M9 7v10m7-10v10m7-10v10" stroke-width="4" />
  </svg>

  <!-- Sparkle star -->
  <svg
    v-else
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M12 2.2l2.3 6.2 6.2 2.3-6.2 2.3-2.3 6.2-2.3-6.2-6.2-2.3 6.2-2.3L12 2.2Z"
      fill="currentColor"
    />
  </svg>
</template>
