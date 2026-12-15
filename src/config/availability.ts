/**
 * ============================================================
 *  APPOINTMENT AVAILABILITY — EDIT HERE
 *  Days: 0 = Sunday … 6 = Saturday. Times are 24h, America/Chicago.
 * ============================================================
 */
export const scheduling = {
  /**
   * 'native'   → built-in calendar (this site). If Google Calendar credentials are set,
   *              busy times are checked and events are created automatically.
   * 'calendly' → step 3 embeds your Calendly event (NEXT_PUBLIC_CALENDLY_URL).
   */
  provider: 'native' as 'native' | 'calendly',

  /**
   * When true AND Google Calendar is connected, bookings are confirmed instantly
   * (after a live free/busy check). Otherwise every booking is saved as
   * "pending" and staff confirm it from the dashboard. Never falsely confirms.
   */
  autoConfirmWhenCalendarConnected: true,

  timeZone: 'America/Chicago',
  consultationMinutes: 30,
  travelBufferMinutes: 45,
  minimumNoticeHours: 24,
  bookingWindowDays: 45,
  reminderHoursBefore: 24,

  weeklyHours: {
    0: [],
    1: [['16:00', '19:00']],
    2: [['16:00', '19:00']],
    3: [['16:00', '19:00']],
    4: [['16:00', '19:00']],
    5: [['16:00', '19:00']],
    6: [['08:00', '14:00']],
  } as Record<number, [string, string][]>,

  /** Dates you are closed, 'YYYY-MM-DD' */
  blackoutDates: [] as string[],
};
