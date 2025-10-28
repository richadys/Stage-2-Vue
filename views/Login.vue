<template>
  <div class="auth">
   
    <form @submit.prevent="login">
      <input v-model="email" type="email" placeholder="Email" required />
      <input v-model="password" type="password" placeholder="Password" required />
      <button type="submit">Login</button>
    </form>
   
  </div>
</template>

<script>
import Navbar from '../components/Navbar.vue';
import Footer from '../components/Footer.vue';

export default {
  components: { Navbar, Footer },
  data() {
    return { email: '', password: '' };
  },
  methods: {
    login() {
      const storedUser = JSON.parse(localStorage.getItem('mock_user'));
      if (storedUser && storedUser.email === this.email && storedUser.password === this.password) {
        localStorage.setItem('ticketapp_session', 'valid-token');
        this.$router.push('/dashboard');
      } else alert('Invalid credentials');
    }
  }
};
</script>
