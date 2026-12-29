<script setup lang="ts">
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useToast } from "primevue/usetoast";
import Button from "primevue/button";
import InputText from "primevue/inputtext";
import StarterWaves from "@shared/components/StarterWaves.vue";
import { useProfile } from "@/stores/profile";

const profile = useProfile();
const { t } = useI18n();
const toast = useToast();
const name = ref(profile.name);
const title = ref(profile.title);
const email = ref(profile.email);
const invalid = ref(false);
const changed = computed(
  () =>
    name.value !== profile.name || title.value !== profile.title || email.value !== profile.email,
);

function discard() {
  name.value = profile.name;
  title.value = profile.title;
  email.value = profile.email;
  invalid.value = false;
}

function save() {
  if (!changed.value) return;
  invalid.value = !profile.save(name.value, title.value, email.value);
  if (!invalid.value) {
    discard();
    toast.add({ severity: "success", summary: t("portal.saved"), life: 2200 });
  }
}
</script>

<template>
  <section class="panel profile-panel">
    <header class="identity">
      <StarterWaves class="cover" />
      <span class="initials" aria-hidden="true">{{ profile.initials }}</span>
      <div class="min-w-0 wrap-anywhere">
        <h1 class="page-title">
          <bdi>{{ profile.name }}</bdi>
        </h1>
        <p v-if="profile.title" class="mt-1 text-muted">
          <bdi>{{ profile.title }}</bdi>
        </p>
        <p class="mt-2 flex items-center gap-2 text-sm text-muted">
          <i class="pi pi-envelope" aria-hidden="true"></i>
          <bdi>{{ profile.email }}</bdi>
        </p>
      </div>
    </header>
    <form @submit.prevent="save" @input="invalid = false">
      <h2 class="section-title">{{ t("portal.personalDetails") }}</h2>
      <p class="mt-2 text-sm leading-relaxed text-muted">{{ t("portal.profileHint") }}</p>
      <div class="fields">
        <label
          >{{ t("portal.displayName") }}
          <InputText name="name" v-model="name" autocomplete="name" required maxlength="80" />
        </label>
        <label
          >{{ t("portal.job") }}
          <InputText
            name="title"
            v-model="title"
            autocomplete="organization-title"
            maxlength="80"
          />
        </label>
        <label
          >{{ t("portal.email") }}
          <InputText
            name="email"
            v-model="email"
            autocomplete="email"
            type="email"
            dir="ltr"
            required
            maxlength="254"
          />
        </label>
      </div>
      <p v-if="invalid" role="alert" class="mt-4 text-sm text-[var(--danger)]">
        {{ t("crud.invalid") }}
      </p>
      <footer>
        <span class="me-auto text-sm text-muted" role="status">{{
          changed ? t("portal.unsaved") : ""
        }}</span>
        <Button
          type="button"
          severity="secondary"
          outlined
          :disabled="!changed"
          :label="t('portal.discard')"
          @click="discard"
        />
        <Button
          type="submit"
          icon="pi pi-check"
          :disabled="!changed"
          :label="t('portal.saveProfile')"
        />
      </footer>
    </form>
  </section>
</template>

<style scoped lang="scss">
.profile-panel {
  container-type: inline-size;
  overflow: hidden;
}
.identity {
  position: relative;
  overflow: clip;
  isolation: isolate;
  display: flex;
  align-items: center;
  gap: var(--panel-padding);
  padding: clamp(2rem, 4vw, 4rem) var(--panel-padding);
  background: linear-gradient(115deg, var(--surface), var(--soft));
  border-bottom: 1px solid var(--line);
  .cover {
    --motion: paused;
    width: 67%;
    height: 135%;
    inset-inline-start: 40%;
    inset-block-start: -20%;
    mask-image: linear-gradient(90deg, transparent 5%, black 64%);
  }
}
.initials {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: clamp(4rem, 10cqi, 6.5rem);
  aspect-ratio: 1;
  font-size: clamp(1.3rem, 3.5cqi, 2.1rem);
  font-weight: 650;
  background: var(--soft);
  border: 1px solid color-mix(in srgb, var(--accent) 35%, transparent);
  box-shadow: 0 0 0 5px var(--surface);
  border-radius: 50%;
  color: var(--accent);
}
form {
  padding: var(--panel-padding);
}
.fields {
  display: grid;
  gap: 1.4rem;
  margin-block: 2rem;
  label {
    display: grid;
    gap: 0.55rem;
    font-weight: 550;
    font-size: 0.9rem;
    min-width: 0;
  }
  input {
    min-width: 0;
    font-weight: 400;
  }
}
footer {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: flex-end;
  border-block-start: 1px solid var(--line);
  gap: 0.75rem;
  padding-block-start: 1.5rem;
}
@container (min-width: 52rem) {
  .fields {
    grid-template-columns: 1fr 0.9fr 1.1fr;
  }
}
@container (max-width: 32rem) {
  .identity {
    align-items: start;
    flex-direction: column;
    .cover {
      inset-block-start: -34%;
      height: 90%;
    }
  }
  footer {
    span {
      width: 100%;
    }
    span:empty {
      display: none;
    }
    button {
      flex: 1 0 auto;
    }
  }
}
</style>
