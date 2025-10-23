/**
 * Achievement System for CodeTimer Extension
 * Tracks user milestones and unlocks badges
 */

// Achievement Categories and Definitions
const ACHIEVEMENT_CATEGORIES = {
  SPEED: 'speed',
  PROGRESS: 'progress',
  STREAK: 'streak',
  TIME: 'time',
  FOCUS: 'focus',
  CONSISTENCY: 'consistency'
};

// Badge Definitions with unlock criteria
const ACHIEVEMENTS = {
  // Speed Badges - Based on solve time
  LIGHTNING_FAST: {
    id: 'lightning_fast',
    name: 'Lightning Fast ⚡',
    description: 'Solve a problem in under 5 minutes',
    category: ACHIEVEMENT_CATEGORIES.SPEED,
    icon: '⚡',
    condition: stats => stats.fastestSolve && stats.fastestSolve < 300, // 5 minutes
    tier: 'bronze'
  },

  SPEED_DEMON: {
    id: 'speed_demon',
    name: 'Speed Demon 🏃‍♂️',
    description: 'Solve a problem in under 3 minutes',
    category: ACHIEVEMENT_CATEGORIES.SPEED,
    icon: '🏃‍♂️',
    condition: stats => stats.fastestSolve && stats.fastestSolve < 180, // 3 minutes
    tier: 'silver'
  },

  FLASH: {
    id: 'flash',
    name: 'The Flash ⭐',
    description: 'Solve a problem in under 1 minute',
    category: ACHIEVEMENT_CATEGORIES.SPEED,
    icon: '⭐',
    condition: stats => stats.fastestSolve && stats.fastestSolve < 60, // 1 minute
    tier: 'gold'
  },

  // Progress Badges - Based on total problems solved
  FIRST_STEPS: {
    id: 'first_steps',
    name: 'First Steps 🐣',
    description: 'Solve your first problem',
    category: ACHIEVEMENT_CATEGORIES.PROGRESS,
    icon: '🐣',
    condition: stats => stats.totalSolved >= 1,
    tier: 'bronze'
  },

  GETTING_STARTED: {
    id: 'getting_started',
    name: 'Getting Started 🌱',
    description: 'Solve 5 problems',
    category: ACHIEVEMENT_CATEGORIES.PROGRESS,
    icon: '🌱',
    condition: stats => stats.totalSolved >= 5,
    tier: 'bronze'
  },

  PROBLEM_SOLVER: {
    id: 'problem_solver',
    name: 'Problem Solver 🧩',
    description: 'Solve 25 problems',
    category: ACHIEVEMENT_CATEGORIES.PROGRESS,
    icon: '🧩',
    condition: stats => stats.totalSolved >= 25,
    tier: 'silver'
  },

  MASTER_SOLVER: {
    id: 'master_solver',
    name: 'Master Solver 🏆',
    description: 'Solve 100 problems',
    category: ACHIEVEMENT_CATEGORIES.PROGRESS,
    icon: '🏆',
    condition: stats => stats.totalSolved >= 100,
    tier: 'gold'
  },

  // Streak Badges - Based on consecutive days
  WARM_UP: {
    id: 'warm_up',
    name: 'Warming Up 🔥',
    description: 'Practice for 3 consecutive days',
    category: ACHIEVEMENT_CATEGORIES.STREAK,
    icon: '🔥',
    condition: stats => stats.currentStreak >= 3,
    tier: 'bronze'
  },

  WEEK_WARRIOR: {
    id: 'week_warrior',
    name: 'Week Warrior 🗡️',
    description: 'Practice for 7 consecutive days',
    category: ACHIEVEMENT_CATEGORIES.STREAK,
    icon: '🗡️',
    condition: stats => stats.currentStreak >= 7,
    tier: 'silver'
  },

  UNSTOPPABLE: {
    id: 'unstoppable',
    name: 'Unstoppable Force 💪',
    description: 'Practice for 30 consecutive days',
    category: ACHIEVEMENT_CATEGORIES.STREAK,
    icon: '💪',
    condition: stats => stats.currentStreak >= 30,
    tier: 'gold'
  },

  // Time Badges - Based on total coding time
  HOUR_MARK: {
    id: 'hour_mark',
    name: 'Hour Mark ⏰',
    description: 'Code for a total of 1 hour',
    category: ACHIEVEMENT_CATEGORIES.TIME,
    icon: '⏰',
    condition: stats => stats.totalTime >= 3600, // 1 hour in seconds
    tier: 'bronze'
  },

  DEDICATED: {
    id: 'dedicated',
    name: 'Dedicated Coder 💻',
    description: 'Code for a total of 10 hours',
    category: ACHIEVEMENT_CATEGORIES.TIME,
    icon: '💻',
    condition: stats => stats.totalTime >= 36000, // 10 hours
    tier: 'silver'
  },

  MARATHON_RUNNER: {
    id: 'marathon_runner',
    name: 'Marathon Runner 🏃‍♀️',
    description: 'Code for a total of 100 hours',
    category: ACHIEVEMENT_CATEGORIES.TIME,
    icon: '🏃‍♀️',
    condition: stats => stats.totalTime >= 360000, // 100 hours
    tier: 'gold'
  },

  // Focus Badges - Based on countdown mode usage
  TIME_MANAGER: {
    id: 'time_manager',
    name: 'Time Manager 📅',
    description: 'Use countdown mode 10 times',
    category: ACHIEVEMENT_CATEGORIES.FOCUS,
    icon: '📅',
    condition: stats => stats.countdownsUsed >= 10,
    tier: 'bronze'
  },

  FOCUS_MASTER: {
    id: 'focus_master',
    name: 'Focus Master 🎯',
    description: 'Complete 25 countdown sessions',
    category: ACHIEVEMENT_CATEGORIES.FOCUS,
    icon: '🎯',
    condition: stats => stats.countdownsCompleted >= 25,
    tier: 'silver'
  },

  // Consistency Badges
  CONSISTENT: {
    id: 'consistent',
    name: 'Consistent Learner 📚',
    description: 'Practice at least 5 minutes daily for a week',
    category: ACHIEVEMENT_CATEGORIES.CONSISTENCY,
    icon: '📚',
    condition: stats => stats.consistentWeek === true,
    tier: 'silver'
  }
};

