<template>
  <form class="ticket-form" @submit.prevent="submit">
    <label>
      Title *
      <input v-model="form.title" type="text" placeholder="Title" required />
    </label>

    <label>
      Status *
      <select v-model="form.status" required>
        <option value="" disabled>Select Status</option>
        <option value="open">Open</option>
        <option value="in_progress">In Progress</option>
        <option value="closed">Closed</option>
      </select>
    </label>

    <label>
      Description
      <textarea v-model="form.description" placeholder="Description (optional)"></textarea>
    </label>

    <button type="submit">{{ ticket.id ? 'Update' : 'Create' }} Ticket</button>
  </form>
</template>

<script>
export default {
  name: 'TicketForm',
  props: {
    ticket: { type: Object, default: () => ({}) }
  },
  data() {
    return {
      form: { title: '', status: '', description: '' }
    };
  },
  mounted() {
    if (this.ticket.id) this.form = { ...this.ticket };
  },
  methods: {
    submit() {
      // Validation
      if (!this.form.title.trim() || !this.form.status) {
        return alert('Title and status are required!');
      }

      if (!['open', 'in_progress', 'closed'].includes(this.form.status)) {
        return alert('Invalid status selected!');
      }

      this.$emit('save', { ...this.form, id: this.ticket.id || Date.now() });
      this.form = { title: '', status: '', description: '' };
    }
  }
}
</script>

<style scoped>
.ticket-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background-color: #1a1a1a;
  padding: 1.5rem;
  border-radius: 12px;
  max-width: 500px;
  margin: 0 auto 2rem;
  color: #fff;
}

.ticket-form label {
  display: flex;
  flex-direction: column;
  font-weight: 500;
}

.ticket-form input,
.ticket-form select,
.ticket-form textarea {
  padding: 0.5rem;
  margin-top: 0.25rem;
  border-radius: 6px;
  border: 1px solid #444;
  background-color: #242424;
  color: #fff;
}

.ticket-form textarea {
  resize: vertical;
  min-height: 80px;
}

.ticket-form button {
  padding: 0.6em 1.2em;
  border: none;
  border-radius: 8px;
  background-color: #646cff;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;
}

.ticket-form button:hover {
  opacity: 0.85;
}

@media (prefers-color-scheme: light) {
  .ticket-form {
    background-color: #f9f9f9;
    color: #213547;
  }

  .ticket-form input,
  .ticket-form select,
  .ticket-form textarea {
    background-color: #fff;
    border: 1px solid #ccc;
    color: #213547;
  }

  .ticket-form button {
    background-color: #535bf2;
  }
}
</style>
