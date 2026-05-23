<script setup lang="ts">
type FeatureItem = {
  id: number;
  title: string;
  description: string;
  icon: string;
};

const features: FeatureItem[] = [
  {
    id: 1,
    title: "Отличное качество",
    description:
      "Предлагаем широкий спектр комплектующих для ноутбуков отличного качества с гарантией.",
    icon: "noutparts_features-quality",
  },
  {
    id: 2,
    title: "Крупнейший каталог",
    description:
      "Мы можем удовлетворить практически любую потребность клиента, даже в случае с непопулярными устаревшими моделями.",
    icon: "noutparts_features-catalog",
  },
  {
    id: 3,
    title: "Быстрая отправка",
    description:
      "Быстрая комплектация заказа с последующей отправкой.",
    icon: "noutparts_features-fast",
  },
];
</script>

<template>
  <section class="main-features">
    <div class="container">
      <div class="main-features__wrapper">
        <article
          v-for="feature in features"
          :key="feature.id"
          class="main-features__card"
        >
          <div class="main-features__icon">
            <SpriteSymbol :name="feature.icon as any" />
          </div>

          <h3 class="main-features__title">
            {{ feature.title }}
          </h3>

          <p class="main-features__description">
            {{ feature.description }}
          </p>
        </article>
      </div>
    </div>
  </section>
</template>