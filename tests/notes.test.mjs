import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { findNotes, notes } from "../src/data/notes.js";
import { subjectData } from "../src/data/sub.js";

test("each sheet has its own PDF and matches the subject directory", () => {
  assert.equal(new Set(notes.map(n => n.id)).size, notes.length);
  for (const n of notes) {
    if (n.semester) assert.ok(subjectData[n.semester].theory.includes(n.subject));
    const data = readFileSync("public/notes/"+n.id+".pdf","latin1");
    assert.ok(data.startsWith("%PDF-") && data.trim().endsWith("%%EOF"));
    assert.ok(n.question && n.answer && n.example);
  }
});
test("filters intersect and respect an empty bookmark list", () => {
  assert.deepEqual(findNotes("  SQL  cs203 ", "2-1", ["sql"]).map(n=>n.id), ["sql"]);
  assert.equal(findNotes("SQL", "3-2").length, 0);
  assert.equal(findNotes("", "", []).length, 0);
  assert.equal(findNotes("", "").length, notes.length);
  assert.equal(findNotes("not-found", "").length, 0);
});
test("subject links exclude incidental mentions", () => {
  assert.deepEqual(findNotes("Python", "").map(n => n.id), ["python"]);
});
