<template>
  <div class="dashboard">
   
    <main class="dashboard-content">
      <section class="stats">
        <StatsCard title="Total Tickets" :value="stats.total" />
        <StatsCard title="Open Tickets" :value="stats.open" />
        <StatsCard title="Resolved Tickets" :value="stats.resolved" />
      </section>
      <router-link to="/tickets" class="btn-manage">Manage Tickets</router-link>
    </main>
    
  </div>
</template>

<script>
import Navbar from '../components/Navbar.vue';
import Footer from '../components/Footer.vue';
import StatsCard from '../components/StatsCard.vue';
import { useTicketStore } from '../store/ticketStore';
import { computed, onMounted } from 'vue';

export default {
  components: { Navbar, Footer, StatsCard },
  setup() {
    const store = useTicketStore();
    
    // Load tickets on mount
    onMounted(() => {
      store.loadTickets();
    });

    // Reactive stats
    const stats = computed(() => ({
      total: store.totalTickets,
      open: store.openTickets,
      resolved: store.resolvedTickets
    }));

    return { stats };
  }
}
</script>

<style scoped>
.dashboard-content {
  max-width: 1440px;
  margin: 2rem auto;
  padding: 0 1rem;
}

.stats {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 2rem;
}

.btn-manage {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background-color: #646cff;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 500;
  transition: background-color 0.2s;
}

.btn-manage:hover {
  background-color: #535bf2;
}
</style>
