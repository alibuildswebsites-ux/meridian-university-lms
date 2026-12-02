export type DemoRole = "student" | "faculty" | "admin";

export const STUDENT_PROFILE = { name: "Alex Morgan", programme: "BSc Computer Science", studentId: "MU-2026-0148", term: "Spring 2027", year: "Year 2" };

export const DEMO_COURSES = [
  { code: "CSC204", title: "Data Structures & Algorithms", instructor: "Dr. Elena Park", progress: 72, next: "Trees and graph traversal", color: "purple", credits: 4, nextClass: "Today · 11:00" },
  { code: "MAT218", title: "Discrete Mathematics", instructor: "Prof. Samuel Reed", progress: 58, next: "Relations and functions", color: "blue", credits: 3, nextClass: "Today · 14:00" },
  { code: "CSC220", title: "Human-Computer Interaction", instructor: "Dr. Priya Nair", progress: 84, next: "Prototype evaluation", color: "emerald", credits: 3, nextClass: "Tomorrow · 09:30" },
  { code: "STA201", title: "Probability & Statistics", instructor: "Dr. Omar Haddad", progress: 41, next: "Sampling distributions", color: "amber", credits: 3, nextClass: "Thu · 13:00" },
];

export const DEMO_ASSIGNMENTS = [
  { id: "ASG-204-04", course: "CSC204", title: "Graph traversal analysis", due: "Today · 23:59", dueSort: 1, status: "To do" as const, points: "20 pts", type: "Written task" },
  { id: "ASG-218-02", course: "MAT218", title: "Proof techniques worksheet", due: "Tomorrow · 17:00", dueSort: 2, status: "To do" as const, points: "15 pts", type: "Problem set" },
  { id: "ASG-220-03", course: "CSC220", title: "Usability test reflection", due: "Submitted · Nov 29", dueSort: 3, status: "Submitted" as const, points: "25 pts", type: "Reflection" },
  { id: "ASG-201-01", course: "STA201", title: "Exploratory data report", due: "Graded · Nov 26", dueSort: 4, status: "Graded" as const, points: "30 pts", type: "Report" },
  { id: "ASG-204-02", course: "CSC204", title: "Complexity analysis quiz", due: "Overdue · Nov 24", dueSort: 5, status: "Overdue" as const, points: "10 pts", type: "Quiz" },
];

export const DEMO_SCHEDULE = [
  { time: "09:30", end: "10:45", title: "Studio consultation", course: "CSC220 · HCI", place: "Design Lab 02", kind: "Studio" },
  { time: "11:00", end: "12:15", title: "Data Structures & Algorithms", course: "CSC204 · Lecture", place: "Lecture Hall B", kind: "Lecture" },
  { time: "14:00", end: "15:15", title: "Discrete Mathematics", course: "MAT218 · Tutorial", place: "Room 3.14", kind: "Tutorial" },
];

export const DEMO_GRADES = [
  { code: "CSC204", title: "Data Structures & Algorithms", assessments: [{ name: "Weekly labs", score: "18 / 20" }, { name: "Mid-term test", score: "42 / 50" }, { name: "Graph analysis", score: "Pending" }], overall: "84%", letter: "A-", state: "Current estimate" },
  { code: "MAT218", title: "Discrete Mathematics", assessments: [{ name: "Problem sets", score: "24 / 30" }, { name: "Mid-term test", score: "35 / 50" }, { name: "Proof worksheet", score: "Pending" }], overall: "76%", letter: "B+", state: "Current estimate" },
  { code: "CSC220", title: "Human-Computer Interaction", assessments: [{ name: "Studio work", score: "28 / 30" }, { name: "Research log", score: "19 / 20" }, { name: "Prototype review", score: "Pending" }], overall: "91%", letter: "A", state: "Current estimate" },
];

export const DEMO_RESOURCES = [
  { title: "Algorithm analysis quick reference", course: "CSC204", type: "PDF guide", size: "1.8 MB", updated: "Nov 28" },
  { title: "Graph theory lecture slides", course: "CSC204", type: "Slides", size: "4.2 MB", updated: "Nov 27" },
  { title: "Relations and functions problem bank", course: "MAT218", type: "Worksheet", size: "860 KB", updated: "Nov 25" },
  { title: "Usability testing field notes", course: "CSC220", type: "Template", size: "420 KB", updated: "Nov 23" },
  { title: "Probability distributions reference", course: "STA201", type: "Reading", size: "2.1 MB", updated: "Nov 21" },
];

export const DEMO_MESSAGES = [
  { id: "msg-1", sender: "Dr. Elena Park", role: "CSC204 · Course instructor", subject: "Updated office hours this week", preview: "I have added an additional consultation slot on Thursday for graph theory questions.", time: "10:12", unread: true },
  { id: "msg-2", sender: "Student Services", role: "University notice", subject: "Spring term orientation resources", preview: "The orientation checklist and student guide are now available in the campus resources area.", time: "Yesterday", unread: true },
  { id: "msg-3", sender: "Prof. Samuel Reed", role: "MAT218 · Course instructor", subject: "Proof worksheet feedback", preview: "Your latest worksheet feedback is available. Review the comments before the next tutorial.", time: "Nov 29", unread: false },
];

export const FACULTY_COURSES = [
  { code: "CSC204", title: "Data Structures & Algorithms", section: "Section A · Year 2", students: 34, progress: 72, pending: 8 },
  { code: "CSC310", title: "Systems Programming", section: "Section B · Year 3", students: 28, progress: 61, pending: 5 },
  { code: "CSC112", title: "Introduction to Computing", section: "Section A · Year 1", students: 42, progress: 88, pending: 2 },
];

export const ADMIN_METRICS = [
  { label: "Active students", value: "2,480", change: "+4.8% this term" },
  { label: "Teaching faculty", value: "186", change: "Across 5 schools" },
  { label: "Active courses", value: "214", change: "Spring 2027" },
  { label: "Applications", value: "642", change: "Illustrative intake data" },
];
