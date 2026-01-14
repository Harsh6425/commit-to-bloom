export interface DayData {
    date: string;
    commits: number;
    growthStage: 'soil' | 'seedling' | 'plant' | 'flower' | 'tree';
    isStreak: boolean;
    dayOfWeek: string;
}

export interface GardenStats {
    totalCommits: number;
    currentStreak: number;
    longestStreak: number;
    healthScore: number;
    mostProductiveDay: string;
}

export interface GitHubEvent {
    type: string;
    created_at: string;
    payload: {
        commits?: Array<any>;
    };
}