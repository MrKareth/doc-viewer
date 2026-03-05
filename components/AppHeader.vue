<template>
  <header class="bg-gray-800 border-b border-gray-700">
    <div class="container mx-auto px-4 py-4">
      <nav class="flex items-center justify-between">
        <NuxtLink to="/" class="text-xl font-bold text-white hover:text-blue-400 transition-colors">
          Document Viewer
        </NuxtLink>
        <div class="flex items-center gap-4">
          <NuxtLink
            to="/"
            class="text-gray-300 hover:text-white transition-colors"
          >
            Home
          </NuxtLink>
        </div>
      </nav>
    </div>
  </header>
</template>
