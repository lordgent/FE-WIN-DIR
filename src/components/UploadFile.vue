<template>
  <div v-if="open" class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
    <div class="bg-white rounded-xl shadow-xl w-[420px] p-6 animate-fadeIn border border-gray-200">
      <div class="flex items-center justify-between mb-5">
        <h2 class="text-lg font-semibold text-gray-800">Upload File</h2>
        <button @click="close" class="text-gray-500 hover:text-gray-800 transition">
          ✕
        </button>
      </div>

      <label class="flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-6 cursor-pointer transition
        hover:border-blue-400 hover:bg-blue-50" :class="dragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300'"
        @dragover.prevent="dragging = true" @dragleave.prevent="dragging = false" @drop.prevent="handleDrop">
        <input type="file" class="hidden" @change="onFileSelect" />

        <div class="text-center">
          <div class="text-4xl mb-2 text-gray-500">📄</div>
          <p class="text-gray-600" v-if="!file">
            Drag & drop or click to upload
          </p>
          <p class="font-medium text-gray-800" v-else>
            {{ file.name }}
          </p>
        </div>
      </label>

      <!-- Actions -->
      <div class="mt-6 flex justify-end gap-3">
        <button class="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition" @click="close">
          Cancel
        </button>

        <button class="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition disabled:bg-blue-300"
          :disabled="loading" @click="upload">
          {{ loading ? "Mengupload..." : "Upload" }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const props = defineProps({
  open: Boolean,
  folderId: Number,
});

const emit = defineEmits(["close", "uploaded"]);

const file = ref(null);
const loading = ref(false);
const dragging = ref(false);

function onFileSelect(e) {
  file.value = e.target.files[0] || null;
}

function handleDrop(e) {
  dragging.value = false;
  const dropped = e.dataTransfer.files[0];
  if (dropped) file.value = dropped;
}

async function upload() {
  if (!file.value) {
    alert("Pilih file terlebih dahulu.");
    return;
  }

  loading.value = true;

  const formData = new FormData();
  formData.append("file", file.value);

  try {
    const res = await fetch(`http://localhost:5000/api/files/upload/${props.folderId}`, {
      method: "POST",
      body: formData,
    });

    if (!res.ok) throw new Error("Upload gagal");

    emit("uploaded");
    emit("close");
  } catch (err) {
    console.error(err);
    alert("Upload gagal");
  } finally {
    loading.value = false;
  }
}

function close() {
  emit("close");
}
</script>

<style scoped>
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(8px) scale(0.98);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.animate-fadeIn {
  animation: fadeIn 0.25s ease-out;
}
</style>
