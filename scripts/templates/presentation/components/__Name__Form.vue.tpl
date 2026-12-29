<script setup lang="ts">
import { reactive, ref } from "vue";
import { useI18n } from "vue-i18n";
import Button from "primevue/button";
import InputText from "primevue/inputtext";
import { __Name__Status } from "../../core/enums/__entity__.enum";
import __Name__PayloadParam, {
  type __Name__Payload,
} from "../../core/params/__entity__.payload.param";

const props = defineProps<{ initial?: __Name__Payload; saving: boolean; failed: boolean }>();
const emit = defineEmits<{ submit: [payload: __Name__PayloadParam] }>();
const { t } = useI18n();
const form = reactive<__Name__Payload>({
  name: props.initial?.name ?? "",
  email: props.initial?.email ?? "",
  status: props.initial?.status ?? __Name__Status.Active,
});
const invalid = ref(false);
function submit() {
  const payload = new __Name__PayloadParam(form);
  try {
    payload.toMap();
  } catch {
    invalid.value = true;
    return;
  }
  invalid.value = false;
  emit("submit", payload);
}
</script>

<template>
  <form class="panel mx-auto grid max-w-xl gap-5 p-6 sm:p-9" @submit.prevent="submit">
    <h1 class="page-title">{{ t(initial ? "crud.edit" : "crud.add") }}</h1>
    <label class="grid min-w-0 gap-2"
      >{{ t("crud.name") }}
      <InputText class="min-w-0" v-model.trim="form.name" name="name" required maxlength="100" :disabled="saving" />
    </label>
    <label class="grid min-w-0 gap-2"
      >{{ t("crud.email") }}
      <InputText class="min-w-0"
        v-model.trim="form.email"
        name="email"
        type="email"
        dir="ltr"
        required
        maxlength="254"
        :disabled="saving"
      />
    </label>
    <label class="grid min-w-0 gap-2"
      >{{ t("crud.status") }}
      <select v-model="form.status" name="status" class="crud-select" :disabled="saving">
        <option v-for="status in __Name__Status" :key="status" :value="status">
          {{ t("crud." + status) }}
        </option>
      </select>
    </label>
    <p v-if="invalid || failed" role="alert">{{ t(invalid ? "crud.invalid" : "crud.failed") }}</p>
    <div class="flex flex-wrap gap-3">
      <Button type="submit" icon="pi pi-check" :label="t('crud.save')" :loading="saving" />
      <Button as="router-link" to="/portal/__slug__" severity="secondary" :label="t('crud.cancel')" />
    </div>
  </form>
</template>
