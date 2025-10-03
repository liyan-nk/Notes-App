import { ref } from 'vue'

export const notes = ref([
  {
    id: 'id1',
    content: 'This is my first note! Vue is awesome.',
    date: '2025-10-03'
  },
  {
    id: 'id2',
    content: 'Remember to buy milk tomorrow. Also, need to finish the vibe coding project. It is going to be a very long note to test the ellipsis feature.',
    date: '2025-10-02'
  },
  {
    id: 'id3',
    content: 'A third note for good measure.',
    date: '2025-09-28'
  }
])