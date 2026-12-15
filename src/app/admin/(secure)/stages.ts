export const STAGES = ['New Lead', 'Contacted', 'Consultation Scheduled', 'Estimate Sent', 'Installation Scheduled', 'Completed', 'Follow-Up', 'Lost Lead'] as const;
export type Stage = (typeof STAGES)[number];
