/* My Coach - Phase 3: Enhanced Daily To-Do + Additional Features */

// Define the MANDATORY daily to-do list items
function getMandatoryDailyTasks() {
    return [
        { id: 'task-workout', text: 'Workout (MMA or Lifting)', required: true, type: 'workout' },
        { id: 'task-steps', text: 'Steps (8000+)', required: true, type: 'metric' },
        { id: 'task-water', text: 'Water (8+ glasses today)', required: true, type: 'metric' },
        { id: 'task-protein', text: 'Protein (2-3 servings)', required: true, type: 'meal' },
        { id: 'task-veg', text: 'Vegetables (5+ servings)', required: true, type: 'meal' },
        { id: 'task-sleep', text: 'Sleep (7-8 hours)', required: true, type: 'rest' },
        { id: 'task-reflection', text: 'Daily reflection note', required: true, type: 'reflection' }
    ];
}

// Load and save daily task progress
function loadDailyTaskProgress() {
    const data = localStorage.getItem('dailyTaskProgress');
    return data ? JSON.parse(data) : {
        date: '',
        completedTasks: [],
        pendingRequired: getMandatoryDailyTasks().map(t => t.id)
    };
}

function saveDailyTaskProgress(progress) {
    localStorage.setItem('dailyTaskProgress', JSON.stringify(progress));
}

function resetDailyTasksIfNewDay() {
    const progress = loadDailyTaskProgress();
    const today = new Date().toISOString().split('T')[0];

    if (progress.date !== today) {
        const newProgress = {
            date: today,
            completedTasks: [],
            pendingRequired: getMandatoryDailyTasks().map(t => t.id)
        };
        saveDailyTaskProgress(newProgress);
        return newProgress;
    }
    return progress;
}

// Toggle task completion
function toggleDailyTask(taskId) {
    const progress = resetDailyTasksIfNewDay();

    if (progress.completedTasks.includes(taskId)) {
        // Uncheck it
        progress.completedTasks = progress.completedTasks.filter(id => id !== taskId);
        const mandatoryTasks = getMandatoryDailyTasks();
        const task = mandatoryTasks.find(t => t.id === taskId);
        if (!task || task.required) {
            progress.pendingRequired.push(taskId);
        }
    } else {
        // Check it
        progress.completedTasks.push(taskId);
        progress.pendingRequired = progress.pendingRequired.filter(id => id !== taskId);
    }

    saveDailyTaskProgress(progress);
    return progress;
}

// Check if a task is completed
function isTaskCompleted(taskId) {
    const progress = resetDailyTasksIfNewDay();
    return progress.completedTasks.includes(taskId);
}

// Get remaining required tasks
function getRemainingRequiredTasks() {
    const progress = resetDailyTasksIfNewDay();
    return progress.pendingRequired;
}

// Check if all mandatory tasks are done
function areAllMandatoryTasksDone() {
    const pending = getRemainingRequiredTasks();
    return pending.length === 0;
}

