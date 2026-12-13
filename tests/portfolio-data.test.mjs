import assert from "node:assert/strict";
import test from "node:test";

import { projects, socialMedia } from "../data/index.ts";

const expectedRepositories = [
  "https://github.com/Silence91169/TradeLab",
  "https://github.com/Silence91169/order-book-imbalance-study",
  "https://github.com/Silence91169/pneumonia-screening-ml-dl",
  "https://github.com/Silence91169/MediVault",
  "https://github.com/Silence91169/CN_Private-Service_Project",
  "https://github.com/Silence91169/GeoVal",
];

test("features the six audited repositories in recommendation order", () => {
  assert.deepEqual(
    projects.map((project) => project.link),
    expectedRepositories,
  );
  assert.equal(new Set(projects.map((project) => project.id)).size, projects.length);
});

test("keeps evidence, attribution, and review links explicit", () => {
  assert.equal(projects.filter((project) => project.scope.startsWith("Original")).length, 2);
  assert.equal(projects.filter((project) => project.scope.startsWith("Group")).length, 4);

  for (const project of projects) {
    assert.match(project.scope, /^(Original|Group) · /);
    assert.ok(project.des.length >= 60, `${project.title} needs a useful summary`);
    assert.ok(project.evidence.length >= 60, `${project.title} needs verifiable evidence`);
    assert.ok(project.tags.length >= 3, `${project.title} needs technology context`);
    assert.equal(new URL(project.link).hostname, "github.com");
    assert.match(project.reviewLink, /^https:\/\/github\.com\/Silence91169\/.+\/pull\/\d+$/);
  }
});

test("publishes only specific official profile destinations", () => {
  assert.deepEqual(
    socialMedia.map(({ name }) => name),
    ["GitHub", "LinkedIn", "LeetCode", "Codeforces"],
  );

  for (const profile of socialMedia) {
    const url = new URL(profile.link);
    assert.equal(url.protocol, "https:");
    assert.notEqual(url.pathname, "/", `${profile.name} must not link to a generic home page`);
  }
});
