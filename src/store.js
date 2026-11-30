"use strict";

/**
 * In-memory stand-in for the database. Shapes match the real schema closely
 * enough for development.
 *
 * A `company` is one of our customers. Each has `users` (their recruiters and
 * interviewers) and `candidates` moving through `stages`.
 */

const companies = new Map([
  [
    "cmp_8841",
    {
      id: "cmp_8841",
      name: "Globex Engineering",
      timezone: "America/Chicago",
      locale: "en",
      plan: "growth",
    },
  ],
  [
    "cmp_9120",
    {
      id: "cmp_9120",
      name: "Initech",
      timezone: "Europe/London",
      locale: "en",
      plan: "starter",
    },
  ],
]);

const users = new Map([
  ["usr_1001", { id: "usr_1001", companyId: "cmp_8841", name: "Hiring Manager", email: "hm@globex.example", role: "hiring_manager" }],
  ["usr_1002", { id: "usr_1002", companyId: "cmp_8841", name: "Staff Engineer", email: "eng@globex.example", role: "interviewer" }],
  ["usr_1003", { id: "usr_1003", companyId: "cmp_8841", name: "Recruiter", email: "rec@globex.example", role: "recruiter" }],
  ["usr_2001", { id: "usr_2001", companyId: "cmp_9120", name: "Talent Lead", email: "talent@initech.example", role: "recruiter" }],
]);

const candidates = new Map([
  ["cnd_5501", { id: "cnd_5501", companyId: "cmp_8841", name: "A. Candidate", email: "a.candidate@example.com", roleTitle: "Senior Backend Engineer", stage: "phone_screen" }],
  ["cnd_5502", { id: "cnd_5502", companyId: "cmp_8841", name: "B. Candidate", email: "b.candidate@example.com", roleTitle: "Senior Backend Engineer", stage: "technical_interview" }],
]);

/** Interview stages, in order. Each names who should be on the panel. */
const stages = [
  { key: "phone_screen", label: "Phone screen", minutes: 30, panelRoles: ["recruiter"] },
  { key: "technical_interview", label: "Technical interview", minutes: 60, panelRoles: ["interviewer"] },
  { key: "final_panel", label: "Final panel", minutes: 90, panelRoles: ["interviewer", "hiring_manager"] },
];

/**
 * Scheduled interviews. Today this is written by hand after someone emails the
 * candidate back and forth. This is the part we want Cronofy to take over.
 */
const interviews = new Map();

function getCompany(id) {
  return companies.get(id) || null;
}

function listCompanies() {
  return [...companies.values()];
}

function listUsersForCompany(companyId, roles) {
  return [...users.values()].filter(
    (u) => u.companyId === companyId && (!roles || roles.includes(u.role)),
  );
}

function getCandidate(id) {
  return candidates.get(id) || null;
}

function listCandidates(companyId) {
  return [...candidates.values()].filter((c) => c.companyId === companyId);
}

function getStage(key) {
  return stages.find((s) => s.key === key) || null;
}

function saveInterview(interview) {
  interviews.set(interview.id, interview);
  return interview;
}

function getInterview(id) {
  return interviews.get(id) || null;
}

module.exports = {
  getCompany,
  listCompanies,
  listUsersForCompany,
  getCandidate,
  listCandidates,
  getStage,
  stages,
  saveInterview,
  getInterview,
};
