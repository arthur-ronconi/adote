<template>
  <div class="flex flex-col min-h-screen">
    <app-header />
    <section>
      <app-hero />
    </section>
    <main class="grow container mx-auto">
      <NuxtPage />
    </main>
    <app-footer />
  </div>
</template>

<style>
@reference "#app.css";
body {
  @apply bg-yellow-50 h-screen;
  /* font-family: "Inter", sans-serif; */
}
</style>
