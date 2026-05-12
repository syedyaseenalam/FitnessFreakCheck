// Locate Gyms Logic
const locateBtn = document.getElementById('locate-btn');
const gymResults = document.getElementById('gym-results');

const mockGyms = [
    { name: "Iron Temple Fitness", distance: "0.8 km", features: "24/7 Access, Free Weights, Cardio" },
    { name: "Neon Powerhouse", distance: "1.2 km", features: "Crossfit, Pool, Sauna" },
    { name: "Apex Athletics", distance: "2.5 km", features: "Personal Training, Yoga, MMA" },
    { name: "Core Strength Gym", distance: "3.0 km", features: "Calisthenics, HIIT, Recovery Center" }
];

locateBtn.addEventListener('click', () => {
    // Simulate loading
    locateBtn.innerHTML = '<span class="loading">Searching...</span>';
    locateBtn.disabled = true;

    setTimeout(() => {
        gymResults.innerHTML = '';
        gymResults.classList.remove('hidden');

        mockGyms.forEach((gym, index) => {
            const card = document.createElement('div');
            card.className = 'gym-card';
            card.style.animationDelay = `${index * 0.1}s`;
            card.innerHTML = `
                <h3 class="gym-name">${gym.name}</h3>
                <div class="gym-distance">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                    ${gym.distance} away
                </div>
                <p style="color: var(--text-muted); font-size: 0.9rem;">${gym.features}</p>
                <button class="btn btn-secondary" style="margin-top: 1rem; padding: 0.5rem 1rem; width: 100%;">Get Directions</button>
            `;
            gymResults.appendChild(card);
        });

        locateBtn.innerHTML = 'Refreshed Results';
        locateBtn.disabled = false;
    }, 1500);
});


// Diet Plan Logic
const dietForm = document.getElementById('diet-form');
const dietResult = document.getElementById('diet-result');

dietForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const goal = document.getElementById('goal').value;
    const pref = document.getElementById('preference').value;
    
    // Simulate generation
    dietResult.classList.remove('hidden');
    dietResult.innerHTML = '<div style="text-align: center;"><p>Analyzing your profile...</p></div>';
    
    setTimeout(() => {
        let plan = '';
        
        if (goal === 'muscle') {
            plan = `
                <h3>Your Muscle-Building Plan</h3>
                <div class="meal">
                    <div class="meal-time">Breakfast (8:00 AM)</div>
                    <div class="meal-desc">4 whole eggs, 1 cup oatmeal with berries & whey protein.</div>
                </div>
                <div class="meal">
                    <div class="meal-time">Lunch (1:00 PM)</div>
                    <div class="meal-desc">200g chicken breast, 1.5 cups jasmine rice, steamed broccoli.</div>
                </div>
                <div class="meal">
                    <div class="meal-time">Pre-Workout (4:30 PM)</div>
                    <div class="meal-desc">Rice cakes with peanut butter, 1 banana.</div>
                </div>
                <div class="meal">
                    <div class="meal-time">Dinner (8:00 PM)</div>
                    <div class="meal-desc">250g salmon, sweet potato, asparagus.</div>
                </div>
            `;
        } else if (goal === 'fat-loss') {
            plan = `
                <h3>Your Fat-Loss Plan</h3>
                <div class="meal">
                    <div class="meal-time">Breakfast (8:00 AM)</div>
                    <div class="meal-desc">Egg white omelet with spinach and mushrooms, black coffee.</div>
                </div>
                <div class="meal">
                    <div class="meal-time">Lunch (1:00 PM)</div>
                    <div class="meal-desc">Large mixed greens salad, 150g grilled chicken, vinaigrette.</div>
                </div>
                <div class="meal">
                    <div class="meal-time">Snack (4:00 PM)</div>
                    <div class="meal-desc">Greek yogurt, small handful of almonds.</div>
                </div>
                <div class="meal">
                    <div class="meal-time">Dinner (7:30 PM)</div>
                    <div class="meal-desc">150g white fish, zucchini noodles, roasted tomatoes.</div>
                </div>
            `;
        } else {
             plan = `
                <h3>Your Maintenance Plan</h3>
                <div class="meal">
                    <div class="meal-time">Breakfast (8:00 AM)</div>
                    <div class="meal-desc">Avocado toast on whole wheat, 2 poached eggs.</div>
                </div>
                <div class="meal">
                    <div class="meal-time">Lunch (1:00 PM)</div>
                    <div class="meal-desc">Turkey wrap with whole wheat tortilla, hummus, side salad.</div>
                </div>
                <div class="meal">
                    <div class="meal-time">Snack (4:00 PM)</div>
                    <div class="meal-desc">Apple slices and string cheese.</div>
                </div>
                <div class="meal">
                    <div class="meal-time">Dinner (7:30 PM)</div>
                    <div class="meal-desc">Lean beef stir-fry with mixed vegetables and quinoa.</div>
                </div>
            `;
        }

        // Adjust for preference
        if (pref === 'vegan' || pref === 'vegetarian') {
            plan = plan.replace(/chicken breast|chicken/g, 'tofu/tempeh')
                       .replace(/eggs|egg white/g, 'tofu scramble')
                       .replace(/salmon|white fish/g, 'lentil patty')
                       .replace(/beef/g, 'seitan')
                       .replace(/turkey/g, 'chickpea smash')
                       .replace(/whey protein/g, 'plant-based protein')
                       .replace(/Greek yogurt/g, 'coconut yogurt')
                       .replace(/string cheese/g, 'handful of walnuts');
        }

        dietResult.innerHTML = plan;
        
        // Scroll to result on mobile
        if(window.innerWidth < 768) {
             dietResult.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, 1200);
});
