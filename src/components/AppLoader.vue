<template>
  <div class="app-loader" :class="[`app-loader--${size}`, className]">
    <div class="app-loader__spinner"></div>

    <p v-if="text" class="app-loader__text">
      {{ text }}
    </p>
  </div>
</template>

<script setup lang="ts">
type Size = 'small' | 'medium' | 'large' | 'full';

withDefaults(
  defineProps<{
    text?: string;
    size?: Size;
    className?: string
  }>(),
  {
    text: '',
    size: 'medium',
    className: '',
  }
);
</script>

<style scoped lang="scss">
.app-loader {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-top: 20px;
  margin-bottom: 20px;

  &--small {
    .app-loader__spinner {
      width: 30px;
      height: 30px;
    }
  }

  &--medium {
    .app-loader__spinner {
      width: 60px;
      height: 60px;
    }
  }

  &--large {
    .app-loader__spinner {
      width: 100px;
      height: 100px;
    }
  }

  &--full {
    position: fixed;
    inset: 0;
    background: rgba(255, 255, 255, 0.92);
    z-index: 9999;
  }

  &__spinner {
    position: relative;
    border-radius: 50%;

    background:
      conic-gradient(
        from 90deg,
        #dce8e7 0deg 110deg,
        #a8ddd0 180deg,
        #49d56f 320deg,
        #49d56f 360deg
      );

    animation: spin 1s linear infinite;

    &::before {
      content: '';
      position: absolute;
      inset: 12%;
      background: white;
      border-radius: 50%;
    }
  }

  &__text {
    margin-top: 16px;
    font-size: 14px;
    color: #666;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>