"use strict";

const express = require("express");
const store = require("../store");

const router = express.Router();

/** List candidates for a company. */
router.get("/companies/:companyId/candidates", (req, res) => {
  const company = store.getCompany(req.params.companyId);
  if (!company) return res.status(404).json({ error: "company_not_found" });

  res.json({
    company: { id: company.id, name: company.name },
    candidates: store.listCandidates(company.id),
  });
});

/** Read one candidate. */
router.get("/candidates/:id", (req, res) => {
  const candidate = store.getCandidate(req.params.id);
  if (!candidate) return res.status(404).json({ error: "candidate_not_found" });
  res.json({ candidate });
});

/**
 * Move a candidate to the next stage.
 *
 * TODO: when a candidate reaches a stage that needs an interview, we currently
 * email the recruiter and they arrange it by hand. This is where scheduling
 * should kick in automatically.
 */
router.post("/candidates/:id/advance", (req, res) => {
  const candidate = store.getCandidate(req.params.id);
  if (!candidate) return res.status(404).json({ error: "candidate_not_found" });

  const order = store.stages.map((s) => s.key);
  const next = order[order.indexOf(candidate.stage) + 1];
  if (!next) return res.status(409).json({ error: "already_at_final_stage" });

  candidate.stage = next;
  const stage = store.getStage(next);
  const panel = store.listUsersForCompany(candidate.companyId, stage.panelRoles);

  res.json({
    candidate,
    stage,
    panel,
    scheduling: "manual",
  });
});

module.exports = router;
