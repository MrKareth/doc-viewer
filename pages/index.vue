<template>
  <div class="space-y-6">
    <header class="flex items-start justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold text-gray-100 mb-2">Documents</h1>
        <p class="text-gray-400">Browse and search your document collection</p>
      </div>
      <button
        @click="rebuildIndex"
        :disabled="isRebuilding"
        class="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0"
      >
        <svg
          v-if="isRebuilding"
          class="animate-spin h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            class="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            stroke-width="4"
          ></circle>
          <path
            class="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
        <svg
          v-else
          class="h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
          />
        </svg>
        {{ isRebuilding ? "Rebuilding..." : "Rebuild Index" }}
      </button>
    </header>

    <div v-if="isLoading" class="flex justify-center py-12">
      <div
        class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"
      ></div>
    </div>

    <div v-else-if="error" class="text-center py-12">
      <p class="text-red-400">{{ error }}</p>
      <button
        @click="loadDocuments"
        class="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Retry
      </button>
    </div>

    <template v-else>
      <div class="space-y-4">
        <SearchBar
          v-model="store.searchQuery"
          @update:model-value="store.setSearchQuery"
        />
        <TypeFilter
          :types="documentTypes"
          :model-value="store.selectedType"
          @select="store.setSelectedType"
        />
      </div>

      <div class="flex items-center justify-between gap-4">
        <div class="text-sm text-gray-400">
          Showing {{ filteredDocuments.length }} of
          {{ documents.length }} documents
        </div>

        <div class="flex items-center gap-2">
          <span class="text-sm text-gray-400">Sort by:</span>
          <div class="flex rounded-lg overflow-hidden border border-gray-700">
            <button
              v-for="option in sortOptions"
              :key="`${option.field}-${option.direction}`"
              @click="store.setSort(option.field, option.direction)"
              :class="[
                'px-3 py-1.5 text-sm transition-colors',
                store.sort.field === option.field &&
                store.sort.direction === option.direction
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700',
              ]"
            >
              {{ option.label }}
            </button>
          </div>
        </div>
      </div>

      <DocumentList :documents="filteredDocuments" />
    </template>
  </div>
</template>

<script setup lang="ts">
import {
  useDocumentFiltersStore,
  type SortField,
  SortDirection,
} from "~/stores/documentFilters";

const {
  documents,
  documentTypes,
  isLoading,
  error,
  loadDocuments,
  getFilteredDocuments,
} = useDocuments();

const store = useDocumentFiltersStore();

const isRebuilding = ref(false);

const sortOptions = [
  {
    field: "title" as SortField,
    direction: "asc" as SortDirection,
    label: "Title A-Z",
  },
  {
    field: "title" as SortField,
    direction: "desc" as SortDirection,
    label: "Title Z-A",
  },
  {
    field: "date" as SortField,
    direction: "desc" as SortDirection,
    label: "Newest",
  },
  {
    field: "date" as SortField,
    direction: "asc" as SortDirection,
    label: "Oldest",
  },
];

const filteredDocuments = computed(() =>
  getFilteredDocuments(store.selectedType, store.searchQuery, store.sort),
);

const rebuildIndex = async () => {
  isRebuilding.value = true;
  try {
    await $fetch("/api/rebuild-index", { method: "POST" });
    await loadDocuments();
  } catch (e) {
    console.error("Failed to rebuild index:", e);
  } finally {
    isRebuilding.value = false;
  }
};

onMounted(() => {
  loadDocuments();
});

useHead({
  title: "Documents - Document Viewer",
});
</script>
