// src/store/ticketStore.js
import { reactive, computed } from 'vue';

export const useTicketStore = () => {
  const state = reactive({
    tickets: []
  });

  // Load tickets from localStorage
  const loadTickets = () => {
    const saved = localStorage.getItem('tickets');
    state.tickets = saved ? JSON.parse(saved) : [];
  };

  // Save all tickets to localStorage
  const saveTickets = () => {
    localStorage.setItem('tickets', JSON.stringify(state.tickets));
  };

  // Add or update a ticket
  const saveTicket = (ticket) => {
    const index = state.tickets.findIndex(t => t.id === ticket.id);
    if (index !== -1) {
      state.tickets[index] = ticket; // update
    } else {
      state.tickets.push(ticket); // add new
    }
    saveTickets();
  };

  // Delete a ticket
  const deleteTicket = (id) => {
    state.tickets = state.tickets.filter(t => t.id !== id);
    saveTickets();
  };

  // Edit ticket (optional: you can handle prefill in form)
  const editTicket = (ticket) => {
    // returns ticket for editing in form
    return ticket;
  };

  // Computed statistics
  const totalTickets = computed(() => state.tickets.length);
  const openTickets = computed(() => state.tickets.filter(t => t.status === 'open').length);
  const resolvedTickets = computed(() => state.tickets.filter(t => t.status === 'closed').length);

  return {
    tickets: state.tickets,
    loadTickets,
    saveTicket,
    deleteTicket,
    editTicket,
    totalTickets,
    openTickets,
    resolvedTickets
  };
};
