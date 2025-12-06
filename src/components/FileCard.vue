<template>
  <div
    class="p-4 bg-[#2d2d2d] rounded shadow hover:bg-[#3a3a3a] cursor-pointer flex flex-col items-start h-36"
  >
    <img
      v-if="isImage"
      :src="fileUrl"
      class="h-16 mb-2 object-contain w-full"
      alt="file preview"
    />
    <img v-else-if="isPdf" src="/icons/pdf-icon.svg" class="h-6 mb-2" />
    <img v-else src="/icons/Paper.svg" class="h-6 mb-2" />

    <div
      class="text-sm w-full truncate whitespace-nowrap overflow-hidden"
      :title="file.name"
    >
      {{ file.name }}
    </div>

    <div class="text-xs text-gray-400 mt-1">
      {{ (file.size / 1024).toFixed(1) }} KB
    </div>

    <button
      class="mt-auto px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 w-full"
      @click="$emit('download', file.id, file.name)"
    >
      Download
    </button>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  file: Object, 
  folderId: Number,
});

const isImage = computed(() => {
  return /\.(png|jpe?g|gif|webp)$/i.test(props.file.name);
});

const isPdf = computed(() => {
  return /\.pdf$/i.test(props.file.name);
});

const fileUrl = computed(() => {
  if (!isImage.value) return "";
  return `http://localhost:5000/uploads/${props.file.name}`;
});
</script>
