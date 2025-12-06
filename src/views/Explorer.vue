<template>
  <div class="h-screen flex bg-[#1e1e1e] text-gray-200 text-sm">
 <Sidebar
  :items="folders"
  :selected-folder="selectedFolder"
  @select="selectFolder"
  @created="handleParentCreated"
/>
    <div class="flex-1 p-5 overflow-auto">
      <div class="flex items-center justify-between mb-5">
        <h2 class="text-xl font-semibold text-gray-100">
          {{ selectedFolder?.name ?? "No Folder Selected" }}
        </h2>

        <div class="flex items-center gap-2">
          <button class="bg-blue-600 text-white px-3 py-1.5 rounded hover:bg-blue-700 transition disabled:opacity-40"
            @click="createSubFolder" :disabled="!selectedFolder">
            <img src="/icons/folder-add.svg" alt="icon-folder-add" />
          </button>
          <button class="bg-blue-600 text-white px-3 py-1.5 rounded hover:bg-blue-700 transition disabled:opacity-40"
            @click="showModalUpload" :disabled="!selectedFolder">
            <img src="/icons/upload.svg" alt="icon-upload" />
          </button>
        </div>
      </div>

      <div class="grid grid-cols-6 gap-4">
        <FolderTreePanel v-for="child in selectedFolderChildren" :key="child.id" :folder="child"
          :active-folder-id="selectedFolder?.id" @select="selectFolder" />
      </div>

      <div class="grid mt-4 grid-cols-6 gap-4">
         <FileCard
            v-for="file in filesInFolder"
            :key="file.id"
            :file="file"
            :folder-id="selectedFolder?.id"
            @download="downloadFile"
          />
      </div>

    </div>

    <UploadFile :open="openModal" :folder-id="selectedFolder?.id || 0" @close="openModal = false"
      @uploaded="refreshFiles" />
    <AddSubFolderModal :open="openAddFolderModal" :parentId="selectedFolder?.id || null"
      @close="openAddFolderModal = false" @created="loadFolders" />
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import Sidebar from "../components/Sidebar.vue";
import FolderTreePanel from "../components/FolderTreePanel.vue";
import UploadFile from "../components/UploadFile.vue";
import AddSubFolderModal from "../components/AddSubFolderModal.vue";
import FileCard from "../components/FileCard.vue";

const route = useRoute();
const router = useRouter();

const folders = ref([]);
const selectedFolder = ref(null);
const selectedFolderChildren = ref([]);
const filesInFolder = ref([]);

const openModal = ref(false);
const openAddFolderModal = ref(false);

async function loadFolders() {
  const res = await fetch("http://localhost:5000/api/folders/tree");
  const json = await res.json();
  folders.value = json.data;

  const parentId = route.query.parent_id;
  if (parentId) {
    const folder = findFolderById(folders.value, parseInt(parentId));
    if (folder) selectFolder(folder);
  }
}

function findFolderById(tree, id) {
  for (const node of tree) {
    if (node.id === id) return node;
    if (node.children?.length) {
      const found = findFolderById(node.children, id);
      if (found) return found;
    }
  }
  return null;
}

function selectFolder(folder) {
  selectedFolder.value = folder;
  selectedFolderChildren.value = folder.children ?? [];

  loadFiles(folder.id);

  router.replace({ query: { parent_id: folder.id } });
}

async function loadFiles(folderId) {
  if (!folderId) {
    filesInFolder.value = [];
    return;
  }

  try {
    const res = await fetch(`http://localhost:5000/api/files/folder/${folderId}`);
    const json = await res.json();

    if (json.status) {
      filesInFolder.value = json.data;
    } else {
      filesInFolder.value = [];
    }
  } catch (err) {
    console.error("Failed to fetch files", err);
    filesInFolder.value = [];
  }
}

function downloadFile(fileId, fileName) {
  const url = `http://localhost:5000/api/files/${fileId}/download`;
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function handleParentCreated (){
loadFolders();
} 

function showModalUpload() { openModal.value = true; }
function createSubFolder() { openAddFolderModal.value = true; loadFolders(); }
function refreshFiles() { loadFiles(selectedFolder.value?.id); }

onMounted(loadFolders);

watch(route, () => {
  const parentId = route.query.parent_id;
  if (parentId) {
    const folder = findFolderById(folders.value, parseInt(parentId));
    if (folder) selectFolder(folder);
  }
});
</script>
