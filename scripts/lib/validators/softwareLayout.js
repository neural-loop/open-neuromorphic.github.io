"use strict";

const fs = require('fs/promises');
const path = require('path');
const { pathExists, toPosixRel } = require('../utils');

async function collectBundleDirSlugs(dir) {
  const slugs = new Set();
  if (!(await pathExists(dir))) return slugs;
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory() && (await pathExists(path.join(dir, entry.name, 'index.md')))) {
      slugs.add(entry.name);
    }
  }
  return slugs;
}

async function collectHardwareLayout(root, hardwareDir) {
  const hardwareSlugs = new Set();
  const slugToRel = new Map();
  const errors = [];

  if (!(await pathExists(hardwareDir))) {
    return { hardwareSlugs, errors };
  }

  const scanDir = async (dir, allowedBranches = new Set()) => {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const entryDir = path.join(dir, entry.name);
      const leafPath = path.join(entryDir, 'index.md');
      const branchPath = path.join(entryDir, '_index.md');
      if (await pathExists(leafPath)) {
        const rel = toPosixRel(root, leafPath);
        if (slugToRel.has(entry.name)) {
          errors.push([
            rel,
            `duplicate hardware slug ${JSON.stringify(entry.name)} (already defined at ${slugToRel.get(entry.name)})`,
          ]);
        } else {
          slugToRel.set(entry.name, rel);
          hardwareSlugs.add(entry.name);
        }
      } else if (allowedBranches.has(entry.name) && (await pathExists(branchPath))) {
        await scanDir(entryDir, new Set(['event-cameras']));
      }
    }
  };

  await scanDir(hardwareDir, new Set(['sensors']));
  return { hardwareSlugs, errors };
}

async function collectSoftwareLayout(root, softwareDir) {
  const categorySlugs = new Set();
  const softwareSlugs = new Set();
  const slugToRel = new Map();
  const errors = [];

  if (!(await pathExists(softwareDir))) {
    return { categorySlugs, softwareSlugs, errors };
  }

  const topEntries = await fs.readdir(softwareDir, { withFileTypes: true });
  for (const entry of topEntries) {
    if (!entry.isDirectory()) continue;
    const catDir = path.join(softwareDir, entry.name);
    const hasBranch = await pathExists(path.join(catDir, '_index.md'));
    const hasLeaf = await pathExists(path.join(catDir, 'index.md'));

    if (hasLeaf) {
      errors.push([
        toPosixRel(root, path.join(catDir, 'index.md')),
        'software bundle must live inside a home category directory (software/<category>/<slug>/index.md)',
      ]);
      continue;
    }
    if (!hasBranch) {
      errors.push([
        toPosixRel(root, catDir),
        'directory directly under software/ must contain _index.md as a category section',
      ]);
      continue;
    }

    categorySlugs.add(entry.name);
    const subEntries = await fs.readdir(catDir, { withFileTypes: true });
    for (const sub of subEntries) {
      const subPath = path.join(catDir, sub.name);
      if (sub.isDirectory()) {
        const leafPath = path.join(subPath, 'index.md');
        if (!(await pathExists(leafPath))) {
          errors.push([toPosixRel(root, subPath), 'software bundle directory is missing index.md']);
          continue;
        }
        if (sub.name === entry.name || categorySlugs.has(sub.name)) {
          errors.push([toPosixRel(root, leafPath), `software slug ${JSON.stringify(sub.name)} collides with a category slug`]);
        }
        if (slugToRel.has(sub.name)) {
          errors.push([
            toPosixRel(root, leafPath),
            `duplicate software slug ${JSON.stringify(sub.name)} (already defined at ${slugToRel.get(sub.name)})`,
          ]);
        } else {
          slugToRel.set(sub.name, toPosixRel(root, leafPath));
          softwareSlugs.add(sub.name);
        }
      } else if (sub.name.endsWith('.md') && sub.name !== '_index.md') {
        errors.push([toPosixRel(root, subPath), 'software entries must be leaf bundles (<slug>/index.md)']);
      }
    }
  }

  for (const slug of softwareSlugs) {
    if (categorySlugs.has(slug)) {
      errors.push([slugToRel.get(slug), `software slug ${JSON.stringify(slug)} collides with a category slug`]);
    }
  }

  return { categorySlugs, softwareSlugs, errors };
}

module.exports = {
  collectBundleDirSlugs,
  collectHardwareLayout,
  collectSoftwareLayout,
};
