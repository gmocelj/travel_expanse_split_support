#!/usr/bin/env python3
"""Gzip size of build output, for a bundle-size sensor.

Usage: python3 .harness/tools/bundle_budget.py '<glob>' [more globs] [--budget-kb N] [--top N]
Prints:  bundle total_gz_kb=312.4 largest_gz_kb=98.1 files=37
Exit 1 when the total exceeds --budget-kb; exit 3 when no file matched (could not check:
build missing). Globs are relative to the current directory and support **.
Standard library only; Python 3.9+.
"""
from __future__ import annotations

import glob
import gzip
import sys


def main(argv):
    globs, budget, top, it = [], None, 5, iter(argv)
    for a in it:
        if a == "--budget-kb":
            budget = float(next(it))
        elif a == "--top":
            top = int(next(it))
        else:
            globs.append(a)
    files = sorted({f for g in globs for f in glob.glob(g, recursive=True)})
    if not files:
        print(f"bundle: no files match {globs} — build first")
        return 3
    sizes = []
    for f in files:
        with open(f, "rb") as fh:
            sizes.append((len(gzip.compress(fh.read(), 9)) / 1024.0, f))
    sizes.sort(reverse=True)
    total = sum(s for s, _ in sizes)
    for s, f in sizes[:top]:
        print(f"  {f}: {s:.1f} kB gz")
    print(f"bundle total_gz_kb={total:.1f} largest_gz_kb={sizes[0][0]:.1f} files={len(sizes)}")
    if budget is not None and total > budget:
        print(f"bundle: {total:.1f} kB gz exceeds budget {budget:.1f} kB — find what grew "
              "(new dependency? missing code splitting? assets inlined?) before raising the budget")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
