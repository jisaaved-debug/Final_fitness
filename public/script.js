let chart;

// =======================
// LOAD WORKOUTS (GET /fitness)
// =======================
async function loadWorkouts() {
  try {
    const res = await fetch('/fitness');
    const data = await res.json();

    const list = document.getElementById('workoutList');
    if (!list) return;
    list.innerHTML = '';

    let labels = [];
    let calories = [];

    if (data && data.length > 0) {
      data.forEach(item => {
        list.innerHTML += `
          <div class="card">
            <h3>${item.workout_type}</h3>
            <p>Date: ${item.date}</p>
            <p>Start: ${item.Time_start}</p>
            <p>End: ${item.Time_end}</p>
            <p>Calories: ${item.Calories}</p>
          </div>
        `;

        labels.push(item.workout_type);
        calories.push(Number(item.Calories));
      });
    }

    createChart(labels, calories);

  } catch (err) {
    console.error("Error loading workouts:", err);
  }
}

// =======================
// ADD WORKOUT (POST /fitness)
// =======================
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('workoutForm');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const workout = {
        workout_type: document.getElementById('workout_type').value,
        date: document.getElementById('date').value,
        Time_start: document.getElementById('start').value,
        Time_end: document.getElementById('end').value,
        Calories: document.getElementById('calories').value
      };

      try {
        await fetch('/fitness', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(workout)
        });

        form.reset();
        loadWorkouts();

      } catch (err) {
        console.error("Error adding workout:", err);
      }
    });
  }

  const mealBtn = document.getElementById('mealBtn');
  const foodBtn = document.getElementById('foodBtn');

  if (mealBtn) mealBtn.addEventListener('click', loadMeal);
  if (foodBtn) foodBtn.addEventListener('click', loadFoodImage);

  loadWorkouts();
});

// =======================
// CHART.JS 📊
// =======================
function createChart(labels, calories) {
  const ctx = document.getElementById('chart');

  if (!ctx) return;

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Calories Burned',
        data: calories
      }]
    }
  });
}

// =======================
// 1. MEALDB API 🍝
// =======================
async function loadMeal() {
  try {
    const inputEl = document.getElementById('mealInput');
    const input = inputEl ? inputEl.value || "chicken" : "chicken";

    const res = await fetch(`/api/meals/${input}`);
    const data = await res.json();

    const box = document.getElementById('mealBox');
    if (!box) return;

    if (!data.meals) {
      box.innerHTML = "<p>No meals found</p>";
      return;
    }

    const meal = data.meals[0];

    box.innerHTML = `
      <div class="card">
        <h3>${meal.strMeal}</h3>
        <img src="${meal.strMealThumb}" width="200"/>
        <p>${meal.strInstructions.substring(0, 200)}...</p>
      </div>
    `;

  } catch (err) {
    console.error("Meal error:", err);
  }
}

// =======================
// 2. FOODISH API 🍕
// =======================
async function loadFoodImage() {
  try {
    const res = await fetch('/api/random-food-image');
    const data = await res.json();

    const box = document.getElementById('foodData');
    if (!box) return;

    box.innerHTML = `
      <div class="card">
        <img src="${data.image}" width="250"/>
        <p>Random Food Image 🍔</p>
      </div>
    `;

  } catch (err) {
    console.error("Foodish error:", err);
  }
}
