<script setup>
import { useRoute, useRouter } from 'vue-router'
import { notes } from '../data/notes.js'

const route = useRoute()
const router = useRouter()

// Get the id from the URL
const noteId = route.params.id

// Find the note with the matching id from our notes data
const note = notes.value.find(n => n.id === noteId)

const goBack = () => {
  router.push('/')
}
</script>

<template>
  <div class="note-detail">
    <button @click="goBack" class="back-button">&lt; Back</button>
    <textarea v-model="note.content" class="note-textarea"></textarea>
  </div>
</template>

<style scoped>
.note-detail {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.note-textarea {
  width: 100%;
  height: 60vh;
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 1em;
  font-family: inherit;
  resize: none;
}

.back-button {
  display: inline-block;
  margin-bottom: 20px;
  padding: 8px 16px;
  border: none;
  background-color: #f0f0f0;
  border-radius: 4px;
  cursor: pointer;
}

.back-button:hover {
  background-color: #e0e0e0;
}
</style>