import { createRouter, createWebHistory } from 'vue-router'
import NotesListView from '../views/NotesListView.vue'
import NoteDetailView from '../views/NoteDetailView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'notesList',
      component: NotesListView
    },
    {
      path: '/note/:id',
      name: 'noteDetail',
      component: NoteDetailView
    }
  ]
})

export default router