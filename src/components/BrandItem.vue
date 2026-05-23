<script setup lang="ts">
type Props = {
  brand: {
    name: string;
    image: string;
    href: string;
  };
};

defineProps<Props>();
</script>

<template>
  <NuxtLink
    :to="brand.href"
    class="brand-item"
    :class="brand.name"
  >
    <img
      :src="brand.image"
      :alt="brand.name"
      class="brand-item__image"
    />
  </NuxtLink>
</template>