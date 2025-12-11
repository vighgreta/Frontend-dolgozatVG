<template>
  <nav class="navbar">
    <ul>
      <li>
        <RouterLink to="/">Kezdőlap</RouterLink>
      </li>
      <li>
        <RouterLink to="/etelek">Ételek</RouterLink>
      </li>
    </ul>
  </nav>
</template>

<script setup>
</script>

<style scoped>
.navbar {
  background: #333;
  padding: 12px;
}

.navbar ul {
  list-style: none;
  display: flex;
  gap: 20px;
}

.navbar a {
  color: #fff;
  text-decoration: none;
  font-weight: bold;
}

.navbar a:hover {
  color: #ffcc00;
}
</style>
