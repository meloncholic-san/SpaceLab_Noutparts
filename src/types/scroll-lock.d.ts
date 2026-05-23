declare module 'scroll-lock' {
  const scrollLock: {
    disablePageScroll(target?: HTMLElement): void
    enablePageScroll(target?: HTMLElement): void
    clearQueueScrollLocks(): void
  }

  export default scrollLock
}