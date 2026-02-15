function iso(d) {
  return d.toISOString()
}

function daysAgo(n) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return iso(d)
}

function daysFromNow(n) {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return iso(d)
}

// ---- Teachers (5) ----
export const teachers = [
  {
    id: "t_01",
    name: "Sara Benali",
    email: "sara@hit.edu",
    password: "mock_password",
    createdAt: daysAgo(120),
    updatedAt: daysAgo(1),
  },
  {
    id: "t_02",
    name: "Youssef Karim",
    email: "youssef@hit.edu",
    password: "mock_password",
    createdAt: daysAgo(98),
    updatedAt: daysAgo(2),
  },
  {
    id: "t_03",
    name: "Lina Cherif",
    email: "lina@hit.edu",
    password: "mock_password",
    createdAt: daysAgo(140),
    updatedAt: daysAgo(8),
  },
  {
    id: "t_04",
    name: "Amine Dahmani",
    email: "amine@hit.edu",
    password: "mock_password",
    createdAt: daysAgo(35),
    updatedAt: daysAgo(4),
  },
  {
    id: "t_05",
    name: "Nadia Khellaf",
    email: "nadia@hit.edu",
    password: "mock_password",
    createdAt: daysAgo(60),
    updatedAt: daysAgo(3),
  },
]

export const activeTeacherId = "t_01"

// ---- Users (6: 5 students + 1 admin) ----
export const users = [
  {
    id: "u_01",
    fullName: "Omar Meziane",
    email: "omar.meziane@student.edu",
    grade: "Grade 7",
    uniqueCode: "OMR-7A-219",
    role: "STUDENT",
    googleId: null,
    createdAt: daysAgo(45),
    updatedAt: daysAgo(1),
  },
  {
    id: "u_02",
    fullName: "Ines Boudiaf",
    email: "ines.boudiaf@student.edu",
    grade: "Grade 7",
    uniqueCode: "INS-7B-113",
    role: "STUDENT",
    googleId: "google_mock_ines",
    createdAt: daysAgo(40),
    updatedAt: daysAgo(2),
  },
  {
    id: "u_03",
    fullName: "Khaled Saadi",
    email: "khaled.saadi@student.edu",
    grade: "Grade 8",
    uniqueCode: "KHD-8A-554",
    role: "STUDENT",
    googleId: null,
    createdAt: daysAgo(62),
    updatedAt: daysAgo(6),
  },
  {
    id: "u_04",
    fullName: "Meriem Farès",
    email: "meriem.fares@student.edu",
    grade: "Grade 8",
    uniqueCode: "MRM-8B-882",
    role: "STUDENT",
    googleId: null,
    createdAt: daysAgo(70),
    updatedAt: daysAgo(10),
  },
  {
    id: "u_05",
    fullName: "Yasmine Toumi",
    email: "yasmine.toumi@student.edu",
    grade: "Grade 9",
    uniqueCode: "YSM-9A-771",
    role: "STUDENT",
    googleId: "google_mock_yasmine",
    createdAt: daysAgo(25),
    updatedAt: daysAgo(1),
  },
  {
    id: "u_admin",
    fullName: "Admin Account",
    email: "admin@hit.edu",
    grade: "-",
    uniqueCode: "ADMIN-000",
    role: "ADMIN",
    googleId: null,
    createdAt: daysAgo(365),
    updatedAt: daysAgo(3),
  },
]

// ---- TeacherStudent (5) ----
export const teacherStudents = [
  { id: "ts_01", teacherId: activeTeacherId, userId: "u_01", createdAt: daysAgo(40) },
  { id: "ts_02", teacherId: activeTeacherId, userId: "u_02", createdAt: daysAgo(39) },
  { id: "ts_03", teacherId: activeTeacherId, userId: "u_03", createdAt: daysAgo(55) },
  { id: "ts_04", teacherId: activeTeacherId, userId: "u_04", createdAt: daysAgo(56) },
  { id: "ts_05", teacherId: activeTeacherId, userId: "u_05", createdAt: daysAgo(23) },
]

// ---- Goals (5) ----
export const goals = [
  {
    id: "g_01",
    name: "Reading Sprint",
    description: "Build consistency and comprehension with daily reading challenges.",
    duration: "4 weeks",
    domain: "Language Arts",
    teacherId: activeTeacherId,
    createdAt: daysAgo(30),
    updatedAt: daysAgo(2),
  },
  {
    id: "g_02",
    name: "Math Mastery",
    description: "Strengthen core skills through short, focused practice tasks.",
    duration: "6 weeks",
    domain: "Mathematics",
    teacherId: activeTeacherId,
    createdAt: daysAgo(28),
    updatedAt: daysAgo(1),
  },
  {
    id: "g_03",
    name: "Science Explorer",
    description: "Hands-on mini experiments and reflection notes.",
    duration: "3 weeks",
    domain: "Science",
    teacherId: activeTeacherId,
    createdAt: daysAgo(20),
    updatedAt: daysAgo(3),
  },
  {
    id: "g_04",
    name: "Creative Writing",
    description: "Weekly prompts + peer feedback to improve expression.",
    duration: "5 weeks",
    domain: "Writing",
    teacherId: activeTeacherId,
    createdAt: daysAgo(18),
    updatedAt: daysAgo(5),
  },
  {
    id: "g_05",
    name: "History Quest",
    description: "Mini quests with timelines, summaries, and key events.",
    duration: "4 weeks",
    domain: "History",
    teacherId: activeTeacherId,
    createdAt: daysAgo(12),
    updatedAt: daysAgo(2),
  },
]