// Achievement Tiers with styling
const ACHIEVEMENT_TIERS = {
  bronze: {
    color: '#CD7F32',
    bgColor: '#FFF8E7',
    borderColor: '#CD7F32'
  },
  silver: {
    color: '#C0C0C0',
    bgColor: '#F8F9FA',
    borderColor: '#C0C0C0'
  },
  gold: {
    color: '#FFD700',
    bgColor: '#FFFBF0',
    borderColor: '#FFD700'
  }
};

/**
 * Achievement Manager Class
 * Handles achievement tracking, unlocking, and notifications
 */
class AchievementManager {
  constructor() {
    this.achievements = ACHIEVEMENTS;
    this.tiers = ACHIEVEMENT_TIERS;
  }

  /**
   * Check which achievements should be unlocked based on user stats
   * @param {Object} userStats - Current user statistics
   * @param {Object} unlockedAchievements - Already unlocked achievements
   * @returns {Array} Array of newly unlocked achievements
   */
  async checkForNewAchievements(userStats, unlockedAchievements = {}) {
    const newAchievements = [];

    for (const [, achievement] of Object.entries(this.achievements)) {
      // Skip if already unlocked
      if (unlockedAchievements[achievement.id]) {
        continue;
      }

      // Check if condition is met
      if (achievement.condition(userStats)) {
        newAchievements.push({
          ...achievement,
          unlockedAt: new Date().toISOString()
        });
      }
    }

    return newAchievements;
  }

  /**
   * Calculate user statistics for achievement checking
   * @param {Object} timerData - All timer data from storage
   * @returns {Object} Processed statistics
   */
  calculateUserStats(timerData) {
    let totalSolved = 0;
    let totalTime = 0;
    let fastestSolve = null;
    let countdownsUsed = 0;
    let countdownsCompleted = 0;
    const practiceDays = new Set();

    // Process timer data
    for (const [key, data] of Object.entries(timerData)) {
      if (!key.startsWith('cf_')) {
        continue;
      }

      totalTime += data.elapsedSeconds || 0;

      // Count solved problems
      if (data.history) {
        data.history.forEach(session => {
          if (session.solved) {
            totalSolved++;
            const solveTime = new Date(session.end) - new Date(session.start);
            const solveTimeSeconds = solveTime / 1000;

            if (!fastestSolve || solveTimeSeconds < fastestSolve) {
              fastestSolve = solveTimeSeconds;
            }
          }

          // Track practice days
          const day = new Date(session.start).toDateString();
          practiceDays.add(day);
        });
      }

      // Count countdown usage
      if (data.countdownHistory) {
        countdownsUsed += data.countdownHistory.length;
        countdownsCompleted += data.countdownHistory.filter(c => c.completed).length;
      }
    }

    // Calculate streak
    const currentStreak = this.calculateCurrentStreak(Array.from(practiceDays));

    // Check consistency (practice at least 5 minutes daily for a week)
    const consistentWeek = this.checkConsistentWeek(timerData);

    return {
      totalSolved,
      totalTime,
      fastestSolve,
      countdownsUsed,
      countdownsCompleted,
      currentStreak,
      consistentWeek,
      totalPracticeDays: practiceDays.size
    };
  }

