<script setup>
import { useRouter } from 'vue-router'
import NoteCard from '../components/NoteCard.vue'
import { notes } from '../data/notes.js'

const router = useRouter()

const addNewNote = () => {
  // Create a unique ID based on the current timestamp
  const newNoteId = 'id' + Date.now()

  // Create the new note object
  const newNote = {
    id: newNoteId,
    content: '', // Start with blank content
    date: new Date().toLocaleDateString('en-CA') // YYYY-MM-DD format
  }

  // Add the new note to the beginning of our array
  notes.value.unshift(newNote)

  // Navigate to the editor for the new note
  router.push(`/note/${newNoteId}`)
}

const deleteNote = (idToDelete) => {
  console.log('Delete event received in NotesListView! ID:', idToDelete) // <-- Add this line
  notes.value = notes.value.filter(note => note.id !== idToDelete)
}
</script>

<template>
  <div class="notes-list">
    <div class="list-header">
      <h1>All Notes</h1>
      <button @click="addNewNote" class="new-note-btn">+</button>
    </div>
    <RouterLink 
  v-for="note in notes"
  :key="note.id"
  :to="`/note/${note.id}`"
  class="note-link"
>
  <NoteCard 
    :note="note"
    @delete-note="deleteNote(note.id)"
  />
</RouterLink>
  </div>
</template>

<style scoped>
.notes-list {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.new-note-btn {
  background-color: #42b883;
  color: white;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  font-size: 24px;
  cursor: pointer;
  line-height: 40px;
}

.note-link {
  text-decoration: none;
  color: inherit;
}
</style>