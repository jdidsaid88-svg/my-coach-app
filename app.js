/* My Coach - App JavaScript */

// Save user data to localStorage
function saveUserData(data) {
    localStorage.setItem('coachUserData', JSON.stringify(data));
}

// Load user data from localStorage
function loadUserData() {
    const data = localStorage.getItem('coachUserData');
    return data ? JSON.parse(data) : null;
}

// Calculate daily and weekly targets
function calculateTargets(userData) {
    // Base BMR using Mifflin-St Jeor Equation (simplified)
    const baseBmr = 10 * userData.weight + 6.25 * userData.height - 5 * userData.age + (userData.goal === 'lose' ? -161 : 161);

    // Activity multiplier
    const activityMultiplier = {
        'sedentary': 1.2,
        'light': 1.375,
        'moderate': 1.55,
        'active': 1.725
    };

    let tde = baseBmr * activityMultiplier[userData.activity];

    // Adjust for goal
    if (userData.goal === 'lose') {
        // Target deficit of 500 calories for ~0.5kg per week
        tde = tde - 500;
    } else if (userData.goal === 'gain') {
        tde = tde + 300;
    }

    // Ensure minimum calorie target (never go below 1200)
    const dailyCalories = Math.max(1200, Math.round(tde));

    // Set protein target (1.6-2.2g per kg)
    const proteinGrams = Math.round(userData.weight * 1.8);

    // Set water target (35ml per kg)
    const waterGlasses = Math.round((userData.weight * 35) / 250);

    return {
        dailyCalories,
        proteinGrams,
        waterGlasses,
        targetWeight: userData.weight - 4  // Conservative 4kg target
    };
}

// Get encouraging coach message
function getCoachMessage() {
    const messages = [
        "Every small choice builds the bigger picture! 💪",
        "You've got this! Consistency beats perfection. 🌱",
        "Progress isn't always linear - keep going! ✨",
        "One step at a time. You're doing great! 🚀",
        "Celebrate small wins - they add up! 🌟",
        "Your future self will thank you for today's choices! 🙌",
        "Slow and steady wins the race! 🐢 → 🏆",
        "Be proud of your effort, not just the result! 👏",
        "Every workout is an investment in your health! 💎",
        "You're building healthier habits every day! 🔥"
    ];
    return messages[Math.floor(Math.random() * messages.length)];
}

// Format today's date
function getTodayString() {
    const today = new Date();
    return today.toISOString().split('T')[0];
}

// Setup form submission
document.getElementById('setup-form').addEventListener('submit', function(e) {
    e.preventDefault();

    // Gather user data
    const userData = {
        age: parseInt(document.getElementById('age').value),
        height: parseInt(document.getElementById('height').value),
        weight: parseInt(document.getElementById('weight').value),
        goal: document.getElementById('goal').value,
        activity: document.getElementById('activity').value,
        workoutDays: parseInt(document.getElementById('workout-days').value),
        equipment: document.getElementById('equipment').value,
        injuries: document.getElementById('injuries').value,
        avoid: document.getElementById('avoid').value,
        setupDate: getTodayString()
    };

    // Save and create plan
    saveUserData(userData);
    createDailyPlan(userData);
});

// Create daily plan and show daily screen
function createDailyPlan(userData) {
    // Update calorie targets in user data
    const targets = calculateTargets(userData);
    userData.targets = targets;
    saveUserData(userData);

    // Hide setup screen, show daily screen
    document.getElementById('setup-screen').style.display = 'none';
    document.getElementById('daily-screen').style.display = 'block';

    // Generate to-do list
    generateTodoList(userData);

    // Update coach message
    document.getElementById('coach-message').textContent = getCoachMessage();
}

