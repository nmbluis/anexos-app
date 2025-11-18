<template>
  <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div class="bg-white p-6 rounded-xl w-full max-w-3xl shadow-lg">
      <h2 class="text-xl font-bold mb-4 text-gray-800">
        {{ editData ? "Editar Anexo" : "Crear Anexo" }}
      </h2>

      
      <p v-if="error" class="mb-3 text-sm text-red-600">
        {{ error }}
      </p>

      
      <input
        v-model="code"
        placeholder="Código (máx. 3 caracteres)"
        maxlength="3"
        class="border border-gray-300 p-2 w-full mb-3 rounded focus:outline-none focus:ring focus:ring-blue-300"
      />

    
      <input
        v-model="name"
        placeholder="Nombre"
        class="border border-gray-300 p-2 w-full mb-3 rounded focus:outline-none focus:ring focus:ring-blue-300"
      />

      
      <div class="mt-4 overflow-x-auto">
        <table class="w-full border-collapse">
          <thead class="bg-gray-100">
            <tr>
              <th class="border p-2 text-left">Cuenta</th>
              <th class="border p-2 text-left">Nombre</th>
              <th class="border p-2 text-center">Nat.</th>
              <th class="border p-2 text-center">% </th>
              <th class="border p-2 text-center">Acción</th>
            </tr>
          </thead>

          <tbody>
            
            <tr
              v-for="(l, index) in lines"
              :key="index"
              class="hover:bg-gray-50"
            >
              <td class="border p-2">{{ l.accountCode }}</td>
              <td class="border p-2">{{ l.accountName }}</td>
              <td class="border p-2 text-center">{{ l.nature }}</td>
              <td class="border p-2 text-center">{{ l.percentage }}%</td>
              <td class="border p-2 text-center">
                <button class="text-red-600" @click="removeLine(index)">
                  Eliminar
                </button>
              </td>
            </tr>

         
            <tr class="bg-gray-50">
              <td class="border p-2">
                <select
                  v-model="selectedAccount"
                  class="border p-1 rounded w-full"
                >
                  <option value="">Seleccionar cuenta...</option>
                  <option
                    v-for="acc in accounts"
                    :key="acc.id ?? acc.code"
                    :value="acc.code"
                  >
                    {{ acc.code }} - {{ acc.name }}
                  </option>
                </select>
              </td>

              <td class="border p-2 text-gray-400">
                {{ selectedAccountInfo?.name || "Nombre automático" }}
              </td>

              <td class="border p-2 text-center text-gray-400">
                {{ selectedAccountInfo?.nature || "-" }}
              </td>

              <td class="border p-2">
                <input
                  v-model.number="newPercentage"
                  type="number"
                  class="border p-1 rounded w-full"
                  placeholder="%"
                  min="0"
                />
              </td>

              <td class="border p-2 text-center">
                <button @click="addLine" class="text-blue-600">
                  Agregar
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      
      <div class="mt-6 flex justify-end gap-3">
        <button
          @click="emit('close')"
          class="px-4 py-2 border rounded bg-gray-100 hover:bg-gray-200"
          :disabled="saving"
        >
          Cancelar
        </button>

        <button
          @click="save"
          class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-60"
          :disabled="saving"
        >
          {{ saving ? "Guardando..." : editData ? "Guardar Cambios" : "Crear" }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from "vue";
import {
  createAnnex,
  editAnnex,
  getAnnex,
  getAccountsChart,
  setAccounts,
} from "@/services/anexosService";

const props = defineProps({
  editData: { type: Object, default: null },
});

const emit = defineEmits(["close", "saved"]);

const code = ref("");
const name = ref("");
const lines = ref<any[]>([]);
const accounts = ref<any[]>([]);

const selectedAccount = ref("");
const newPercentage = ref<number | null>(null);

const error = ref<string | null>(null);
const saving = ref(false);


const selectedAccountInfo = computed(() => {
  return accounts.value.find((a: any) => a.code === selectedAccount.value);
});


async function loadAccounts() {
const res = await getAccountsChart();

accounts.value = res ?? [];
}
watch(
  () => props.editData,
  async (val) => {
    error.value = null;
    if (val) {
      code.value = val.code;
      name.value = val.name;

      const full = await getAnnex(val.id);
   
      lines.value = full?.accounts ?? full?.lines ?? [];
    } else {
     
      code.value = "";
      name.value = "";
      lines.value = [];
    }
  },
  { immediate: true }
);


function addLine() {
  error.value = null;

  if (!selectedAccount.value) {
    error.value = "Debes seleccionar una cuenta.";
    return;
  }
  if (newPercentage.value == null || newPercentage.value <= 0) {
    error.value = "El porcentaje debe ser mayor que 0.";
    return;
  }

  const acc: any = selectedAccountInfo.value;
  if (!acc) {
    error.value = "La cuenta seleccionada no es válida.";
    return;
  }

  
  const exists = lines.value.some(
    (l) => l.accountCode === acc.code
  );
  if (exists) {
    error.value = "Esta cuenta ya está agregada en el anexo.";
    return;
  }

  lines.value.push({
    accountCode: acc.code,
    accountName: acc.name,
    nature: acc.nature,
    percentage: newPercentage.value,
  });

  selectedAccount.value = "";
  newPercentage.value = null;
}


function removeLine(i: number) {
  lines.value.splice(i, 1);
}


function validateHeader() {
  const c = code.value.trim();
  const n = name.value.trim();

  if (!c || !n) {
    error.value = "Código y nombre son obligatorios.";
    return false;
  }

  if (c.length > 3) {
    error.value = "El código debe tener máximo 3 caracteres.";
    return false;
  }

  return true;
}


async function save() {
  error.value = null;

  if (!validateHeader()) return;

  saving.value = true;

  try {
    let id = "";

    if (props.editData) {
      id = props.editData.id;
      await editAnnex(id, code.value.trim(), name.value.trim());
    } else {
      const created = await createAnnex(code.value.trim(), name.value.trim());
      id = created?.id;
    }

    
    const payloadAccounts = lines.value.map((l) => ({
      accountCode: l.accountCode,
      percentage: l.percentage,
    }));

    if (payloadAccounts.length > 0) {
      await setAccounts(id, payloadAccounts);
    }

    emit("saved");
    emit("close");
  } catch (e: any) {
    error.value = "Error guardando el anexo. Revisa la consola.";
    console.error(e);
  } finally {
    saving.value = false;
  }
}

onMounted(loadAccounts);
</script>
