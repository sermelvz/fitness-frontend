const API_URL = "https://fitness-api.onrender.com"; // backend API base

function getToken() {
    return localStorage.getItem("token");
}

function authHeaders() {
    return {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${getToken()}`
    };
}

// --- AUTH ---
async function register(user) {
    const res = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user)
    });
    return await res.json();
}

async function login(credentials) {
    const res = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials)
    });
    const data = await res.json();
    if (data.token) {
        localStorage.setItem("token", data.token);
    }
    return data;
}

async function logout() {
    localStorage.removeItem("token");
}

// --- PROFILE ---
async function getProfile() {
    const res = await fetch(`${API_URL}/api/profile`, { headers: authHeaders() });
    return await res.json();
}

async function updateProfile(profile) {
    const res = await fetch(`${API_URL}/api/profile`, {
        method: "PUT",
        headers: authHeaders(),
        body: JSON.stringify(profile)
    });
    return await res.json();
}

// --- WORKOUTS ---
async function getWorkouts() {
    const res = await fetch(`${API_URL}/api/workout`, { headers: authHeaders() });
    return await res.json();
}

async function addWorkout(workout) {
    const res = await fetch(`${API_URL}/api/workout`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify(workout)
    });
    return await res.json();
}

// --- NUTRITION ---
async function getFoodEntries() {
    const res = await fetch(`${API_URL}/api/nutrition`, { headers: authHeaders() });
    return await res.json();
}

async function addFoodEntry(food) {
    const res = await fetch(`${API_URL}/api/nutrition`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify(food)
    });
    return await res.json();
}

// --- CUSTOM EXERCISES ---
async function getCustomExercises() {
    const res = await fetch(`${API_URL}/api/customexercise`, { headers: authHeaders() });
    return await res.json();
}

async function addCustomExercise(exercise) {
    const res = await fetch(`${API_URL}/api/customexercise`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify(exercise)
    });
    return await res.json();
}

// --- PROGRESS ---
async function getProgress() {
    const res = await fetch(`${API_URL}/api/progress`, { headers: authHeaders() });
    return await res.json();
}

// Hamburger menu toggle
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".menu-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      links.classList.toggle("show");
    });
  }
});