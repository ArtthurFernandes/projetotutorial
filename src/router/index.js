import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('../views/Home.vue')
    },
    {
      path: '/filmes',
      name: 'Movies',
      component: () => import('../views/MoviesView.vue')
    },
    {
      path: '/filme/:movieId',
      name: 'MovieDetail',
      component: () => import('../views/MovieDetail.vue'),
      props: true,
    },
    {
      path: '/tv',
      name: 'Tv',
      component: () => import('../views/TvView.vue')
    },
    {
      path: '/tv-show/:tvShowId',
      name: 'TvShowDetail',
      component: () => import('../views/tvShowDetail.vue'),
      props: true,
    }
  ],
})

export default router