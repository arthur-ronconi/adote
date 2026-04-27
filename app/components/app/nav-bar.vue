<template>
  <nav class="container mx-auto flex items-center justify-between">
    <NuxtLink to="/" class="text-2xl font-bold"> Adote.com </NuxtLink>
    <nav class="flex items-center justify-between gap-12">
      <ul>
        <li>
          <NuxtLink to="/caes"> Cães </NuxtLink>
        </li>
      </ul>
      <ul>
        <li>
          <NuxtLink to="/gatos"> Gatos </NuxtLink>
        </li>
      </ul>
      <ul>
        <li>
          <NuxtLink to="/contato">Contato</NuxtLink>
        </li>
      </ul>
    </nav>
    <NuxtLink>Doe</NuxtLink>
  </nav>
</template>
