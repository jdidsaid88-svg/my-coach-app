/* My Coach - Phase 2: Workouts & Progress Tracking */

// Weekly workout planner
function createWeeklyPlan(userData) {
    const plan = [];
    const today = new Date().getDay();
    const mmaDays = userData.mmaDays || []; // Array of day numbers for MMA

    for (let i = 0; i < 7; i++) {
        const dayNumber = (today + i) % 7;
        const isMmaDay = mmaDays.includes(dayNumber);
        const isRestDay = !isMmaDay && userData.workoutDays <= 0;

        if (isMmaDay) {
            plan.push({
                day: dayNumber,
                dayName: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][dayNumber],
                type: 'mma',
                exercises: [
                    { name: 'Warm-up', minutes: 10 },
                    { name: 'Pad Work / Sparring', sets: 4, reps: 3, minutes: 15 },
                    { name: 'Clinch & Defense', sets: 3, reps: 5, minutes: 10 },
                    { name: 'Conditioning', minutes: 10 }
                ],
                duration: 45,
                completed: false
            });
        } else if (isRestDay) {
            plan.push({
                day: dayNumber,
                dayName: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][dayNumber],
                type: 'rest',
                exercises: [],
                duration: 0,
                completed: false
            });
        } else {
            // Lifting session
            const planType = userData.equipment === 'full' ? 'full-body' : userData.equipment === 'limited' ? 'compound' : 'bodyweight';
            plan.push({
                day: dayNumber,
                dayName: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][dayNumber],
                type: 'lift',
                planType: planType,
                exercises: getLiftingExercises(planType, userData.equipment),
                completed: false
            });
        }
    }

    return plan;
}

// Get lifting exercises based on equipment and user level
function getLiftingExercises(planType, equipment) {
    const beginner = 3;
    const intermediate = 3;

    if (equipment === 'bodyweight' || equipment === 'limited') {
        return {
            warmup: [
                { name: 'Dynamic Stretching', duration: '5 min' },
                { name: 'Bodyweight Squats', sets: 2, reps: 10 },
                { name: 'Push-ups (modified if needed)', sets: 2, reps: 8 }
            ],
            strength: equipment === 'bodyweight'
                ? [
                    { name: 'Squats', sets: 3, reps: 12, rest: '60s' },
                    { name: 'Push-ups', sets: 3, reps: 10, rest: '60s' },
                    { name: 'Plank', sets: 3, duration: '45s', rest: '45s' },
                    { name: 'Glute Bridges', sets: 3, reps: 15, rest: '45s' }
                ]
                : [
                    { name: 'Goblet Squats', sets: 3, reps: 12, rest: '60s' },
                    { name: 'Push-ups', sets: 3, reps: 10, rest: '60s' },
                    { name: 'Bent-over Rows (bands/dumbbells)', sets: 3, reps: 12, rest: '60s' },
                    { name: 'Dumbbell Shoulder Press', sets: 3, reps: 10, rest: '60s' }
                ],
            coolDown: [
                { name: 'Static Stretching', duration: '5 min' }
            ],
            progression: 'Add 1 rep or 5 seconds each week'
        };
    }

    // Full gym equipment
    return {
        warmup: [
            { name: '500m Row or Jog', duration: '5 min' },
            { name: 'Dynamic Mobility', duration: '5 min' }
        ],
        strength: [
            { name: 'Back Squat', sets: 3, reps: 5, rest: '90s' },
            { name: 'Bench Press', sets: 3, reps: 5, rest: '90s' },
            { name: 'Deadlift', sets: 2, reps: 5, rest: '2 min' },
            { name: 'Overhead Press', sets: 3, reps: 8, rest: '75s' }
        ],
        accessory: [
            { name: 'Pull-ups', sets: 3, reps: 8 },
            { name: 'Leg Curls / Hamstring Work', sets: 3, reps: 12 }
        ],
        coolDown: [
            { name: 'Foam Rolling', duration: '5 min' },
            { name: 'Stretching', duration: '5 min' }
        ],
        progression: 'Increase weight by 2.5-5kg when all sets are hit with good form'
    };
}

