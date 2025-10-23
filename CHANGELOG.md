# Changelog

All notable changes to the Codeforces Timer Extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.2.0] - 2025-10-18

### Added - Achievement System
- **Comprehensive Achievement System**: Track progress with 15+ unlockable badges across multiple categories
- **Achievement Categories**: 
  - 🏃 Speed Badges: Fast solve times (Lightning Fast, Speed Demon, The Flash)
  - 📈 Progress Badges: Total problems solved (First Steps, Getting Started, Problem Solver, Master Solver)
  - ⏱️ Time Badges: Cumulative coding hours (Hour Mark, Dedicated Coder, Marathon Runner) 
  - 🔥 Streak Badges: Consecutive practice days (Warming Up, Week Warrior, Unstoppable)
  - 🎯 Focus Badges: Countdown mode usage and completion milestones
  - 📚 Consistency Badges: Daily practice pattern recognition
- **Interactive Achievement Dashboard**: New tab in stats page showing all achievements with progress indicators
- **Real-time Achievement Notifications**: Animated toast notifications when unlocking new badges
- **Achievement Preview in Popup**: Quick overview showing recent unlocks and progress
- **Progress Tracking**: Visual indicators showing progress toward next achievement milestones
- **Achievement Tiers**: Bronze, Silver, and Gold badge levels with distinctive styling
- **Smart Achievement Detection**: Automatic checking and unlocking based on user activity
- **Achievement Persistence**: All unlocked achievements saved locally with unlock timestamps

### Enhanced
- **Statistics Dashboard**: Added tabbed interface for better navigation between stats and achievements
- **Background Service**: Enhanced with achievement tracking and notification management
- **Data Structure**: Expanded storage schema to include achievement progress and unlock history
- **User Interface**: Improved visual hierarchy with achievement-focused design elements
- **Performance Monitoring**: Added achievement checking to existing performance tracking system

### Technical Improvements
- **Modular Architecture**: Created dedicated `achievements.js` module for scalable badge system
- **Event-Driven Updates**: Achievement checks triggered on key user actions (solving problems, timer usage)
- **Efficient Storage**: Optimized achievement data storage with minimal performance impact
- **Cross-Component Integration**: Seamless achievement system integration across popup, content, and background scripts
- **Notification Management**: Smart notification queuing to prevent overwhelming users with multiple achievement unlocks

## [1.0.0] - 2025-01-20

### Added
- Initial release of Codeforces Timer Extension
- Floating timer widget with Start/Pause/Reset functionality
- Draggable interface with position persistence
- Theme-aware styling (light/dark mode support)
- Comprehensive statistics dashboard
- Per-problem timer state persistence using Chrome Storage API
- Extension popup with settings and quick stats
- Background service worker for state management
- Problem page detection for Codeforces contests
- Session history tracking with timestamps
- Mark problems as solved functionality
- Data management (clear all data with confirmation)
- Global extension enable/disable toggle
- Responsive design for desktop and mobile
- Performance optimizations (batched storage writes)
- Error handling and graceful degradation
- Modern Chrome Extension Manifest V3 compatibility

### Technical Details
- Built with vanilla JavaScript (ES6+)
- Uses Chrome Extension APIs (storage, runtime, tabs)
- Local-only data storage (no external network calls)
- Optimized for minimal CPU usage (<2% idle)
- Cross-tab synchronization support
- Memory leak prevention on navigation

### Browser Support
- Chrome 88+
- Edge 88+ (Chromium-based)
- Manifest V3 compatible

## [1.1.0] - 2025-01-20

### Added
- **Keyboard Shortcuts**: Space for Start/Pause, Ctrl+R for Reset, Ctrl+S for Solved, Esc to close
- **Countdown Mode**: Set target times for problems with visual countdown display
- **Enhanced Notifications**: Browser notifications for countdown completion
- **Visual Feedback**: Color-coded warnings when countdown approaches target
- **Performance Optimizations**: Batched storage writes every 5 seconds
- **Improved Error Handling**: Graceful error recovery with try-catch blocks

### Technical Improvements
- Better memory management with timeout cleanup
- Enhanced accessibility with keyboard navigation
- Improved user experience with tooltips and visual cues
- Optimized storage operations for better performance

## [1.2.0] - 2025-10-16 (Hacktoberfest Enhancement)

### Added
- **🎯 Enhanced Countdown Mode**: Complete overhaul of countdown functionality
  - **Quick Presets**: One-click 15min, 30min, 45min, 1hr, 2hr countdown options
  - **Custom Duration**: Set any countdown time up to 5 hours via input field
  - **Visual Progress Bar**: Real-time countdown progress with color-coded warnings
  - **Smart Color Coding**: Green → Orange → Red alerts as time expires
  - **Sound Alerts**: Web Audio API-based beep notification on completion
  - **Enhanced Notifications**: Rich browser notifications with countdown details
  - **Toast Messages**: In-page success feedback for better UX
  - **Auto-Reset**: Automatic timer reset 5 seconds after countdown completion
  - **Improved UI**: Collapsible countdown panel with better visual hierarchy

### Enhanced
- **Better Visual Feedback**: Color-coded time display based on remaining percentage
- **Responsive Design**: Better mobile compatibility for countdown controls
- **Accessibility**: Improved tooltips and keyboard navigation
- **Animation**: Pulsing animation for "TIME UP!" state

### Technical Improvements
- Modular countdown functionality with better code organization
- Enhanced error handling for Web Audio API compatibility
- Improved CSS structure with proper dark mode support
- Better state management for countdown mode transitions

## [Unreleased]

### Planned Features
- Achievement system with badges and milestones
- Data export functionality (CSV/JSON)
- Enhanced keyboard shortcuts for quick timer controls
- Enhanced analytics with performance trends
- Multi-platform support (AtCoder, LeetCode)
- Cloud synchronization for cross-device usage
- Custom themes and personalization options
- Social features for sharing progress
- ML-powered solve time predictions

### Known Issues
- None currently reported

### Security
- All data stored locally on user's device
- No external network requests
- No user data collection or tracking
- Privacy-first approach with local-only storage
