<template>
  <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div class="bg-white p-6 rounded-xl w-full max-w-xl shadow-lg">
      <h2 class="text-xl font-bold mb-4 text-gray-800">
        Generar Reporte
      </h2>

      
      <p v-if="error" class="mb-3 text-sm text-red-600">
        {{ error }}
      </p>

      
      <p class="mb-4 text-sm text-gray-500">
        Año fiscal: <span class="font-semibold">2025</span> (fijo)
      </p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        <div>
          <label class="block text-sm font-medium mb-1">Desde</label>
          <input
            type="date"
            v-model="startDate"
            class="border border-gray-300 p-2 rounded w-full focus:outline-none focus:ring focus:ring-blue-300"
          />
        </div>

     
        <div>
          <label class="block text-sm font-medium mb-1">Hasta</label>
          <input
            type="date"
            v-model="endDate"
            class="border border-gray-300 p-2 rounded w-full focus:outline-none focus:ring focus:ring-blue-300"
          />
        </div>
      </div>

      <div class="mt-4">
        <label class="block text-sm font-medium mb-1">
          Código inicial (opcional)
        </label>
        <input
          v-model="initialCode"
          placeholder="Ej: 110505"
          class="border border-gray-300 p-2 rounded w-full focus:outline-none focus:ring focus:ring-blue-300"
        />
      </div>

      <div class="mt-4">
        <label class="block text-sm font-medium mb-1">
          Código final (opcional)
        </label>
        <input
          v-model="finalCode"
          placeholder="Ej: 613505"
          class="border border-gray-300 p-2 rounded w-full focus:outline-none focus:ring focus:ring-blue-300"
        />
      </div>

      <div class="mt-4">
        <label class="block text-sm font-medium mb-1">
          Tercero (opcional)
        </label>
        <input
          v-model="thirdPartyId"
          placeholder="ID del tercero…"
          class="border border-gray-300 p-2 rounded w-full focus:outline-none focus:ring focus:ring-blue-300"
        />
      </div>

    
      <div class="mt-6 flex justify-end gap-3">
        <button
          @click="emit('close')"
          class="px-4 py-2 border rounded bg-gray-100 hover:bg-gray-200"
          :disabled="loading"
        >
          Cancelar
        </button>

        <button
          @click="generate('pdf')"
          class="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-60"
          :disabled="loading"
        >
          {{ loading && typeLoading === "pdf" ? "Abriendo..." : "PDF" }}
        </button>

        <button
          @click="generate('excel')"
          class="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-60"
          :disabled="loading"
        >
          {{ loading && typeLoading === "excel" ? "Abriendo..." : "Excel" }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import {
  getGroupedPdfUrl,
  getGroupedExcelUrl,
} from "@/services/anexosService";

const props = defineProps<{
  annexId: string;
}>();

const emit = defineEmits(["close"]);

const startDate = ref("");
const endDate = ref("");
const initialCode = ref("");
const finalCode = ref("");
const thirdPartyId = ref("");

const error = ref<string | null>(null);
const loading = ref(false);
const typeLoading = ref<"pdf" | "excel" | null>(null);

function validate() {
  error.value = null;

  if (!startDate.value || !endDate.value) {
    error.value = "Las fechas Desde y Hasta son obligatorias.";
    return false;
  }

  if (startDate.value > endDate.value) {
    error.value = "La fecha inicial no puede ser mayor que la final.";
    return false;
  }

  if ((initialCode.value && !finalCode.value) ||
      (!initialCode.value && finalCode.value)) {
    error.value =
      "Si usas filtro de códigos, debes diligenciar código inicial y final.";
    return false;
  }

  if (initialCode.value && finalCode.value &&
      initialCode.value > finalCode.value) {
    error.value =
      "El código inicial no puede ser mayor que el código final.";
    return false;
  }

  return true;
}

function buildParams() {
  return {
    annexId: props.annexId,
    startDate: startDate.value,
    endDate: endDate.value,
    initialAccountCode: initialCode.value || undefined,
    finalAccountCode: finalCode.value || undefined,
    thirdPartyId: thirdPartyId.value || undefined,
  };
}

function generate(kind: "pdf" | "excel") {
  if (!validate()) return;

  loading.value = true;
  typeLoading.value = kind;

  try {
    const params = buildParams();
    const url =
      kind === "pdf"
        ? getGroupedPdfUrl(params)
        : getGroupedExcelUrl(params);

    window.open(url, "_blank");
  } finally {
    loading.value = false;
    typeLoading.value = null;
  }
}
</script>
