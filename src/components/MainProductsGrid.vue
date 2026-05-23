<script setup lang="ts">

export interface MainProduct {
  id: number;

  title: string;
  slug: string;

  image_url: string;

  price: number;
  discount: number | null;

  sold: number;

  short_description?: string;
}

type Props = {
  products: MainProduct[];
};

defineProps<Props>();
</script>

<template>
  <div class="main-products-grid">
    <MainProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
    />
  </div>
</template>