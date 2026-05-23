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
  product: MainProduct;
};

const props = defineProps<Props>();
const isHovered = ref(false);

const finalPrice = computed(() => {
  if (!props.product.discount) {
    return props.product.price;
  }

  return Math.round(
    props.product.price *
      (1 -
        props.product.discount /
          100)
  );
});

const mainImage = computed(() => {
  if (props.product.image_url && props.product.image_url.length > 0) {
    return `/images/products/${props.product.image_url[0]}.png`;
  }
  return '/images/products/placeholder.webp';
});

</script>
    <!-- @mouseleave="isHovered = false" -->
<template>
  <article 
    class="main-product-card"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
    >
    <NuxtLink
      :to="`/product/${product.slug}`"
      class="main-product-card__image-link"
    >
    <img
      :src="mainImage"
      :alt="product.title"
      class="main-product-card__image"
    />
    </NuxtLink>

    <NuxtLink
      :to="`/product/${product.slug}`"
      class="main-product-card__title"
    >
      {{ product.title }}
    </NuxtLink>

    <div
      class="main-product-card__prices"
    >
      <span
        v-if="product.discount"
        class="main-product-card__old-price"
      >
        {{ product.price }} грн
      </span>

      <span
        class="main-product-card__price"
      >
        {{ finalPrice }} грн
      </span>
    </div>

    <div v-if="isHovered" class="main-product-card__overlay">
      <button class="main-product-card__favorite">
        <SpriteSymbol name="noutparts_mainproducts-favourite" />
      </button>
      <span class="main-product-card__overlay-price">{{ finalPrice }} грн</span>
      <button class="main-product-card__buy--accent">
        Купить         
        <SpriteSymbol name="noutparts_header-cart" />
      </button>
      <button class="main-product-card__buy">Купить в 1 клик</button>
      <NuxtLink :to="`/product/${product.slug}`" class="main-product-card__details">
        Подробнее о товаре
      </NuxtLink>
    </div>

  </article>
</template>