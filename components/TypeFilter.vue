<template>
  <div class="flex flex-wrap gap-2">
    <button
      @click="$emit('select', null)"
      :class="[
        'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
        modelValue === null
          ? 'bg-blue-600 text-white'
          : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
      ]"
    >
      All
    </button>
    <button
      v-for="type in types"
      :key="type.name"
      @click="$emit('select', type.name)"
      :class="[
        'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
        modelValue === type.name
          ? 'bg-blue-600 text-white'
          : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
      ]"
    >
      {{ type.displayName }}
      <span class="ml-1 text-xs opacity-70">({{ type.count }})</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import type { DocumentType } from '~/composables/useDocuments'

defineProps<{
  types: DocumentType[]
  modelValue: string | null
}>()

defineEmits<{
  select: [value: string | null]
}>()
</script>
