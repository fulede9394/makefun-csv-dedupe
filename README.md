# Fastest CSV Dedupe Sprint in Node

[![make.fun](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/fulede9394/makefun-csv-dedupe/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/fulede9394/makefun-csv-dedupe/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

`main.ts` writes the entry program to `entry.txt`: a short Node program
(`main.mjs`) that deduplicates CSV rows.

Approach: one read of the single `/input/<id>.in` file, split into lines,
drop one trailing empty line, keep the header once unchanged, then a single
pass over the data rows with a `Set` of whole lines — first occurrence wins,
original order preserved — and one write to `/output/<id>.out` with every
line newline-terminated. No dependencies, no per-row parsing: rows are
compared as whole lines, exactly as specified.

Run: `node main.ts` (writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR` or `/output`).
