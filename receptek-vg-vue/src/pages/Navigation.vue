<template>
  <nav class="navbar">
    <div class="nav-container">
      <div class="nav-brand">
        <svg class="chef-icon" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.5 1.5c-1.3 0-2.5.5-3.5 1.3C8 2.5 6.8 2 5.5 2 3 2 1 4 1 6.5c0 1.3.6 2.5 1.5 3.3V19c0 1.7 1.3 3 3 3h13c1.7 0 3-1.3 3-3V9.8c.9-.8 1.5-2 1.5-3.3C23 4 21 2 18.5 2c-1.3 0-2.5.5-3.5 1.3-1-0.8-2.2-1.3-3.5-1.3z"/>
        </svg>
        <span class="brand-text">Magyar Receptek</span>
      </div>
      <ul class="nav-menu">
        <li>
          <router-link to="/" class="nav-link">Kezdőlap</router-link>
        </li>
        <li>
          <router-link to="/foods" class="nav-link">Ételek</router-link>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script setup>
</script>

<style scoped>
.navbar {
  background: linear-gradient(135deg, #dc2626 0%, #ef4444 100%);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: white;
}

.chef-icon {
  width: 2rem;
  height: 2rem;
}

.brand-text {
  font-size: 1.5rem;
  font-weight: bold;
}

.nav-menu {
  display: flex;
  list-style: none;
  gap: 2rem;
}

.nav-link {
  color: white;
  text-decoration: none;
  font-size: 1.1rem;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  transition: all 0.3s ease;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.2);
}

.nav-link.router-link-active {
  background: rgba(255, 255, 255, 0.3);
}
</style>