// ---- Tasks (10) ----
export const tasks = [
  {
    id: "task_01",
    title: "10-Minute Reading",
    description: "Read any book for 10 minutes and write 2 key points.",
    deadline: daysFromNow(2),
    taskKey: "READ-10",
    isUsedKey: true,
    goalId: "g_01",
    createdAt: daysAgo(10),
    updatedAt: daysAgo(2),
  },
  {
    id: "task_02",
    title: "Vocabulary Builder",
    description: "Add 5 new words and use each in a sentence.",
    deadline: daysFromNow(4),
    taskKey: "VOC-5",
    isUsedKey: false,
    goalId: "g_01",
    createdAt: daysAgo(9),
    updatedAt: daysAgo(1),
  },
  {
    id: "task_03",
    title: "Daily Fractions",
    description: "Complete 12 fraction questions (mixed difficulty).",
    deadline: daysFromNow(1),
    taskKey: "FRAC-12",
    isUsedKey: true,
    goalId: "g_02",
    createdAt: daysAgo(8),
    updatedAt: daysAgo(1),
  },
  {
    id: "task_04",
    title: "Speed Drill",
    description: "Solve 20 quick arithmetic questions in under 10 minutes.",
    deadline: daysFromNow(3),
    taskKey: "SPD-20",
    isUsedKey: false,
    goalId: "g_02",
    createdAt: daysAgo(7),
    updatedAt: daysAgo(1),
  },
  {
    id: "task_05",
    title: "Mini Lab Log",
    description: "Observe something at home and log your hypothesis + result.",
    deadline: daysFromNow(5),
    taskKey: "LAB-LOG",
    isUsedKey: true,
    goalId: "g_03",
    createdAt: daysAgo(6),
    updatedAt: daysAgo(2),
  },
  {
    id: "task_06",
    title: "Science Quiz",
    description: "Complete the weekly quiz and share one thing you learned.",
    deadline: daysFromNow(6),
    taskKey: "SCI-QUIZ",
    isUsedKey: false,
    goalId: "g_03",
    createdAt: daysAgo(6),
    updatedAt: daysAgo(1),
  },
  {
    id: "task_07",
    title: "Prompt: The Hidden Door",
    description: "Write 200–300 words using the prompt and add a title.",
    deadline: daysFromNow(4),
    taskKey: "WRITE-DOOR",
    isUsedKey: true,
    goalId: "g_04",
    createdAt: daysAgo(5),
    updatedAt: daysAgo(1),
  },
  {
    id: "task_08",
    title: "Peer Feedback",
    description: "Give constructive feedback to 2 classmates.",
    deadline: daysFromNow(7),
    taskKey: "PEER-2",
    isUsedKey: false,
    goalId: "g_04",
    createdAt: daysAgo(4),
    updatedAt: daysAgo(1),
  },
  {
    id: "task_09",
    title: "Timeline Builder",
    description: "Create a 6-point timeline about the topic of the week.",
    deadline: daysFromNow(3),
    taskKey: "TIME-6",
    isUsedKey: true,
    goalId: "g_05",
    createdAt: daysAgo(3),
    updatedAt: daysAgo(1),
  },
  {
    id: "task_10",
    title: "Key Events Summary",
    description: "Summarize 3 key events in your own words.",
    deadline: daysFromNow(2),
    taskKey: "HIS-3",
    isUsedKey: false,
    goalId: "g_05",
    createdAt: daysAgo(2),
    updatedAt: daysAgo(1),
  },
]

// ---- UserTasks (>=5) ----
export const userTasks = [
  {
    id: "ut_01",
    userId: "u_01",
    taskId: "task_01",
    status: "COMPLETED",
    keySubmitted: "READ-10",
    completedAt: daysAgo(1),
    note: "Nice summary, keep it up.",
    createdAt: daysAgo(2),
    updatedAt: daysAgo(1),
  },
  {
    id: "ut_02",
    userId: "u_02",
    taskId: "task_01",
    status: "IN_PROGRESS",
    keySubmitted: null,
    completedAt: null,
    note: null,
    createdAt: daysAgo(2),
    updatedAt: daysAgo(1),
  },
  {
    id: "ut_03",
    userId: "u_03",
    taskId: "task_03",
    status: "COMPLETED",
    keySubmitted: "FRAC-12",
    completedAt: daysAgo(2),
    note: "Great accuracy!",
    createdAt: daysAgo(3),
    updatedAt: daysAgo(2),
  },
  {
    id: "ut_04",
    userId: "u_04",
    taskId: "task_05",
    status: "REJECTED",
    keySubmitted: "LAB-LOG",
    completedAt: null,
    note: "Please add a clearer hypothesis.",
    createdAt: daysAgo(2),
    updatedAt: daysAgo(1),
  },
  {
    id: "ut_05",
    userId: "u_05",
    taskId: "task_07",
    status: "COMPLETED",
    keySubmitted: "WRITE-DOOR",
    completedAt: daysAgo(1),
    note: "Excellent title and pacing.",
    createdAt: daysAgo(2),
    updatedAt: daysAgo(1),
  },
  {
    id: "ut_06",
    userId: "u_01",
    taskId: "task_09",
    status: "PENDING",
    keySubmitted: null,
    completedAt: null,
    note: null,
    createdAt: daysAgo(1),
    updatedAt: daysAgo(1),
  },
]

