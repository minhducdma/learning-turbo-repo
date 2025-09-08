<template>
  <code :class="className">
    <slot />
  </code>
</template>

<script setup lang="ts">
  interface Props {
    className?: string;
  }

  defineProps<Props>();
</script>
