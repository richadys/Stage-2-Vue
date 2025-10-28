<template>
  <div class="auth">
  
    <form @submit.prevent="signup">
      <input v-model="email" type="email" placeholder="Email" required />
      <input v-model="password" type="password" placeholder="Password" required />
      <button type="submit">Signup</button>
    </form>
    
  </div>
</template>

<script>
import Navbar from '../components/Navbar.vue';
import Footer from '../components/Footer.vue';

export default {
  components: { Navbar, Footer },
  data() { return { email: '', password: '' }; },
  methods: {
    signup() {
      localStorage.setItem('mock_user', JSON.stringify({ email: this.email, password: this.password }));
      alert('Signup successful! You can now login.');
      this.$router.push('/login');
    }
  }
};
</script>
