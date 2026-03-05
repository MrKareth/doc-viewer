<template>
  <div class="max-w-4xl mx-auto">
    <div v-if="pending" class="flex justify-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
    </div>

    <div v-else-if="error" class="text-center py-12">
      <h1 class="text-2xl font-bold text-red-400 mb-4">Document Not Found</h1>
      <p class="text-gray-400 mb-6">The document you're looking for doesn't exist or couldn't be loaded.</p>
      <NuxtLink
        to="/"
        class="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Documents
      </NuxtLink>
    </div>

    <article v-else class="space-y-6">
      <header class="border-b border-gray-700 pb-6">
        <NuxtLink
          to="/"
          class="inline-flex items-center gap-2 text-gray-400 hover:text-gray-200 mb-4"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Documents
        </NuxtLink>
        <h1 class="text-3xl font-bold text-gray-100">{{ document?.title || 'Untitled' }}</h1>
        <span
          v-if="document?.type"
          class="inline-block mt-2 px-3 py-1 text-sm bg-gray-700 text-gray-300 rounded"
        >
          {{ document.type }}
        </span>
      </header>

      <ContentRenderer
        v-if="document"
        :value="document"
        class="prose prose-invert prose-gray max-w-none"
      />
    </article>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const slug = route.params.slug as string[]

const documentPath = computed(() => '/' + slug.join('/'))

const { data: document, pending, error } = await useAsyncData(
  `document-${documentPath.value}`,
  () => queryCollection('docs').path(documentPath.value).first()
)

const deriveTitle = (doc: any): string => {
  if (doc?.title) return doc.title
  const filename = doc?.stem || ''
  return filename
    .replace(/\.md$/, '')
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase())
}

const deriveType = (path: string): string => {
  const parts = path.split('/').filter(Boolean)
  return parts[0] || 'uncategorized'
}

const processedDocument = computed(() => {
  if (!document.value) return null
  return {
    ...document.value,
    title: deriveTitle(document.value),
    type: deriveType(document.value.path)
  }
})

useHead(() => ({
  title: processedDocument.value?.title
    ? `${processedDocument.value.title} - Document Viewer`
    : 'Document Viewer'
}))
</script>
