import { createRouter, createWebHistory } from 'vue-router'
import App from '@/App.vue'
import PassMenager from '@/pages/PassMenager.vue'
import SamplePage from '@/pages/SamplePage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      redirect: '/passmenager',
      children: [
        {
          path: '/passmenager',
          name: 'passmenager',
          component: PassMenager,
          meta: {
            title: 'Менеджер паролей',
            description: 'Страница менеджера паролей',
          },
        },
        {
          path: '/samplepage',
          name: 'samplepage',
          component: SamplePage,
          meta: {
            title: 'Шаблон страницы профиля',
            description: 'Страница профиля',
          },
        },
      ],
    },
  ],
})

export default router
