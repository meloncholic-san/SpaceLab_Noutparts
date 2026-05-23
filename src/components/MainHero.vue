<script setup lang="ts">
type HeroFeature = {
  id: number;
  title: string;
  icon: string;
};

const features: HeroFeature[] = [
  {
    id: 1,
    title: "Корпуса, кулера, шлейфы, петли и разъемы",
    icon: "noutparts_mainhero-catalogue",
  },
  {
    id: 2,
    title: "Зарядные устройства",
    icon: "noutparts_mainhero-lighting",
  },
  {
    id: 3,
    title: "Матрицы",
    icon: "noutparts_mainhero-display",
  },
  {
    id: 4,
    title: "Клавиатуры",
    icon: "noutparts_mainhero-keyboard",
  },
  {
    id: 5,
    title: "Батареи",
    icon: "noutparts_mainhero-plug",
  },
];
</script>

<template>
  <section class="main-hero">
    <div class="container">
      <div class="main-hero__wrapper">
        <!-- LEFT -->
        <div class="main-hero__content">
          <h1 class="main-hero__title">
            МАГАЗИН <br />
            КОМПЬЮТЕРНЫХ <br />
            КОМПЛЕКТУЮЩИХ
          </h1>

          <p class="main-hero__description">
            У нас Вы найдете комплектующие
            для ноутбуков и планшетов:
          </p>

          <ul class="main-hero__features">
            <li
              v-for="feature in features"
              :key="feature.id"
              class="main-hero__feature"
            >
              <div class="main-hero__feature-icon">
                <SpriteSymbol :name="feature.icon as any" />
              </div>

              <span class="main-hero__feature-text">
                {{ feature.title }}
              </span>
            </li>
          </ul>

          <NuxtLink
            to="/catalog"
            class="main-hero__button"
          >
            ПЕРЕЙТИ В КАТАЛОГ
          </NuxtLink>
        </div>

        <!-- RIGHT -->
        <div class="main-hero__visual">
          <!-- TOP INFO -->
          <div class="main-hero__top-info">
            <div class="main-hero__top-icon">
              <SpriteSymbol name="noutparts_mainhero-nout" />
            </div>

            <p class="main-hero__top-text">
              один из крупнейших каталогов
              комплектующих для ноутбуков
              в Украине.
            </p>
          </div>

          <!-- LAPTOP -->
          <div class="main-hero__laptop">
            <img src="/images/main/noutparts_mainhero-laptop-top.webp" alt="" class="main-hero__laptop--top">
            <img
              src="/images/main/noutparts_mainhero-laptop-bottom.webp"
              alt="Ноутбук"
              class="main-hero__laptop--bottom"
            />
          </div>

          <!-- STATS -->
          <div class="main-hero__stats">
            <div class="main-hero__stats-label">
              О МАГАЗИНЕ
            </div>

            <div class="main-hero__stats-content">
              <div class="main-hero__stat">
                <span class="main-hero__stat-number">
                  775
                </span>

                <span class="main-hero__stat-text">
                  тыс. товаров
                </span>
              </div>

              <div class="main-hero__divider" />

              <div class="main-hero__stat">
                <span class="main-hero__stat-number">
                  100
                </span>

                <span class="main-hero__stat-text">
                  брендов
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
