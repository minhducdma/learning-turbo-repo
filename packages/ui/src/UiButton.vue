<template>
  <button
    :class="className"
    @click="handleClick"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
  interface Props {
    className?: string;
    appName: string;
  }

  const props = defineProps<Props>();

  const handleClick = () => {
    alert(`Hello from your ${props.appName} app!`);
  };
</script>
