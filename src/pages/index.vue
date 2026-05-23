<template>
  <main class="page-home">
    <section class="page-home__hero">
      <!-- <HeroCatalogue /> -->
      <!-- <MainHero /> -->
      <!-- <HomeCategoriesGrid /> -->
      <!-- <BrandsGrid :brands="allBrands" gridClass="main-brands"/> -->
      <!-- <MainFeatures /> -->
      <!-- <MainProductsSection /> -->
    </section>
  </main>
</template>

<script setup lang="ts">
import MainProductsSection from '~/components/MainProductsSection.vue';


const allBrands = [
  {
    name: "Asus",
    image: "/images/common/noutparts_asus.png",
    href: "/catalog/brand/asus",
  },
  {
    name: "Apple",
    image: "/images/common/noutparts_apple.png",
    href: "/catalog/brand/apple",
  },
  {
    name: "HP",
    image: "/images/common/noutparts_hp.png",
    href: "/catalog/brand/hp",
  },
  {
    name: "Dell",
    image: "/images/common/noutparts_dell.png",
    href: "/catalog/brand/dell",
  },
  {
    name: "Gigabyte",
    image: "/images/common/noutparts_gigabyte.png", 
    href: "/catalog/brand/gigabyte",
  },
  {
    name: "Lenovo",
    image: "/images/common/noutparts_lenovo.png",
    href: "/catalog/brand/lenovo",
  },
  {
    name: "Sony",
    image: "/images/common/noutparts_sony.png",
    href: "/catalog/brand/sony",
  },
  {
    name: "Acer",
    image: "/images/common/noutparts_acer.png",
    href: "/catalog/brand/acer",
  },
  {
    name: "Bell",
    image: "/images/common/noutparts_bell.png",
    href: "/catalog/brand/bell",
  },
  {
    name: "Fujitsu",
    image: "/images/common/noutparts_fujitsu.png",  
    href: "/catalog/brand/fujitsu",
  },
  {
    name: "Samsung",
    image: "/images/common/noutparts_samsung.png",
    href: "/catalog/brand/samsung",
  },
  {
    name: "Kingston",
    image: "/images/common/noutparts_kingston.png",
    href: "/catalog/brand/kingston",
  }

];

</script>
