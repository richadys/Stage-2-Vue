export default {
  data() {
    return { email: '', password: '', error: null }
  },
  methods: {
    login() {
      this.error = null;
      if (!this.email.includes('@')) {
        this.error = { field: 'email', message: 'Invalid email format' };
        return;
      }
      const storedUser = JSON.parse(localStorage.getItem('mock_user'));
      if (storedUser && storedUser.email === this.email && storedUser.password === this.password) {
        localStorage.setItem('ticketapp_session', JSON.stringify(storedUser));
        this.$router.push('/dashboard');
      } else {
        this.error = { field: 'general', message: 'Invalid credentials' };
      }
    }
  }
}