// Render the mandatory daily to-do list in the daily screen
function renderMandatoryDailyToDolist() {
    const container = document.getElementById('daily-todo-list');
    const today = new Date().getDay();
    const progress = resetDailyTasksIfNewDay();

    const mandatoryTasks = getMandatoryDailyTasks();

    // Prepend today's actual workout/rest task
    container.innerHTML = '';

    const workoutElement = document.createElement('div');
    workoutElement.className = 'daily-card required-task';
    workoutElement.style.background = '#fff3e0';
    workoutElement.style.borderLeft = '4px solid #FF9800';

    const workoutLabel = today === 1 || today === 3 || today === 5 ? 'MMA Training' :
                          today === 0 || today === 6 || (today !== 1 && today !== 3 && today !== 5 && userData.workoutDays > 0) ? 'Lifting Session' :
                          'Rest Day';

    const isWorkoutDone = isTaskCompleted('task-workout');

    workoutElement.innerHTML = '<div class="checkbox-wrapper task-label-wrapper"><input type="checkbox" id="checkbox-task-workout" ' + (isWorkoutDone ? 'checked' : '') + ' checked><label for="checkbox-task-workout" style="font-weight: 600;">' + workoutLabel + '</label></div>';

    const checkbox = workoutElement.querySelector('input[type="checkbox"]');
    checkbox.addEventListener('change', function() {
        toggleDailyTask('task-workout');
        workoutElement.classList.toggle('completed', this.checked);
    });

    if (isWorkoutDone) workoutElement.classList.add('completed');
    container.appendChild(workoutElement);

    // Add remaining mandatory tasks
    mandatoryTasks.slice(1).forEach(function(task) {
        const card = document.createElement('div');
        card.className = 'daily-card required-task';
        if (task.type === 'metric') {
            card.style.background = '#e3f2fd';
            card.style.borderLeft = '4px solid #2196F3';
        } else if (task.type === 'meal') {
            card.style.background = '#f1f8e9';
            card.style.borderLeft = '4px solid #4CAF50';
        } else if (task.type === 'rest') {
            card.style.background = '#fce4ec';
            card.style.borderLeft = '4px solid #E91E63';
        }

        const isDone = isTaskCompleted(task.id);
        card.innerHTML = '<div class="checkbox-wrapper"><input type="checkbox" id="checkbox-' + task.id + '" ' + (isDone ? 'checked' : '') + '><label for="checkbox-' + task.id + '">' + task.text + '</label><span style="color: #FF9800; font-size: 12px; margin-left: 8px; font-weight: bold;">REQUIRED</span></div>';

        const cb = card.querySelector('input[type="checkbox"]');
        cb.addEventListener('change', function() {
            toggleDailyTask(task.id);
            card.classList.toggle('completed', this.checked);
        });

        if (isDone) card.classList.add('completed');

        container.appendChild(card);
    });

    // Add custom task input
    const addTaskBtn = document.createElement('div');
    addTaskBtn.className = 'add-task-btn';
    addTaskBtn.style.display = 'block';
    addTaskBtn.style.textAlign = 'center';
    addTaskBtn.innerHTML = '<span style="font-size: 18px; font-weight: bold;">+</span>';
    addTaskBtn.style.padding = '12px';
    addTaskBtn.style.background = '#2196F3';
    addTaskBtn.style.color = 'white';
    addTaskBtn.style.borderRadius = '8px';
    addTaskBtn.style.cursor = 'pointer';
    addTaskBtn.style.marginTop = '16px';
    addTaskBtn.style.marginBottom = '16px';
    addTaskBtn.innerHTML = '➕ Add Custom Task';
    addTaskBtn.onclick = showAddTaskModal;
    container.parentNode.appendChild(addTaskBtn);

    // Update streak display
    const progressToday = resetDailyTasksIfNewDay();
    document.getElementById('streak-count').textContent = loadProgress().streak + ' 🔥';

    // Show success message when all mandatory tasks done
    if (areAllMandatoryTasksDone()) {
        const coachMsg = document.getElementById('coach-message');
        coachMsg.innerHTML = '<strong>AMAZING!</strong> You crushed all your mandatory tasks today! Ready to crush tomorrow too? 💪';
    }
}

// Load all custom tasks
function loadAllTasks() {
    const progress = resetDailyTasksIfNewDay();
    const mandatory = getMandatoryDailyTasks();

    // All tasks = mandatory + completed custom tasks not in mandatory
    const allTasks = mandatory.map(function(task) {
        const isDone = progress.completedTasks.includes(task.id) || false;
        return {
            id: task.id,
            text: task.text,
            completed: isDone,
            required: task.required,
            type: task.type,
            isMandatory: true
        };
    });

    // Load custom tasks
    const customTasks = JSON.parse(localStorage.getItem('customTasks') || '[]');
    return allTasks;
}

// Enhanced daily screen initialization
function initDailyScreen(userData) {
    renderMandatoryDailyToDolist();
    document.getElementById('coach-message').textContent = getCoachMessage();
}

// Export for global use
window.coachAppEnhanced = {
    getMandatoryDailyTasks,
    loadDailyTaskProgress,
    saveDailyTaskProgress,
    resetDailyTasksIfNewDay,
    toggleDailyTask,
    isTaskCompleted,
    getRemainingRequiredTasks,
    areAllMandatoryTasksDone,
    renderMandatoryDailyToDolist,
    loadAllTasks,
    initDailyScreen
};