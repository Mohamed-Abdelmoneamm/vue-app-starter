import { createRouter, createWebHistory } from "vue-router";
import progress from "nprogress";
import { routes } from "./routes";
import { authGuard } from "./guards";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: (_to, _from, saved) => saved ?? { top: 0 },
});

progress.configure({ showSpinner: false });
router.beforeEach(() => {
  progress.start();
});
router.beforeEach(authGuard);
router.afterEach(() => {
  progress.done();
});
router.onError(() => {
  progress.done();
});

export default router;
