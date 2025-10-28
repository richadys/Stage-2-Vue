<template>
  <nav class="navbar">
    <router-link to="/" class="logo">NGT360 App</router-link>
    <div class="nav-links">
      <router-link to="/dashboard" v-if="isLoggedIn">Dashboard</router-link>
      <router-link to="/tickets" v-if="isLoggedIn">Tickets</router-link>
      <button v-if="isLoggedIn" type="button" @click="logout">Logout</button>
      <router-link v-else to="/login">Login</router-link>
    </div>
  </nav>
</template>

<script>
export default {
  computed: {
    isLoggedIn() {
      return !!localStorage.getItem('ticketapp_session');
    }
  },
  methods: {
    logout() {
      localStorage.removeItem('ticketapp_session');
      this.$router.push('/');
    }
  }
}
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #1a1a1a;
  color: #fff;
}

.logo {
  font-weight: bold;
  font-size: 1.5rem;
  text-decoration: none;
  color: #646cff;
}

.logo:hover {
  color: #535bf2;
}

.nav-links {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.nav-links a,
.nav-links button {
  color: #fff;
  text-decoration: none;
  background: none;
  border: none;
  font-size: 1rem;
  cursor: pointer;
  transition: color 0.2s;
}

.nav-links a:hover,
.nav-links button:hover {
  color: #646cff;
}

.nav-links button:focus {
  outline: 2px auto #646cff;
}
</style>
