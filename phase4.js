/* My Coach - Phase 4: Visual Enhancements */

// Generate simple ASCII trend chart for weight data
function generateWeightTrend(log) {
    if (!log || log.length < 2) {
        return {
            chart: 'Not enough data\nStart logging your weight!',
            direction: 'none',
            message: 'We need at least 2 entries to show trends'
        };
    }

    const sorted = log.sort((a, b) => new Date(a.date) - new Date(b.date));
    const firstWeight = sorted[0].weight;
    const lastWeight = sorted[sorted.length - 1].weight;
    const diff = lastWeight - firstWeight;
    const percent = Math.abs((diff / firstWeight) * 100).toFixed(1);

    // Determine direction
    let direction, message, chartEmoji;
    if (diff < -0.5) {
        direction = 'down';
        chartEmoji = '📉';
        message = 'Great progress! Weight going down consistently!';
    } else if (diff > 0.5) {
        direction = 'up';
        chartEmoji = '📈';
        message = 'Weight up - check your calorie intake and activity';
    } else {
        direction = 'stable';
        chartEmoji = '➡️';
        message = 'Maintaining well - your plan is balanced!';
    }

    return {
        change: diff.toFixed(1),
        percent: percent,
        direction: direction,
        message: message,
        emoji: chartEmoji,
        entries: sorted.length
    };
}

// Generate ASCII bar chart for weekly progress
function generateWeeklyBarChart(progress) {
    const completionRate = Math.round(
        Object.values(progress.weeklyCompletion).filter(w => w.completed).length / 7 * 100
    );

    const bars = Math.floor(completionRate / 10);
    const barChars = ['█', '▓', '▒'];
    const bar = '█'.repeat(bars) + '░'.repeat(10 - bars);

    return {
        completion: completionRate,
        bar: bar,
        text: completionRate >= 90 ? 'Perfect! 🌟' :
              completionRate >= 70 ? 'Great job! 💪' :
              completionRate >= 50 ? 'Good start! Keep going!' :
              'Build your habit! Start today!'
    };
}

// Animated counter for streak
function animateStreak(element, startValue, endValue, duration) {
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const currentValue = Math.floor(startValue + (endValue - startValue) * progress);
        element.textContent = currentValue + ' 🔥';

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// Show animated success message
function showSuccessAnimation() {
    const coachMsg = document.getElementById('coach-message');
    coachMsg.innerHTML = '<strong>AMAZING!</strong> You crushed all your mandatory tasks today! 🌟<br><span style="font-size: 16px; margin-top: 8px; display: block;">Ready to crush tomorrow too? 💪</span>';

    // Add animation
    coachMsg.style.animation = 'pulse 0.5s ease-in-out';
}

// Check for milestone achievements
function checkMilestones(progress, userData) {
    const milestones = [];
    const streak = progress.streak;

    if (streak === 1) milestones.push('First day! Welcome to the habit!');
    if (streak === 3) milestones.push('Triple threat! 3 days strong! 💪');
    if (streak === 7) milestones.push('Weekly warrior! Full week completed! 🏆');
    if (streak === 14) milestones.push('Two weeks champion! Habit forming! 🔥');
    if (streak === 30) milestones.push('Month master! 30 days in a row! 🚀');
    if (streak >= 50) milestones.push('Legendary! 50+ days streak! 💎');

    return milestones;
}

// Enhanced coach message based on completion
function getSmartCoachMessage(progress, userData) {
    const completionRate = Object.values(progress.weeklyCompletion).filter(w => w.completed).length / 7 * 100;
    const remainingRequired = getRemainingRequiredTasks();

    if (remainingRequired.length === 0) {
        return "AMAZING! All mandatory tasks complete! You're crushing it! 💪";
    }

    if (completionRate >= 80) {
        return "Great work! Keep those daily habits strong! 🌱";
    }

    if (completionRate >= 50) {
        return "Good progress! Let's finish the week strong! 💪";
    }

    return "Every day counts! Start with the mandatory tasks first! 🌟";
}

// Format time remaining until next check-in
function getTimeUntilCheckin() {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);

    const diffHours = Math.floor((tomorrow - now) / (1000 * 60 * 60));
    const diffMins = Math.floor((tomorrow - now) / (1000 * 60)) % 60;

    return `${diffHours}h ${diffMins}m`;
}

// Progress visualization update
function updateProgressVisuals() {
    const progress = loadDailyTaskProgress();
    const weeklyProgress = loadProgress();

    // Update streak with animation
    const streakEl = document.getElementById('streak-count');
    animateStreak(streakEl, weeklyProgress.streak, weeklyProgress.streak, 300);

    // Show trend message if available
    if (weeklyProgress.weightLog && weeklyProgress.weightLog.length >= 2) {
        const trend = generateWeightTrend(weeklyProgress.weightLog);
        console.log('Weight trend:', trend.message);
    }
}

// Enhanced daily screen initialization
function initDailyScreenEnhanced(userData) {
    renderMandatoryDailyToDolist();
    document.getElementById('coach-message').textContent = getSmartCoachMessage(loadProgress(), userData);
    updateProgressVisuals();

    // Show weekly stats card
    const weeklyBar = generateWeeklyBarChart(loadProgress());
    console.log('Weekly completion:', weeklyBar.completion + '%');
}

// Export for global use
window.coachAppPhase4 = {
    generateWeightTrend,
    generateWeeklyBarChart,
    animateStreak,
    showSuccessAnimation,
    checkMilestones,
    getSmartCoachMessage,
    getTimeUntilCheckin,
    updateProgressVisuals,
    initDailyScreenEnhanced
};