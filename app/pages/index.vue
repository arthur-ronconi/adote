<template>
  <section class="container mx-auto grid grid-cols-4 gap-4">
    <app-cat
      v-for="cat in cats"
      :key="cat.id"
      :name="cat.name"
      :picture="cat.picture"
    />
  </section>
</template>

<script setup lang="ts">
const { data: cats } = await useFetch("/api/pets");
</script>
