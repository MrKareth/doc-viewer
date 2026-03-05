<template>
  <div class="space-y-8">
    <div v-if="documents.length === 0" class="text-center py-12">
      <svg
        class="mx-auto w-16 h-16 text-gray-600 mb-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
      <p class="text-gray-400 text-lg">No documents found</p>
      <p class="text-gray-500 text-sm mt-1">Try adjusting your search or filter</p>
    </div>

    <div v-else>
      <div
        v-for="[type, docs] in groupedDocuments"
        :key="type"
        class="space-y-4"
      >
        <div class="flex items-center gap-2 border-b border-gray-700 pb-2">
          <h2 class="text-xl font-semibold text-gray-100">{{ formatType(type) }}</h2>
          <span class="text-sm text-gray-500">({{ docs.length }})</span>
        </div>
        <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <DocumentCard
            v-for="doc in docs"
            :key="doc.path"
            :document="doc"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Document } from '~/composables/useDocuments'

const props = defineProps<{
  documents: Document[]
}>()

const formatType = (type: string): string => {
  return type
    .split('/')
    .map(part => part
      .replace(/[-_]/g, ' ')
      .replace(/\b\w/g, c => c.toUpperCase())
    )
    .join(' / ')
}

const groupedDocuments = computed(() => {
  const grouped = new Map<string, Document[]>()
  for (const doc of props.documents) {
    const docs = grouped.get(doc.type) || []
    docs.push(doc)
    grouped.set(doc.type, docs)
  }
  return grouped
})
</script>