  /**
   * Calculate current consecutive practice streak
   * @param {Array} practiceDays - Array of practice day strings
   * @returns {number} Current streak count
   */
  calculateCurrentStreak(practiceDays) {
    if (practiceDays.length === 0) {
      return 0;
    }

    // Sort days in descending order
    const sortedDays = practiceDays.map(day => new Date(day)).sort((a, b) => b - a);

    let streak = 0;
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    // Check if practiced today or yesterday
    const latestPractice = sortedDays[0];
    latestPractice.setHours(0, 0, 0, 0);

    const daysDiff = (currentDate - latestPractice) / (1000 * 60 * 60 * 24);

    if (daysDiff > 1) {
      return 0;
    } // Streak broken

    // Count consecutive days
    for (let i = 0; i < sortedDays.length; i++) {
      const expectedDate = new Date(currentDate);
      expectedDate.setDate(currentDate.getDate() - i - (daysDiff === 1 ? 1 : 0));
      expectedDate.setHours(0, 0, 0, 0);

      if (sortedDays[i].getTime() === expectedDate.getTime()) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  }

  /**
   * Check if user has been consistent for a week (at least 5 min daily)
   * @param {Object} timerData - Timer data from storage
   * @returns {boolean} Whether user was consistent for a week
   */
  checkConsistentWeek(timerData) {
    const last7Days = [];
    const today = new Date();

    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      last7Days.push(date.toDateString());
    }

    const dailyTimes = {};
    last7Days.forEach(day => {
      dailyTimes[day] = 0;
    });

    // Calculate daily practice time
    for (const [key, data] of Object.entries(timerData)) {
      if (!key.startsWith('cf_') || !data.history) {
        continue;
      }

      data.history.forEach(session => {
        const sessionDay = new Date(session.start).toDateString();
        if (Object.prototype.hasOwnProperty.call(dailyTimes, sessionDay)) {
          const sessionTime = (new Date(session.end) - new Date(session.start)) / 1000;
          dailyTimes[sessionDay] += sessionTime;
        }
      });
    }

    // Check if all 7 days have at least 5 minutes (300 seconds)
    return Object.values(dailyTimes).every(time => time >= 300);
  }

  /**
   * Get achievement by ID
   * @param {string} achievementId - ID of the achievement
   * @returns {Object|null} Achievement object or null
   */
  getAchievementById(achievementId) {
    return Object.values(this.achievements).find(a => a.id === achievementId);
  }

  /**
   * Get achievements by category
   * @param {string} category - Achievement category
   * @returns {Array} Array of achievements in category
   */
  getAchievementsByCategory(category) {
    return Object.values(this.achievements).filter(a => a.category === category);
  }

  /**
   * Get all achievement categories
   * @returns {Object} Achievement categories
   */
  getCategories() {
    return ACHIEVEMENT_CATEGORIES;
  }
}

// Export for use in other modules
/* eslint-disable no-undef */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { AchievementManager, ACHIEVEMENTS, ACHIEVEMENT_CATEGORIES, ACHIEVEMENT_TIERS };
} else {
  // Browser/Service Worker environment
  const globalScope = typeof window !== 'undefined' ? window : self;
  globalScope.AchievementManager = AchievementManager;
  globalScope.ACHIEVEMENTS = ACHIEVEMENTS;
  globalScope.ACHIEVEMENT_CATEGORIES = ACHIEVEMENT_CATEGORIES;
  globalScope.ACHIEVEMENT_TIERS = ACHIEVEMENT_TIERS;
}
/* eslint-enable no-undef */
