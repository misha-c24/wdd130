const SCHEDULE_WEEK_DATA = [
  {
    dayName: "Mon",
    date: "16",
    events: []
  },
  {
    dayName: "Tue",
    date: "17",
    events: [
      {
        title: "Board Games!",
        shortTime: "7:00 PM",
        time: "7:00 PM - 10:00 PM",
        location: "MC 386"
      }
    ]
  },
  {
    dayName: "Wed",
    date: "18",
    events: []
  },
  {
    dayName: "Thu",
    date: "19",
    events: []
  },
  {
    dayName: "Fri",
    date: "20",
    events: []
  },
  {
    dayName: "Sat",
    date: "21",
    events: [
      {
        title: "MTG Commander",
        shortTime: "3:00 PM",
        time: "3:00 PM",
        location: "MC 386"
      }
    ]
  }
];

const MONTHLY_EVENTS = [
  { id: "nov-3-bg", date: "2026-11-03", title: "Board Games!", time: "7:00 PM", location: "MC 386", rsvps: 2, isMtg: false },
  { id: "nov-10-bg", date: "2026-11-10", title: "Board Games!", time: "7:00 PM", location: "MC 386", rsvps: 2, isMtg: false },
  { id: "nov-17-bg", date: "2026-11-17", title: "Board Games!", time: "7:00 PM", location: "MC 386", rsvps: 2, isMtg: false },
  { id: "nov-24-bg", date: "2026-11-24", title: "Board Games!", time: "7:00 PM", location: "MC 386", rsvps: 2, isMtg: false },

  { id: "dec-1-bg", date: "2026-12-01", title: "Board Games!", time: "7:00 PM", location: "MC 386", rsvps: 2, isMtg: false },
  {
    id: "dec-12-mtg",
    date: "2026-12-12",
    title: "MTG Commander",
    time: "2:00 PM",
    location: "University Courtyard Clubhouse",
    rsvps: 2,
    isMtg: true,
    bringInfo: "Bring your Commander deck, sleeves, and dice if you have them—loaner decks, playmats, and dice are also available."
  },
  { id: "dec-15-bg", date: "2026-12-15", title: "Board Games!", time: "7:00 PM", location: "MC 386", rsvps: 2, isMtg: false },
  { id: "jan-5-bg", date: "2027-01-05", title: "Board Games!", time: "7:00 PM", location: "MC 386", rsvps: 2, isMtg: false },
  { id: "jan-12-bg", date: "2027-01-12", title: "Board Games!", time: "7:00 PM", location: "MC 386", rsvps: 2, isMtg: false },
  { id: "jan-19-bg", date: "2027-01-19", title: "Board Games!", time: "7:00 PM", location: "MC 386", rsvps: 2, isMtg: false },
  { id: "jan-26-bg", date: "2027-01-26", title: "Board Games!", time: "7:00 PM", location: "MC 386", rsvps: 2, isMtg: false }
];