// Calculate weekly metrics with safety checks
function calculateWeeklyMetrics(userData) {
    const totalCalories = userData.targets.dailyCalories * 7;

    // Safety check: ensure not too low
    const safeCalories = Math.max(1200 * 7, totalCalories);

    return {
        weeklyCalories: safeCalories,
        weeklyProtein: userData.targets.proteinGrams * 7,
        weeklyWater: userData.targets.waterGlasses * 7,
        weeklyWorkoutCount: userData.workoutDays,
        avgRestDays: 7 - userData.workoutDays
    };
}

// Progress tracking
function loadProgress() {
    const progress = localStorage.getItem('coachProgress');
    return progress ? JSON.parse(progress) : {
        startDate: new Date().toISOString(),
        streak: 0,
        totalWorkouts: 0,
        weeklyCompletion: {},
        weightLog: [],
        measurements: []
    };
}

function saveProgress(progress) {
    localStorage.setItem('coachProgress', JSON.stringify(progress));
}

function updateCompletion(progress, dayNumber) {
    if (!progress.weeklyCompletion[dayNumber]) {
        progress.weeklyCompletion[dayNumber] = {};
    }
    progress.weeklyCompletion[dayNumber].completed = true;

    // Update streak
    progress.totalWorkouts++;

    // Check for streak
    const today = new Date().toISOString().split('T')[0];
    const lastDate = progress.lastCompletionDate;

    if (!lastDate) {
        progress.streak = 1;
    } else {
        const last = new Date(lastDate);
        const todayDate = new Date(today);
        const diff = (todayDate - last) / (1000 * 60 * 60 * 24);

        if (diff === 1) {
            progress.streak++;
        } else if (diff > 1) {
            progress.streak = 1;
        }
    }

    progress.lastCompletionDate = today;
    saveProgress(progress);
}

// Weight and measurement logging
function logWeight(progress, weight, waist) {
    const today = new Date().toISOString().split('T')[0];
    const entry = { date: today, weight: weight || undefined, waist: waist || undefined };

    if (weight) {
        progress.weightLog.push({ date: today, weight: weight });
    }
    if (waist) {
        progress.measurements.push({ date: today, waist: waist });
    }

    saveProgress(progress);
    return entry;
}

// Generate trend chart data (simple text-based)
function getTrendData(log) {
    if (log.length < 2) return 'Not enough data';

    const first = log[0].weight;
    const last = log[log.length - 1].weight;
    const diff = last - first;
    const percent = Math.abs((diff / first) * 100).toFixed(1);

    if (diff < -0.5) {
        return `Down ${percent}% - Great progress! 🎉`;
    } else if (diff > 0.5) {
        return `Up ${percent}% - Adjust your plan if needed`;
    } else {
        return `Stable - You're maintaining well! ✨`;
    }
}

// Weekly check-in function
function generateWeeklyCheckin(userData, progress) {
    const metrics = calculateWeeklyMetrics(userData);
    const completionRate = Object.keys(progress.weeklyCompletion).length > 0
        ? Object.values(progress.weeklyCompletion).filter(w => w.completed).length / 7 * 100
        : 0;

    const suggestions = [];

    if (completionRate < 50) {
        suggestions.push("Try to complete at least 4 workouts this week");
    }
    if (progress.weightLog.length < 2) {
        suggestions.push("Log your weight regularly for best results");
    }
    if (userData.tenPercentBelowTarget && !userData.targets) {
        suggestions.push("Consider small adjustments when you reach milestones");
    }

    const adjustedPlan = {
        currentTarget: userData.targets,
        suggestions: suggestions,
        completionRate: Math.round(completionRate),
        streak: progress.streak
    };

    if (completionRate >= 80) {
        // Slightly increase challenge
        adjustedPlan.nextTarget = {
            dailyCalories: Math.max(1200, userData.targets.dailyCalories + 100),
            proteinGrams: userData.targets.proteinGrams
        };
    }

    return adjustedPlan;
}

// Initialize MMA days from user data
function setupMmaSchedule(userData) {
    // Allow user to specify MMA days (default: 3 times a week)
    if (!userData.mmaDays) {
        userData.mmaDays = [1, 3, 5]; // Default: Mon, Wed, Fri
    }
    return userData;
}

// Export functions for global use
window.coachApp = {
    createWeeklyPlan,
    getLiftingExercises,
    calculateWeeklyMetrics,
    loadProgress,
    saveProgress,
    updateCompletion,
    logWeight,
    getTrendData,
    generateWeeklyCheckin,
    setupMmaSchedule
};