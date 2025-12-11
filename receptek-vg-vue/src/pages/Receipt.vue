<template>
  <div class="receipt-container">
    <div v-if="recipe" class="receipt-content">
      <div class="receipt-header">
        <img :src="recipe.image" :alt="recipe.name" class="receipt-hero-image" />
        <div class="header-overlay">
          <h1 class="recipe-title">{{ recipe.name }}</h1>
        </div>
      </div>

      <div class="receipt-body">
        <div class="recipe-meta">
          <div class="meta-item">
            <svg class="meta-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" stroke-width="2"/>
              <path stroke-width="2" d="M12 6v6l4 2"/>
            </svg>
            <span>{{ recipe.time }}</span>
          </div>
          <div class="meta-item">
            <svg class="meta-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-width="2" d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4" stroke-width="2"/>
            </svg>
            <span>{{ recipe.servings }} adag</span>
          </div>
          <div class="meta-item">
            <span class="difficulty-badge">{{ recipe.difficulty }}</span>
          </div>
        </div>

        <p class="recipe-description">{{ recipe.description }}</p>

        <div class="recipe-section">
          <h2 class="section-title">Hozzávalók</h2>
          <ul class="ingredients-list">
            <li v-for="(ingredient, index) in recipe.ingredients" :key="index">
              {{ ingredient }}
            </li>
          </ul>
        </div>

        <div class="recipe-section">
          <h2 class="section-title">Elkészítés</h2>
          <ol class="instructions-list">
            <li v-for="(instruction, index) in recipe.instructions" :key="index">
              {{ instruction }}
            </li>
          </ol>
        </div>

        <button @click="goBack" class="back-btn">
          Vissza az ételekhez
        </button>
      </div>
    </div>

    <div v-else class="not-found">
      <h2>Recept nem található</h2>
      <button @click="goBack" class="back-btn">Vissza</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();

const recipe = ref(null);

