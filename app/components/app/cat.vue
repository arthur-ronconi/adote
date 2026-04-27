<template>
  <div class="flex flex-col gap-2 border shadow overflow-hidden">
    <NuxtImg :src="props.picture" :alt="props.name" />
    <div class="p-4">
      <span class="font-semibold">
        {{ props.name }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Cat {
  name: string;
  picture: string;
}
const props = defineProps<Cat>();
</script>
