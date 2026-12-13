<script setup>
defineProps({ id: String })
</script>
<template>
  <svg viewBox="0 0 100 100" fill="none" stroke="#28244d" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
    <g v-if="id==='planet'" transform="rotate(-24 50 50)">
      <circle cx="50" cy="50" r="31" fill="#89e5ff"/>
      <path d="M23 64Q60 79 78 36A31 31 0 0 1 23 64" fill="#6299eb" stroke="none"/>
      <path d="M21 39C-21 46 11 68 50 68S121 46 79 39L81 46Q92 56 50 56T19 46Z" fill="#ffcb68"/>
      <path d="M34 36q5-8 15-9" stroke="white" stroke-width="5"/>
    </g>
    <g v-if="id==='mine'">
      <path d="M63 32Q61 14 78 21M78 9v5m12 4-6 3m2 10-5-4"/>
      <path d="M46 33l7-12 18 10-7 14" fill="#ffbc68"/>
      <circle cx="43" cy="59" r="29" fill="#4c487b"/><path d="M24 54q3-11 13-13" stroke="white" stroke-width="5"/>
      <path d="M53 72l8-9" stroke="#aea1ef" stroke-width="6"/>
    </g>
    <g v-if="id==='tower'">
      <path d="M50 18V6l18 6-18 5" fill="#ff748a"/>
      <g v-for="n in 3" :key="n" :transform="`translate(${n*5} ${88-n*24})`">
        <rect x="13" y="0" width="56" height="23" rx="4" :fill="['','#9482ed','#fa9fae','#ffcf73'][n]"/>
        <path d="M23 8v6m12-6v6m12-6v6m12-6v6" stroke="white" stroke-width="5"/>
      </g>
    </g>
    <g v-if="id==='reaction'"><path d="M48 11h28L55 42h23L28 91l12-36H19Z" fill="#ffca49"/><path d="M31 18l-8-7m-2 16-11-2m64 47 8 8m-1-18 11 3"/></g>
    <g v-if="id==='five'">
      <rect x="14" y="14" width="72" height="72" rx="11" fill="#fdc687"/><path d="M32 15v70m18-70v70m18-70v70M15 32h70M15 50h70M15 68h70" stroke-width="1.5"/>
      <circle cx="32" cy="32" r="12" fill="#fff"/><circle cx="68" cy="32" r="12" fill="#484468"/><circle cx="50" cy="50" r="12" fill="#484468"/><circle cx="68" cy="68" r="12" fill="#fff"/><circle cx="32" cy="68" r="12" fill="#484468"/>
    </g>
    <g v-if="id==='memory'"><rect x="23" y="12" width="46" height="64" rx="7" fill="#aa97f6" transform="rotate(-18 46 44)"/><g transform="rotate(13 56 54)"><rect x="35" y="21" width="46" height="64" rx="7" fill="#fff5ed"/><path d="M58 69Q34 50 47 42Q53 39 58 46Q64 39 70 43Q81 52 58 69Z" fill="#ff86ad"/></g></g>
    <g v-if="id==='rhythm'"><path d="M30 69V25L78 13V58H70V30L38 38V69Z" fill="#ff8baf"/><ellipse cx="25" cy="70" rx="13" ry="10" fill="#ff8baf"/><ellipse cx="65" cy="59" rx="13" ry="10" fill="#ff8baf"/></g>
  </svg>
</template>
