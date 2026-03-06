<template>
  <NuxtLink
    :to="document.path"
    class="flex flex-col p-4 bg-gray-800/50 border border-gray-700/50 rounded-xl hover:border-gray-600 hover:bg-gray-800 transition-all group"
  >
    <div class="flex items-start justify-between gap-2 mb-2">
      <h3
        class="text-gray-100 font-medium group-hover:text-blue-400 transition-colors line-clamp-2 leading-snug"
      >
        {{ document.title }}
      </h3>
    </div>

    <p
      v-if="document.description"
      class="text-sm text-gray-400 line-clamp-2 mb-3 flex-1"
    >
      {{ document.description }}
    </p>

    <div
      class="flex items-center gap-2 mt-auto pt-2 border-t border-gray-700/50"
    >
      <span
        class="px-2 py-0.5 text-xs font-medium rounded-full"
        :class="categoryClasses"
      >
        {{ formattedType }}
      </span>
      <span class="text-xs text-gray-500 ml-auto">
        {{ formattedDate }}
      </span>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Document } from "~/composables/useDocuments";

const props = defineProps<{
  document: Document;
}>();

const categoryColors: Record<string, string> = {
  research: "bg-purple-500/20 text-purple-300 border border-purple-500/30",
  implemented: "bg-green-500/20 text-green-300 border border-green-500/30",
  ideas: "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30",
  content: "bg-blue-500/20 text-blue-300 border border-blue-500/30",
  specs: "bg-orange-500/20 text-orange-300 border border-orange-500/30",
  default: "bg-gray-500/20 text-gray-300 border border-gray-500/30",
};

const topLevelCategory = computed(() => {
  return props.document.type.split("/")[0] || "default";
});

const categoryClasses = computed(() => {
  return categoryColors[topLevelCategory.value] || categoryColors.default;
});

const formattedType = computed(() => {
  return props.document.type
    .split("/")
    .map((part) =>
      part.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    )
    .join(" / ");
});

const formattedDate = computed(() => {
  const date = props.document.date || props.document.modifiedAt;
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
});
</script>
