require('dotenv').config();

const express = require('express');
const cors = require('cors');
// FIXED: Destructured createClient correctly
const { createClient } = require('@supabase/supabase-js'); 

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json()); 
app.use(express.static('public'));


const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);


app.get('/test', (req, res) => {
  res.send("Server is working 🚀");
});

// =======================
// 1. SUPABASE READ
// =======================
app.get('/fitness', async (req, res) => {
  const { data, error } = await supabase
    .from('fitness')
    .select('*')
    .order('id', { ascending: false });

  if (error) return res.status(500).json(error);

  res.json(data || []);
});

// =======================
// 2. SUPABASE WRITE
// =======================
app.post('/fitness', async (req, res) => {
  const workout = {
    workout_type: req.body.workout_type,
    date: req.body.date,
    Time_start: req.body.Time_start,
    Time_end: req.body.Time_end,
    Calories: Number(req.body.Calories)
  };

  const { data, error } = await supabase
    .from('fitness')
    .insert([workout])
    .select();

  if (error) return res.status(500).json(error);

  res.json(data);
});

// =======================
// 3. EXTERNAL API #1 (MEAL DB)
// =======================
app.get('/api/meals/:name', async (req, res) => {
  try {
    const mealName = req.params.name;
    // Using global fetch built into Node 18+
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${mealName}`
    );
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("MealDB error:", err);
    res.status(500).send("Meal API failed");
  }
});

// =======================
// 4. EXTERNAL API #2 (FOODISH)
// =======================
app.get('/api/random-food-image', async (req, res) => {
  try {
    const response = await fetch('https://foodish-api.com/api/');
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("Foodish error:", err);
    res.status(500).send("Foodish API failed");
  }
});

// =======================
// START SERVER
// =======================
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});