<template>
  <div class="tickets-page">
  
    <TicketForm @save="saveTicket" />
    <div class="tickets-list">
      <TicketCard v-for="ticket in tickets" :key="ticket.id" :ticket="ticket" @edit="editTicket" @delete="deleteTicket"/>
    </div>
   
  </div>
</template>

<script>
import Navbar from '../components/Navbar.vue';
import Footer from '../components/Footer.vue';
import TicketForm from '../components/Ticketform.vue';
import TicketCard from '../components/Ticketcard.vue';
import { useTicketStore } from '../store/ticketStore';
import { onMounted } from 'vue';

export default {
  components: { Navbar, Footer, TicketForm, TicketCard },
  setup() {
    const store = useTicketStore();
    onMounted(() => store.loadTickets());

    const saveTicket = (ticket) => store.saveTicket(ticket);
    const editTicket = (ticket) => store.editTicket(ticket);
    const deleteTicket = (id) => store.deleteTicket(id);

    return { tickets: store.tickets, saveTicket, editTicket, deleteTicket };
  }
};
</script>
