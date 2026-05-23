<template>
  <section :class="['brands-grid', gridClass]">
    <div class="container">
      <div class="brands-grid__wrapper">
        <BrandItem
          v-for="brand in brands"
          :key="brand.name"
          :brand="brand"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  brands: {
    name: string;
    image: string;
    href: string;
  }[],
  gridClass?: string;
}>();
</script>