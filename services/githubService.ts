import { DayData, GardenStats, GitHubEvent } from '../types';

const DAYS_TO_SHOW = 35; // 5 weeks

// Helper to format date
const formatDate = (date: Date): string => {
    return date.toISOString().split('T')[0];
};

const getDayName = (dateStr: string): string => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return days[new Date(dateStr).getDay()];
};

// Generate empty last 35 days
const generateDateRange = (): Record<string, number> => {
    const dates: Record<string, number> = {};
    for (let i = DAYS_TO_SHOW - 1; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        dates[formatDate(d)] = 0;
    }
    return dates;
};

// Fallback data generator for demo/error states
export const generateMockData = (): { days: DayData[]; stats: GardenStats } => {
    const dates = generateDateRange();
    const mockDays: DayData[] = [];
    let currentStreak = 0;
    let maxStreak = 0;
    let totalCommits = 0;
    
    // Simulate realistic coding patterns
    Object.keys(dates).forEach((dateStr, index) => {
        // More random activity, but weighted
        let commits = Math.floor(Math.random() * 8); 
        // 20% chance of 0 commits (break streak)
        if (Math.random() < 0.2) commits = 0;
        
        // Boost activity on weekdays
        const dayOfWeek = getDayName(dateStr);
        if (dayOfWeek === 'Sat' || dayOfWeek === 'Sun') {
             if (Math.random() > 0.5) commits = 0;
        }

        totalCommits += commits;

        if (commits > 0) {
            currentStreak++;
            maxStreak = Math.max(maxStreak, currentStreak);
        } else {
            currentStreak = 0;
        }

        // Determine growth stage
        let stage: DayData['growthStage'] = 'soil';
        if (commits === 0) stage = 'soil';
        else if (commits <= 2) stage = 'seedling';
        else if (commits <= 5) stage = 'plant';
        else if (currentStreak >= 7) stage = 'tree';
        else stage = 'flower';

        mockDays.push({
            date: dateStr,
            commits,
            growthStage: stage,
            isStreak: currentStreak >= 3,
            dayOfWeek
        });
    });

    return {
        days: mockDays,
        stats: {
            totalCommits,
            currentStreak: currentStreak, // current valid streak at end of period
            longestStreak: maxStreak,
            healthScore: Math.min(100, Math.round((totalCommits / (DAYS_TO_SHOW * 2)) * 100)),
            mostProductiveDay: 'Wed'
        }
    };
};

export const fetchGitHubData = async (username: string): Promise<{ days: DayData[]; stats: GardenStats }> => {
    try {
        const response = await fetch(`https://api.github.com/users/${username}/events?per_page=100`);
        
        if (!response.ok) {
            throw new Error('User not found or API limit reached');
        }

        const events: GitHubEvent[] = await response.json();
        
        // Initialize date map
        const dateMap = generateDateRange();
        
        // Process PushEvents
        events.forEach(event => {
            if (event.type === 'PushEvent' || event.type === 'PullRequestEvent') {
                const dateStr = event.created_at.split('T')[0];
                if (dateMap.hasOwnProperty(dateStr)) {
                    // PushEvent payload size corresponds to number of commits in that push
                    const count = event.type === 'PushEvent' ? (event.payload.commits?.length || 1) : 1;
                    dateMap[dateStr] += count;
                }
            }
        });

        // Convert to array and calculate stats
        const days: DayData[] = [];
        let currentStreak = 0;
        let runningStreak = 0;
        let maxStreak = 0;
        let totalCommits = 0;
        const dayCounts: Record<string, number> = { Sun: 0, Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0 };

        const sortedDates = Object.keys(dateMap).sort();

        sortedDates.forEach((dateStr) => {
            const commits = dateMap[dateStr];
            totalCommits += commits;
            const dayOfWeek = getDayName(dateStr);
            dayCounts[dayOfWeek] += commits;

            if (commits > 0) {
                runningStreak++;
                maxStreak = Math.max(maxStreak, runningStreak);
            } else {
                runningStreak = 0;
            }

            // Determine growth stage based on logic
            let stage: DayData['growthStage'] = 'soil';
            if (commits === 0) stage = 'soil';
            else if (commits <= 2) stage = 'seedling'; // 1-2
            else if (commits <= 5) stage = 'plant';    // 3-5
            else if (runningStreak >= 7) stage = 'tree'; // Streak priority
            else stage = 'flower'; // 6+

            days.push({
                date: dateStr,
                commits,
                growthStage: stage,
                isStreak: runningStreak > 0,
                dayOfWeek
            });
        });
        
        // Determine current streak (counting back from today)
        let activeStreak = 0;
        for (let i = days.length - 1; i >= 0; i--) {
            if (days[i].commits > 0) activeStreak++;
            else break;
        }

        // Most productive day
        const mostProductiveDay = Object.keys(dayCounts).reduce((a, b) => dayCounts[a] > dayCounts[b] ? a : b);

        // Health score (arbitrary gamification: 1 commit/day average = 100%)
        const healthScore = Math.min(100, Math.round((totalCommits / DAYS_TO_SHOW) * 100));

        return {
            days,
            stats: {
                totalCommits,
                currentStreak: activeStreak,
                longestStreak: maxStreak,
                healthScore,
                mostProductiveDay
            }
        };

    } catch (error) {
        console.error("Error fetching GitHub data:", error);
        throw error;
    }
};