// ---- Badges (5) ----
export const badges = [
  {
    id: "b_01",
    name: "First Steps",
    description: "Complete your first task.",
    iconPath: "/badges/first-steps.svg",
    minXpRequired: 20,
    createdAt: daysAgo(120),
    updatedAt: daysAgo(30),
  },
  {
    id: "b_02",
    name: "Consistency",
    description: "Complete tasks 3 days in a row.",
    iconPath: "/badges/consistency.svg",
    minXpRequired: 60,
    createdAt: daysAgo(120),
    updatedAt: daysAgo(30),
  },
  {
    id: "b_03",
    name: "Speed Runner",
    description: "Complete a task before the deadline.",
    iconPath: "/badges/speed.svg",
    minXpRequired: 90,
    createdAt: daysAgo(120),
    updatedAt: daysAgo(30),
  },
  {
    id: "b_04",
    name: "Top Performer",
    description: "Reach the top 3 on the leaderboard.",
    iconPath: "/badges/top.svg",
    minXpRequired: 140,
    createdAt: daysAgo(120),
    updatedAt: daysAgo(30),
  },
  {
    id: "b_05",
    name: "Legend",
    description: "Reach 200 XP.",
    iconPath: "/badges/legend.svg",
    minXpRequired: 200,
    createdAt: daysAgo(120),
    updatedAt: daysAgo(30),
  },
]

// ---- UserBadges (>=5) ----
export const userBadges = [
  { id: "ub_01", userId: "u_01", badgeId: "b_01", createdAt: daysAgo(10) },
  { id: "ub_02", userId: "u_03", badgeId: "b_01", createdAt: daysAgo(12) },
  { id: "ub_03", userId: "u_05", badgeId: "b_01", createdAt: daysAgo(8) },
  { id: "ub_04", userId: "u_05", badgeId: "b_02", createdAt: daysAgo(6) },
  { id: "ub_05", userId: "u_03", badgeId: "b_02", createdAt: daysAgo(7) },
]

// ---- Contacts (5) ----
export const contacts = [
  {
    id: "c_01",
    name: "Parent of Omar",
    email: "parent.omar@mail.com",
    subject: "Homework schedule",
    message: "Could you share the weekly schedule for tasks? Omar wants to plan ahead.",
    createdAt: daysAgo(6),
  },
  {
    id: "c_02",
    name: "Parent of Ines",
    email: "ines.parent@mail.com",
    subject: "Account access",
    message: "Ines can't log in on her tablet. Any tips?",
    createdAt: daysAgo(5),
  },
  {
    id: "c_03",
    name: "School Admin",
    email: "admin@school.edu",
    subject: "Monthly report",
    message: "Please send the progress overview for Grade 8 by end of week.",
    createdAt: daysAgo(4),
  },
  {
    id: "c_04",
    name: "Parent of Meriem",
    email: "meriem.parent@mail.com",
    subject: "Task feedback",
    message: "Thanks for the feedback on the lab log. Meriem will resubmit today.",
    createdAt: daysAgo(3),
  },
  {
    id: "c_05",
    name: "Parent of Yasmine",
    email: "yasmine.parent@mail.com",
    subject: "Badge system",
    message: "Love the badges! Can you explain how XP is earned? ",
    createdAt: daysAgo(2),
  },
]

// ---- Simple gamification logic helpers (UI-facing) ----
export function getUserCompletedTasksCount(userId) {
  return userTasks.filter((ut) => ut.userId === userId && ut.status === "COMPLETED").length
}

export function getUserBadgesCount(userId) {
  return userBadges.filter((ub) => ub.userId === userId).length
}

export function getUserXp(userId) {
  // XP model for UI: 25 per completed task + 15 per badge.
  return getUserCompletedTasksCount(userId) * 25 + getUserBadgesCount(userId) * 15
}

export function isBadgeUnlockedForUser(userId, badgeId) {
  const badge = badges.find((b) => b.id === badgeId)
  if (!badge) return false
  return getUserXp(userId) >= badge.minXpRequired
}

export const mockDb = {
  users,
  teachers,
  goals,
  tasks,
  userTasks,
  badges,
  userBadges,
  contacts,
  teacherStudents,
}
