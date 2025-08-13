import AddJob from "@/views/AddJob.vue";
import Edit from "@/views/Edit.vue";
import Error from "@/views/Error.vue";
import Home from "@/views/Home.vue";
import Job from "@/views/Job.vue";
import Jobs from "@/views/Jobs.vue";

import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "Home",
      component: Home,
      type: "navbar",
    },
    {
      path: "/jobs",
      name: "Jobs",
      component: Jobs,
      type: "navbar",
    },
    {
      path: "/jobs/add",
      name: "Add Job",
      component: AddJob,
      type: "navbar",
    },
    {
      path: "/job/:id",
      name: "Job",
      component: Job,
    },
    {
      path: "/edit/:id",
      name: "Edit Job",
      component: Edit,
    },
    {
      path: "/:pathMatch(.*)*", // Standard Vue Router 4 catch-all
      name: "NotFound",
      component: Error,
      props: true, // Pass route params as props to the Error component
    },
  ],
});

export default router;
