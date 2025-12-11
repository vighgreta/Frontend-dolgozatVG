<template>
  <div class="foods-container">
    <div class="foods-content">
      <h1 class="page-title">Ételek</h1>
      <p class="page-subtitle">Válassz a hagyományos magyar ételek közül</p>
      
      <div class="recipe-grid">
        <div
          v-for="recipe in recipes"
          :key="recipe.id"
          class="recipe-card"
        >
          <div class="recipe-image">
            <img :src="recipe.image" :alt="recipe.name" />
          </div>
          <div class="recipe-content">
            <h3 class="recipe-name">{{ recipe.name }}</h3>
            <button @click="viewRecipe(recipe.id)" class="details-btn">
              Részletek
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const recipes = ref([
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
]);

const viewRecipe = (id) => {
  router.push({ name: 'receipt', params: { id } });
};
</script>

<style scoped>
.foods-container {
  min-height: calc(100vh - 80px);
  background: linear-gradient(135deg, #fff5f5 0%, #ffe4e1 100%);
  padding: 3rem 2rem;
}

.foods-content {
  max-width: 1200px;
  margin: 0 auto;
}

.page-title {
  font-size: 3rem;
  color: #1f2937;
  text-align: center;
  margin-bottom: 1rem;
}

.page-subtitle {
  font-size: 1.2rem;
  color: #6b7280;
  text-align: center;
  margin-bottom: 3rem;
}

.recipe-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
}

.recipe-card {
  background: white;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
}

.recipe-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
}

.recipe-image {
  height: 200px;
  overflow: hidden;
}

.recipe-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.recipe-card:hover .recipe-image img {
  transform: scale(1.1);
}

.recipe-content {
  padding: 1.5rem;
}

.recipe-name {
  font-size: 1.5rem;
  color: #1f2937;
  margin-bottom: 1rem;
}

.details-btn {
  width: 100%;
  background: #dc2626;
  color: white;
  border: none;
  padding: 0.75rem;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s ease;
}

.details-btn:hover {
  background: #b91c1c;
}
</style>