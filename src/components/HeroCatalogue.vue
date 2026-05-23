<template>
  <section class="hero-catalogue">
    <div class="hero-catalogue__container">

      <ClientOnly>
        <Swiper
          :modules="modules"
          :slides-per-view="'auto'"
          :loop="true"
          :autoplay="{ delay: 300000, disableOnInteraction: false }"
          :breakpoints="{
            240: { slidesPerView: 3.4, spaceBetween: 20 },
            768: { slidesPerView: 4, spaceBetween: 30 },
            1024: { slidesPerView: 'auto', spaceBetween: 50 }
          }"
          class="hero-catalogue__swiper"
        >
          <SwiperSlide
            v-for="item in catalogueItems"
            :key="item.id"
            class="hero-catalogue__slide"
          >
            <NuxtLink :to="item.href" class="hero-catalogue__link">
              <div class="hero-catalogue__icon">
                <SpriteSymbol 
                :name="item.icon as any" 
                :class="`icon-${item.icon}`"/>
              </div>
              <span class="hero-catalogue__title">{{ item.title }}</span>
            </NuxtLink>
          </SwiperSlide>
        </Swiper>
      </ClientOnly>

    </div>
  </section>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay } from 'swiper/modules'

import 'swiper/css'

type CatalogueItem = {
  id: number;
  title: string;
  icon: string;
  href: string;
};

const catalogueItems: CatalogueItem[] = [
  {
    id: 1,
    title: "Матрицы",
    icon: "noutparts_hero-matrix",
    href: "/catalog/matrix",
  },
  {
    id: 2,
    title: "Аккумуляторы",
    icon: "noutparts_hero-battery",
    href: "/catalog/battery",
  },
  {
    id: 3,
    title: "Жесткие диски / SSD",
    icon: "noutparts_hero-disks",
    href: "/catalog/disks",
  },
  {
    id: 4,
    title: "Клавиатуры",
    icon: "noutparts_hero-keyboards",
    href: "/catalog/keyboards",
  },
  {
    id: 5,
    title: "Оперативная память",
    icon: "noutparts_hero-ram",
    href: "/catalog/ram",
  },
  {
    id: 6,
    title: "Блоки питания",
    icon: "noutparts_hero-power",
    href: "/catalog/power",
  },
];

const modules = [Autoplay]
</script>
