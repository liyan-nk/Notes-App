<script setup>
// This defines what data the component expects
defineProps({
  note: {
    type: Object,
    required: true
  }
})

// This defines the events our component can send to its parent
const emit = defineEmits(['delete-note'])

const handleDelete = () => {
  console.log('Delete button clicked in NoteCard! ID:', note.id) // <-- Add this line
  emit('delete-note', note.id)
}
</script>

<template>
  <div class="note-card">
    <p class="note-content">{{ note.content }}</p>
    <div class="card-footer">
      <div class="note-date">{{ note.date }}</div>
      <button @click.prevent="handleDelete" class="delete-btn">🗑️</button>
    </div>
  </div>
</template>

<style scoped>
.note-card {
  background-color: #f9f9f9;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
  cursor: pointer;
  transition: box-shadow 0.2s;
}

.note-card:hover {
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.note-content {
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 12px;
}

.note-date {
  font-size: 0.8em;
  color: #888;
}

.delete-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.2em;
  opacity: 0.5;
  transition: opacity 0.2s;
}

.delete-btn:hover {
  opacity: 1;
}
</style>