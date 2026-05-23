<template>
  <section class="home-categories-grid">
    <div class="home-categories-grid__top-row">
      <CategoryBannerCard 
        :item="items.find(item => item.title === 'Аккумуляторы')!" 
        :class="['category-banner-card--large', getCategoryClass('Аккумуляторы')]"
      />
      <CategoryBannerCard 
        :item="items.find(item => item.title === 'Блоки питания')!" 
        :class="['category-banner-card--large', getCategoryClass('Блоки питания')]"
      />
      <div class="home-categories-grid__vertical-stack">
        <CategoryBannerCard 
          :item="items.find(item => item.title === 'Матрицы')!" 
          :class="['category-banner-card--small', getCategoryClass('Матрицы')]"
        />
        <CategoryBannerCard 
          :item="items.find(item => item.title === 'Клавиатуры')!" 
          :class="['category-banner-card--small', getCategoryClass('Клавиатуры')]"
        />
      </div>
    </div>
    
    <div class="home-categories-grid__bottom-row">
      <CategoryBannerCard 
        :item="items.find(item => item.title === 'Оперативная память')!" 
        :class="['category-banner-card--medium', getCategoryClass('Оперативная память')]"
      />
      <CategoryBannerCard 
        :item="items.find(item => item.title === 'Жесткие диски')!" 
        :class="['category-banner-card--medium', getCategoryClass('Жесткие диски')]"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
const getCategoryClass = (title: string) => {
  const map: Record<string, string> = {
    'Аккумуляторы': 'category-banner-card--battery',
    'Блоки питания': 'category-banner-card--power',
    'Матрицы': 'category-banner-card--matrix',
    'Клавиатуры': 'category-banner-card--keyboard',
    'Оперативная память': 'category-banner-card--ram',
    'Жесткие диски': 'category-banner-card--hdd'
  }
  return map[title] || ''
}

const items = [
  {
    id: 1,
    title: "Аккумуляторы",
    image: "/images/main/noutparts_hero-battery.webp",
    href: "/catalog/battery",
    variant: "large",
  },
  {
    id: 2,
    title: "Блоки питания",
    image: "/images/main/noutparts_hero-power.webp",
    href: "/catalog/power",
    variant: "large",
  },
  {
    id: 3,
    title: "Матрицы",
    image: "/images/main/noutparts_hero-matrix.webp",
    href: "/catalog/matrix",
    variant: "small",
  },
    {
    id: 4,
    title: "Клавиатуры",
    image: "/images/main/noutparts_hero-keyboards.webp",
    href: "/catalog/keyboards",
    variant: "small",
    },
  {
    id: 5,
    title: "Жесткие диски",
    image: "/images/main/noutparts_hero-disks.webp",
    href: "/catalog/disks",
    variant: "medium",
  },
{
    id: 6,
    title: "Оперативная память",
    image: "/images/main/noutparts_hero-ram.webp",
    href: "/catalog/ram",
    variant: "medium",
},

] as const;

</script>