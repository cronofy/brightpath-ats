"use strict";

require("dotenv").config();

const express = require("express");
const candidates = require("./routes/candidates");

const app = express();

app.use(express.json());

app.get("/health", (req, res) => res.json({ ok: true, service: "brightpath-ats" }));

app.use("/api", candidates);

app.use((err, req, res, next) => {
  console.error("[error]", err);
  res.status(500).json({ error: "internal_error" });
});

const port = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(port, () => console.log(`brightpath-ats listening on :${port}`));
}

module.exports = app;
