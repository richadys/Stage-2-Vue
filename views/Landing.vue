<template>
  <div class="landing">
   
    <section class="hero">
      <h1>Welcome to NGT360 APP</h1>
      <p>Your complete 360° ticket management experience.</p>
      <router-link to="/signup" class="btn">Get Started</router-link>
      <router-link to="/login" class="btn">Login</router-link>

      <!-- Hero wave SVG -->
      <svg viewBox="0 0 1440 150">
        <path fill="#6C63FF" d="M0,50 C480,150 960,0 1440,50 L1440,150 L0,150 Z"></path>
      </svg>
      <div class="circle"></div>
    </section>
   
  </div>
</template>

<script>
import Navbar from '../components/Navbar.vue';
import Footer from '../components/Footer.vue';

export default {
  components: { Navbar, Footer }
};
</script>

<style scoped>
.hero {
  position: relative;
  text-align: center;
  padding: 80px 20px;
  background: #f0f0f0;
}
.hero h1 { font-size: 3em; color: #333; }
.hero p { font-size: 1.2em; margin: 10px 0; }
.hero .btn { margin: 5px; padding: 10px 20px; background: #6C63FF; color: white; text-decoration: none; border-radius: 5px; }
.hero svg { display: block; width: 100%; height: 100px; position: absolute; bottom: 0; left: 0; }
.circle { width: 80px; height: 80px; background: #FF6584; border-radius: 50%; position: absolute; top: 50px; right: 50px; opacity: 0.5; }
</style>
