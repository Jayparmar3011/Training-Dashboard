export const calculateSessionLoads = (sessions) => {
  return sessions.map((session) => {
    const load = session.duration * session.rpe;

    return {
      ...session,
      load,
    };
  });
};


export const calculateDailyLoads = (sessionLoads) => {
  const dailyLoads = {};

  sessionLoads.forEach((session) => {
    const date = session.date;

    if (!dailyLoads[date]) {
      dailyLoads[date] = 0;
    }

    dailyLoads[date] += session.load;
  });

  return Object.keys(dailyLoads).map((date) => {
    return {
      date,
      load: dailyLoads[date],
    };
  });
};


export const calculateWeeklyTotal = (sessionLoads) => {
  let total = 0;

  sessionLoads.forEach((session) => {
    total += session.load;
  });

  return total;
};

export const calculateTypeLoads = (sessionLoads) => {
  const typeLoads = {};

  sessionLoads.forEach((session) => {
    const type = session.type;

    if (!typeLoads[type]) {
      typeLoads[type] = 0;
    }

    typeLoads[type] += session.load;
  });

  return typeLoads;
};

export const sessions = [
  { date: "2026-03-09", type: "Active Recovery", duration: 35, rpe: 3 },
  { date: "2026-03-10", type: "Strength/Power", duration: 60, rpe: 7 },
  { date: "2026-03-10", type: "Endurance/Metabolic", duration: 30, rpe: 6 },
  { date: "2026-03-12", type: "Technical/Tactical", duration: 80, rpe: 7 },
  { date: "2026-03-12", type: "Physiotherapy", duration: 25, rpe: 2 },
  { date: "2026-03-13", type: "Strength/Power", duration: 60, rpe: 8 },
  { date: "2026-03-13", type: "Endurance/Metabolic", duration: 40, rpe: 7 },
  { date: "2026-03-13", type: "Active Recovery", duration: 20, rpe: 2 },
  { date: "2026-02-14", type: "Technical/Tactical", duration: 90, rpe: 8 },
  { date: "2026-03-14", type: "Active Recovery", duration: 25, rpe: 2 },
  { date: "2026-03-16", type: "Competition", duration: 90, rpe: 9 },
  { date: "2026-03-17", type: "Active Recovery", duration: 40, rpe: 3 },
  { date: "2026-03-18", type: "Strength/Power", duration: 55, rpe: 7 },
  { date: "2026-03-18", type: "Technical/Tactical", duration: 35, rpe: 6 },
  { date: "2026-03-19", type: "Endurance/Metabolic", duration: 60, rpe: 8 },
  { date: "2026-03-19", type: "Active Recovery", duration: 20, rpe: 2 },
  { date: "2026-03-20", type: "Strength/Power", duration: 70, rpe: -4 },
  { date: "2026-03-20", type: "Technical/Tactical", duration: 45, rpe: 7 },
  { date: "2026-03-23", type: "Competition", duration: 90, rpe: 8 },
  { date: "2026-03-23", type: "Physiotherapy", duration: 20, rpe: 2 },
  { date: "2026-03-24", type: "Active Recovery", duration: 35, rpe: 3 },
  { date: "2026-03-25", type: "Strength/Power", duration: 65, rpe: 8 },
  { date: "2026-03-25", type: "Endurance/Metabolic", duration: 40, rpe: 6 },
  { date: "2026-03-27", type: "Technical/Tactical", duration: 75, rpe: 7 },
  { date: "2026-03-27", type: "Strength/Power", duration: 45, rpe: 8 },
  { date: "2026-03-27", type: "Physiotherapy", duration: 20, rpe: 2 },
  { date: "2026-03-28", type: "Endurance/Metabolic", duration: 55, rpe: 7 },
  { date: "2026-03-28", type: "Technical/Tactical", duration: 30, rpe: 6 },
  { date: "2026-03-30", type: "Competition", duration: 90, rpe: 9 },
  { date: "2026-03-30", type: "Active Recovery", duration: 20, rpe: 2 },
  { date: "2026-03-31", type: "Technical/Tactical", duration: 55, rpe: 7 },
  { date: "2026-03-31", type: "Strength/Power", duration: 50, rpe: 8 },
  { date: "2026-03-31", type: "Physiotherapy", duration: 20, rpe: 3 },
  { date: "2026-04-02", type: "Strength/Power", duration: 65, rpe: 7 },
  { date: "2026-04-02", type: "Technical/Tactical", duration: 30, rpe: 5 },
  { date: "2026-04-04", type: "Endurance/Metabolic", duration: 50, rpe: 8 },
  { date: "2026-04-04", type: "Active Recovery", duration: 20, rpe: 2 },
  { date: "2026-04-05", type: "Strength/Power", duration: 70, rpe: 8 },
  { date: "2026-04-05", type: "Technical/Tactical", duration: 40, rpe: 6 },
  { date: "2026-04-05", type: "Physiotherapy", duration: 20, rpe: 3 },
];