<template>
  <div class="stats-card">
    <h3>{{ title }}</h3>
    <p>{{ value }}</p>
  </div>
</template>

<script>
export default {
  name: 'StatsCard',
  props: {
    title: { type: String, required: true },
    value: { type: [String, Number], required: true }
  }
};
</script>

<style scoped>
.stats-card {
  background-color: #1a1a1a;
  color: #fff;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  text-align: center;
  flex: 1 1 200px;
  min-width: 150px;
  transition: transform 0.2s;
}

.stats-card:hover {
  transform: translateY(-4px);
}

.stats-card h3 {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 600;
}

.stats-card p {
  margin: 0.5rem 0 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: #646cff;
}

@media (prefers-color-scheme: light) {
  .stats-card {
    background-color: #f9f9f9;
    color: #213547;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  }

  .stats-card p {
    color: #535bf2;
  }
}
</style>