const recipes = [
  {
    id: 1,
    name: "Csirkepaprikás",
    image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=400&h=300&fit=crop",
    time: "45 perc",
    servings: 4,
    difficulty: "Közepes",
    description: "Hagyományos magyar csirkepaprikás nokedlivel, gazdag, fűszeres szósszal.",
    ingredients: ["1 kg csirke", "2 fej hagyma", "2 ek pirospaprika", "200 ml tejföl", "só, bors"],
    instructions: ["Hagymát megpirítjuk", "Csirkét hozzáadjuk", "Paprikával fűszerezzük", "Puhára főzzük", "Tejföllel simítjuk"]
  },
  {
    id: 2,
    name: "Gulyásleves",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    time: "120 perc",
    servings: 6,
    difficulty: "Könnyű",
    description: "Magyarország nemzeti étele, gazdag marhahúsból és zöldségekből főzött leves.",
    ingredients: ["800 g marhahús", "3 burgonya", "2 sárgarépa", "1 fej hagyma", "2 ek pirospaprika"],
    instructions: ["Húst felkockázzuk", "Hagymát megpirítjuk", "Húst hozzáadjuk", "Paprikával fűszerezzük", "Zöldségeket hozzáadjuk és főzzük"]
  },
  {
    id: 3,
    name: "Lángos",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop",
    time: "30 perc",
    servings: 4,
    difficulty: "Könnyű",
    description: "Ropogós, puha olajban sült tészta fokhagymával és tejföllel, vagy sajttal.",
    ingredients: ["500 g liszt", "250 ml tej", "20 g élesztő", "1 tk cukor", "só, olaj"],
    instructions: ["Élesztőt felfuttatjuk", "Tésztát dagasztjuk", "Kelesztjük", "Lángosokat formázunk", "Olajban kisütjük"]
  },
  {
    id: 4,
    name: "Somlói galuska",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop",
    time: "60 perc",
    servings: 6,
    difficulty: "Nehéz",
    description: "Háromféle piskóta tejszínhabbal, csokoládéval és dióval készült desszert.",
    ingredients: ["3 tojás", "100 g cukor", "100 g liszt", "200 ml tejszín", "100 g csokoládé"],
    instructions: ["Piskótákat sütünk", "Kockákra vágjuk", "Rétegezzük", "Habbal és csokival díszítjük", "Hűtjük"]
  },
  {
    id: 5,
    name: "Bécsi szelet",
    image: "https://images.unsplash.com/photo-1558030006-450675393462?w=400&h=300&fit=crop",
    time: "25 perc",
    servings: 4,
    difficulty: "Közepes",
    description: "Ropogós paníros sertésszelet citrommal és petrezselyemmel tálalva.",
    ingredients: ["4 db sertésszelet", "100 g zsemlemorzsa", "2 tojás", "50 g liszt", "só, bors"],
    instructions: ["Szeletet kiklopfoljuk", "Lisztbe, tojásba, zsemlemorzsába forgatjuk", "Olajban kisütjük", "Citrommal tálaljuk"]
  },
  {
    id: 6,
    name: "Palócleves",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop",
    time: "50 perc",
    servings: 5,
    difficulty: "Közepes",
    description: "Bárányból vagy sertésből készült zöldbabos, tejfölös leves.",
    ingredients: ["500 g hús", "300 g zöldbab", "2 burgonya", "200 ml tejföl", "kapor"],
    instructions: ["Húst megfőzzük", "Zöldbabot hozzáadjuk", "Burgonyát belefőzzük", "Tejföllel besűrítjük", "Kaporral ízesítjük"]
  },
  {
    id: 7,
    name: "Rákóczi túrós",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop",
    time: "70 perc",
    servings: 8,
    difficulty: "Közepes",
    description: "Baracklekvárral és habcsókkal díszített klasszikus túrós sütemény.",
    ingredients: ["500 g túró", "150 g cukor", "4 tojás", "200 g liszt", "baracklekvár"],
    instructions: ["Tésztát elkészítjük", "Lekvárral megkenjük", "Túrós krémet ráöntjük", "Habcsókot rátesszük", "Megsütjük"]
  },
  {
    id: 8,
    name: "Pörkölt",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop",
    time: "90 perc",
    servings: 6,
    difficulty: "Könnyű",
    description: "Sertés-, marha- vagy csirkehúsból készült paprikás, hagymás főétel.",
    ingredients: ["1 kg hús", "3 fej hagyma", "3 ek pirospaprika", "1 paradicsom", "só, bors"],
    instructions: ["Hagymát üvegesre pároljuk", "Húst hozzáadjuk", "Paprikával fűszerezzük", "Puhára pároljuk", "Paradicsommal ízesítjük"]
  },
  {
    id: 9,
    name: "Töltött káposzta",
    image: "https://images.unsplash.com/photo-1600459109479-1e49ba5e5a9f?w=400&h=300&fit=crop",
    time: "150 perc",
    servings: 8,
    difficulty: "Nehéz",
    description: "Savanyú káposztába tekert darált húsos rizses töltelék, tejföllel tálalva.",
    ingredients: ["1 kg savanyú káposzta", "500 g darált hús", "150 g rizs", "2 tojás", "pirospaprika"],
    instructions: ["Káposztaleveleket előkészítjük", "Tölteléket elkészítjük", "Leveleket megtöltjük", "Rétegezzük a fazékban", "Hosszan főzzük"]
  },
  {
    id: 10,
    name: "Túrógombóc",
    image: "https://images.unsplash.com/photo-1519915212116-7cfef71f1d3e?w=400&h=300&fit=crop",
    time: "40 perc",
    servings: 4,
    difficulty: "Könnyű",
    description: "Édes túróból formázott gombócok tejföllel, porcukorral és kakaóval.",
    ingredients: ["500 g túró", "2 tojás", "100 g búzadara", "1 csomag vaníliás cukor", "200 ml tejföl"],
    instructions: ["Túrót átnyomjuk", "Darát hozzákeverjük", "Gombócokat formázunk", "Forrásban lévő vízben főzzük", "Tejföllel és cukorral tálaljuk"]
  }
];

onMounted(() => {
  const id = parseInt(route.params.id);
  recipe.value = recipes.find(r => r.id === id);
});

const goBack = () => {
  router.push('/foods');
};
</script>

<style scoped>
.receipt-container {
  min-height: calc(100vh - 80px);
  background: linear-gradient(135deg, #fff5f5 0%, #ffe4e1 100%);
}

.receipt-content {
  max-width: 900px;
  margin: 0 auto;
  background: white;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.receipt-header {
  position: relative;
  height: 400px;
  overflow: hidden;
}

.receipt-hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.header-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
  padding: 2rem;
}

.recipe-title {
  color: white;
  font-size: 3rem;
  margin: 0;
}

.receipt-body {
  padding: 2rem;
}

.recipe-meta {
  display: flex;
  gap: 2rem;
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 2px solid #f3f4f6;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #6b7280;
}

.meta-icon {
  width: 1.5rem;
  height: 1.5rem;
}

.difficulty-badge {
  background: #fee2e2;
  color: #dc2626;
  padding: 0.5rem 1rem;
  border-radius: 1rem;
  font-weight: 600;
}

.recipe-description {
  font-size: 1.2rem;
  color: #4b5563;
  line-height: 1.8;
  margin-bottom: 2rem;
}

.recipe-section {
  margin-bottom: 2rem;
}

.section-title {
  font-size: 2rem;
  color: #1f2937;
  margin-bottom: 1rem;
}   

</style>