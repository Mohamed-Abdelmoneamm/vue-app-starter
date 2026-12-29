<script setup lang="ts">
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter, useRoute } from "vue-router";
import Button from "primevue/button";
import InputText from "primevue/inputtext";
import { useSession, demoLogin } from "@/stores/session";
import { returnPath } from "@/router/guards";
import StarterLayout from "@shared/components/StarterLayout.vue";

const { t } = useI18n();
const router = useRouter();
const route = useRoute();
const session = useSession();
const email = ref(demoLogin.email);
const password = ref(demoLogin.password);
const show = ref(false);
const invalid = ref(false);

function fillDemo() {
  email.value = demoLogin.email;
  password.value = demoLogin.password;
  invalid.value = false;
  show.value = false;
}
async function submit() {
  invalid.value = !session.login(email.value, password.value);
  if (!invalid.value) await router.replace(returnPath(router, route.query.redirect));
}
</script>

<template>
  <StarterLayout>
    <section class="panel sign-in">
      <h1 class="page-title">{{ t("portal.login") }}</h1>
      <p class="mt-2 text-muted">{{ t("portal.loginDescription") }}</p>
      <form @submit.prevent="submit" @input="invalid = false">
        <div>
          <label for="login-email">{{ t("portal.email") }}</label>
          <div class="input-wrap" dir="ltr">
            <i class="pi pi-envelope" aria-hidden="true"></i>
            <InputText
              id="login-email"
              v-model.trim="email"
              autocomplete="username"
              type="email"
              :invalid="invalid"
              :aria-describedby="invalid ? 'login-error' : undefined"
              required
            />
          </div>
        </div>
        <div>
          <label for="login-password">{{ t("portal.password") }}</label>
          <div class="input-wrap" dir="ltr">
            <i class="pi pi-lock" aria-hidden="true"></i>
            <InputText
              id="login-password"
              v-model="password"
              autocomplete="current-password"
              :type="show ? 'text' : 'password'"
              :invalid="invalid"
              :aria-describedby="invalid ? 'login-error' : undefined"
              required
            />
            <button
              type="button"
              class="icon-btn"
              :aria-label="t(show ? 'portal.hide' : 'portal.show')"
              @click="show = !show"
            >
              <i :class="['pi', show ? 'pi-eye-slash' : 'pi-eye']" aria-hidden="true"></i>
            </button>
          </div>
        </div>
        <p
          v-if="invalid"
          id="login-error"
          role="alert"
          class="text-sm text-red-700 dark:text-red-300"
        >
          {{ t("portal.invalid") }}
        </p>
        <Button type="submit" class="submit">
          {{ t("portal.login") }}
          <i class="pi pi-arrow-right rtl:rotate-180" aria-hidden="true"></i>
        </Button>
        <div class="demo">
          <i class="pi pi-info-circle" aria-hidden="true"></i>
          <p>
            {{ t("portal.demo") }}
            <button type="button" @click="fillDemo">{{ t("portal.fill") }}</button>
          </p>
        </div>
      </form>
    </section>
  </StarterLayout>
</template>

<style scoped lang="scss">
.sign-in {
  width: min(100%, 28rem);
  margin: clamp(2rem, 10vh, 7rem) auto;
  padding: var(--panel-padding);
}
form {
  margin-block-start: 2.15rem;
  display: grid;
  gap: 1.35rem;
}
label {
  display: block;
  font-size: 0.9rem;
  font-weight: 600;
  margin-block-end: 0.5rem;
}
.input-wrap {
  position: relative;
  display: flex;
  align-items: center;
  > i {
    position: absolute;
    left: 1rem;
    color: var(--muted);
    pointer-events: none;
  }
  input {
    width: 100%;
    min-width: 0;
    padding: 0.8rem 2.85rem;
    border-radius: var(--radius);
    background: var(--code);
    color: var(--ink);
    &:not(:focus, :hover, .p-invalid) {
      border-color: var(--field-line);
    }
  }
  button {
    position: absolute;
    right: 0.3rem;
  }
}
.submit {
  border-radius: var(--radius);
  min-height: 3.25rem;
  margin-top: 0.35rem;
  gap: 0.8rem;
  font-weight: 600;
}
.demo {
  display: flex;
  align-items: baseline;
  gap: 0.7rem;
  font-size: 0.84rem;
  color: var(--muted);
  line-height: 1.7;
  i {
    color: var(--accent);
    align-self: flex-start;
    margin-top: 0.2rem;
  }
  button {
    font-weight: 600;
    color: var(--accent);
    text-decoration: underline;
    text-underline-offset: 3px;
  }
}
@media (max-width: 780px) {
  form {
    gap: 1rem;
    margin-block-start: 1.5rem;
  }
}
</style>
