<script setup lang="ts">
type FooterLink = {
  label: string;
  href: string;
};

const navigationLinks: FooterLink[] = [
  { label: "О нас", href: "/about" },
  { label: "Доставка и оплата", href: "/delivery" },
  { label: "Гарантии", href: "/warranty" },
  { label: "Каталог", href: "/catalog" },
  { label: "Контакты", href: "/contacts" },
];

const catalogLinks: FooterLink[] = [
  { label: "Матрицы", href: "/catalog/matrix" },
  { label: "Аккумуляторы", href: "/catalog/battery" },
  { label: "Жесткие диски", href: "/catalog/disks" },
  { label: "Клавиатуры", href: "/catalog/keyboards" },
  { label: "Оперативная память", href: "/catalog/ram" },
  { label: "Блоки питания", href: "/catalog/power" },
];
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__top">
        <!-- LEFT -->
        <div class="footer__info">
          <!-- LOGO -->
          <NuxtLink
            to="/"
            class="footer__logo"
          >
            <span class="footer__logo--first">
              N<span class="footer__logo--accent">O</span>U <span class="footer__logo--t">T</span>
            </span>

            <span class="footer__logo--last">
              PARTS
            </span>
          </NuxtLink>

          <!-- CONTACTS -->
          <div class="footer__contacts">
            <p class="footer__phone-label">
              Телефон:
              <a
                href="tel:+380663888895"
                class="footer__phone"
              >
                (066) 388-88-95
              </a>
            </p>

            <p class="footer__work-time">
              С 10:00 до 19:00 Без выходных
            </p>

            <button class="footer__callback">
              <SpriteSymbol name="noutparts_footer-telephone" />

              <span>Обратный звонок</span>
            </button>
          </div>

          <!-- SUBSCRIBE -->
          <div class="footer__subscribe">
            <h3 class="footer__subscribe-title">
              Подпишитесь, чтобы знать о скидках
            </h3>

            <p class="footer__subscribe-description">
              Узнавайте первыми о интересных предложениях
            </p>

            <form class="footer__subscribe-form">
              <input
                type="email"
                placeholder="Ваш E-mail"
                class="footer__subscribe-input"
              />

              <button
                type="submit"
                class="footer__subscribe-btn"
              >
                Подписаться
              </button>
            </form>
          </div>
        </div>

        <!-- NAVIGATION -->
        <div class="footer__column footer__column--navigation">
          <h4 class="footer__column-title">
            Навигация
          </h4>

          <nav class="footer__nav ">
            <NuxtLink
              v-for="link in navigationLinks"
              :key="link.href"
              :to="link.href"
              class="footer__nav-link"
            >
              {{ link.label }}
            </NuxtLink>
          </nav>
        </div>

        <!-- CATALOG -->
        <div class="footer__column footer__column--catalog">
          <h4 class="footer__column-title">
            Каталог
          </h4>

          <nav class="footer__nav ">
            <NuxtLink
              v-for="link in catalogLinks"
              :key="link.href"
              :to="link.href"
              class="footer__nav-link"
            >
              {{ link.label }}
            </NuxtLink>
          </nav>
        </div>

        <!-- CONTACTS -->
        <div class="footer__column footer__column--contacts">
          <h4 class="footer__column-title">
            Контакты
          </h4>

          <div class="footer__contact-block">
            <p class="footer__contact-text">
              Адрес: город, ул., д.
            </p>

            <p class="footer__contact-text footer__contact-text--second">
              Телефон:
              <a href="tel:+380663888895">
                (066) 388-88-95
              </a>
            </p>
          </div>

          <div class="footer__contact-block">
            <p class="footer__contact-text">
              Мы работаем
            </p>

            <p class="footer__contact-text">
              Понедельник-Пятница:
            </p>

            <p class="footer__contact-text">
              10:00 - 19:00
            </p>
          </div>

          <div class="footer__contact-block">
            <p class="footer__contact-text">
              E-mail:
              <a href="mailto:shop@email.com">
                shop@email.com
              </a>
            </p>
          </div>
        </div>
      </div>

      <!-- BOTTOM -->
      <div class="footer__bottom">
        <div class="footer__socials">
          <a
            href="#"
            class="footer__social"
          >
            <SpriteSymbol name="noutparts_footer-facebook" />
          </a>

          <a
            href="#"
            class="footer__social"
          >
            <SpriteSymbol name="noutparts_footer-instagram" />
          </a>
        </div>

        <div class="footer__payments">
            <SpriteSymbol name="noutparts_footer-visa" />
            <SpriteSymbol name="noutparts_footer-mastercard" />
            <SpriteSymbol name="noutparts_footer-privatbank" />
        </div>

        <p class="footer__copyright">
          Copyright © 2021 Noutparts
        </p>
      </div>
    </div>
  </footer>
</template>