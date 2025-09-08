<template>
  <a
    :class="className"
    :href="`${href}?utm_source=create-turbo&utm_medium=basic&utm_campaign=create-turbo`"
    rel="noopener noreferrer"
    target="_blank"
  >
    <h2>{{ title }} <span>-&gt;</span></h2>
    <p>
      <slot />
    </p>
  </a>
</template>

<script setup lang="ts">
  interface Props {
    className?: string;
    title: string;
    href: string;
  }

  defineProps<Props>();
</script>