// Generate dynamic to-do list based on user data
function generateTodoList(userData) {
    const todoContainer = document.getElementById('todo-list');
    const today = new Date().getDay();
    const isWorkoutDay = [1, 3, 5].includes(today) && userData.workoutDays > 0;

    const defaultTasks = [];

    // Workout or Rest task
    if (isWorkoutDay) {
        defaultTasks.push({ id: 'workout', text: 'Workout session', completed: false, type: 'workout' });
    } else {
        defaultTasks.push({ id: 'rest', text: 'Rest day - recovery', completed: false, type: 'rest' });
    }

    defaultTasks.push(
        { id: 'steps', text: 'Steps (8000+)', completed: false, type: 'metric' },
        { id: 'water', text: `Water (${userData.targets.waterGlasses} glasses)`, completed: false, type: 'metric' },
        { id: 'protein', text: `Protein (${Math.round(userData.targets.proteinGrams / 2.5)} meals)`, completed: false, type: 'meal' },
        { id: 'veg', text: 'Vegetables (5+ servings)', completed: false, type: 'meal' },
        { id: 'sleep', text: 'Sleep (7-8 hours)', completed: false, type: 'rest' }
    );

    // Add any custom tasks from storage
    const savedTasks = JSON.parse(localStorage.getItem('dailyTasks') || '[]');
    const allTasks = [...defaultTasks, ...savedTasks];

    renderTodoList(allTasks);
}

// Render the to-do list
function renderTodoList(tasks) {
    const container = document.getElementById('todo-list');
    container.innerHTML = '';

    tasks.forEach(task => {
        const taskDiv = document.createElement('div');
        taskDiv.className = 'daily-card';
        taskDiv.id = `task-${task.id}`;

        taskDiv.innerHTML = `
            <div class="checkbox-wrapper">
                <input type="checkbox" id="checkbox-${task.id}" ${task.completed ? 'checked' : ''}>
                <label for="checkbox-${task.id}">${task.text}</label>
            </div>
            <button class="delete-btn" data-id="${task.id}">×</button>
        `;

        // Add event listener for checkbox
        taskDiv.querySelector('input[type="checkbox"]').addEventListener('change', function() {
            toggleTask(task.id);
        });

        // Add event listener for delete
        taskDiv.querySelector('.delete-btn').addEventListener('click', function() {
            deleteTask(task.id);
        });

        container.appendChild(taskDiv);
    });

    // Add task input
    const addTaskBtn = document.createElement('div');
    addTaskBtn.className = 'add-task-btn';
    addTaskBtn.innerHTML = '<span class="add-task-icon">+</span>Add Custom Task';
    addTaskBtn.addEventListener('click', showAddTaskModal);
    container.parentNode.appendChild(addTaskBtn);
}

// Toggle task completion
function toggleTask(taskId) {
    const checkbox = document.getElementById(`checkbox-${taskId}`);
    const card = document.getElementById(`task-${taskId}`);

    if (checkbox.checked) {
        card.classList.add('completed');
    } else {
        card.classList.remove('completed');
    }

    // Save task state
    saveDailyTasks();
}

// Delete a task
function deleteTask(taskId) {
    if (confirm('Remove this custom task?')) {
        const container = document.getElementById('todo-list');
        const card = document.getElementById(`task-${taskId}`);
        if (card && card.classList.contains('custom')) {
            card.remove();
            saveDailyTasks();
        }
    }
}

// Save all daily task states to localStorage
function saveDailyTasks() {
    const tasks = [];
    document.querySelectorAll('.daily-card').forEach(card => {
        const taskId = card.id.replace('task-', '');
        const checkbox = card.querySelector('input[type="checkbox"]');
        tasks.push({
            id: taskId,
            completed: checkbox.checked
        });
    });
    localStorage.setItem('dailyTasks', JSON.stringify(tasks));
}

// Show modal to add custom task
function showAddTaskModal() {
    const newTaskText = prompt('Enter your custom task:');
    if (newTaskText) {
        const customTask = {
            id: 'custom-' + Date.now(),
            text: newTaskText,
            completed: false,
            type: 'custom',
            custom: true
        };

        const tasks = JSON.parse(localStorage.getItem('dailyTasks') || '[]');
        tasks.push(customTask);
        localStorage.setItem('dailyTasks', JSON.stringify(tasks));

        // Regenerate list
        const userData = loadUserData();
        generateTodoList(userData);
    }
}

// Go back to setup screen
function goToSetup() {
    localStorage.removeItem('dailyTasks');
    document.getElementById('daily-screen').style.display = 'none';
    document.getElementById('setup-screen').style.display = 'block';
}

// Load saved data on page load
window.addEventListener('load', function() {
    const userData = loadUserData();

    if (userData) {
        // Show daily screen
        document.getElementById('setup-screen').style.display = 'none';
        document.getElementById('daily-screen').style.display = 'block';
        generateTodoList(userData);
        document.getElementById('coach-message').textContent = getCoachMessage();
    }
});

// Weekday names for future use
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];