<script setup lang="ts">
import { reactive, ref } from "vue";
import { useI18n } from "vue-i18n";
import Button from "primevue/button";
import InputText from "primevue/inputtext";
import { ExampleStatus } from "../../core/enums/example.enum";
import ExamplePayloadParam, { type ExamplePayload } from "../../core/params/example.payload.param";

const props = defineProps<{ initial?: ExamplePayload; saving: boolean; failed: boolean }>();
const emit = defineEmits<{ submit: [payload: ExamplePayloadParam] }>();
const { t } = useI18n();
const form = reactive<ExamplePayload>({
  name: props.initial?.name ?? "",
  email: props.initial?.email ?? "",
  status: props.initial?.status ?? ExampleStatus.Active,
});
const invalid = ref(false);
function submit() {
  const payload = new ExamplePayloadParam(form);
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
    <h1 class="page-title">
      {{ t(initial ? "portal.editEmployee" : "portal.addEmployee") }}
    </h1>
    <label class="grid min-w-0 gap-2"
      >{{ t("crud.name") }}
      <InputText
        class="min-w-0"
        v-model.trim="form.name"
        name="name"
        required
        maxlength="100"
        :disabled="saving"
      />
    </label>
    <label class="grid min-w-0 gap-2"
      >{{ t("crud.email") }}
      <InputText
        class="min-w-0"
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
        <option v-for="status in ExampleStatus" :key="status" :value="status">
          {{ t("crud." + status) }}
        </option>
      </select>
    </label>
    <p v-if="invalid || failed" role="alert">{{ t(invalid ? "crud.invalid" : "crud.failed") }}</p>
    <div class="flex flex-wrap gap-3">
      <Button type="submit" icon="pi pi-check" :label="t('crud.save')" :loading="saving" />
      <Button
        as="router-link"
        to="/portal/employees"
        severity="secondary"
        :label="t('crud.cancel')"
      />
    </div>
  </form>
</template>
