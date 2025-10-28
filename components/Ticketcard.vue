<template>
  <div class="ticket-card">
    <h3>{{ ticket.title }}</h3>
    <p>Status: <span :class="ticket.status">{{ ticket.status }}</span></p>
    <p v-if="ticket.description">{{ ticket.description }}</p>
    <div class="buttons">
      <button @click="$emit('edit', ticket)">Edit</button>
      <button @click="$emit('delete', ticket.id)">Delete</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TicketCard',
  props: {
    ticket: {
      type: Object,
      required: true
    }
  }
}
</script>

<style scoped>
.ticket-card {
  background-color: #1a1a1a;
  color: #fff;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  margin-bottom: 1rem;
  transition: transform 0.2s;
}

.ticket-card:hover {
  transform: translateY(-3px);
}

.ticket-card h3 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
}

.ticket-card p {
  margin: 0.25rem 0;
}

.ticket-card .buttons {
  margin-top: 0.75rem;
  display: flex;
  gap: 0.5rem;
}

.ticket-card button {
  border: none;
  border-radius: 6px;
  padding: 0.4em 0.8em;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
}

.ticket-card button:hover {
  opacity: 0.85;
}

.ticket-card button:first-child {
  background-color: #646cff;
  color: #fff;
}

.ticket-card button:last-child {
  background-color: #ff5c5c;
  color: #fff;
}

/* Ticket status colors */
.open { color: #4caf50; font-weight: 600; }
.in_progress { color: #ff9800; font-weight: 600; }
.closed { color: #9e9e9e; font-weight: 600; }

@media (prefers-color-scheme: light) {
  .ticket-card {
    background-color: #f9f9f9;
    color: #213547;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  }

  .ticket-card button:first-child { background-color: #535bf2; }
  .ticket-card button:last-child { background-color: #ff4c4c; }

  .open { color: #4caf50; }
  .in_progress { color: #ff9800; }
  .closed { color: #757575; }
}
</style>
