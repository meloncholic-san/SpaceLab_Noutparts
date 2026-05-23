<script setup lang="ts">
type Props = {
  item: {
    title: string;
    image: string;
    href: string;
    variant: "small" | "large" | "medium";
  };
};

defineProps<Props>();
const hover = ref(false);

</script>
<template>
  <div 
    class="category-banner-card"
    @mouseenter="hover = true"
    @mouseleave="hover = false"
  >
    <h3 class="category-banner-card__title">{{ item.title }}</h3>
    <img :src="item.image" :alt="item.title" />
    
    <Transition name="fade">
      <button 
        v-if="hover" 
        class="category-banner-card__button"
      >
        <NuxtLink 
          :to="item.href"
          class="category-banner-card__link"
        >
          Перейти в раздел  
        </NuxtLink>
      </button>
    </Transition>
  </div>
</template>