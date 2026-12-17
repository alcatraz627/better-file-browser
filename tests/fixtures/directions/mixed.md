---
title: Directions
audience: the owner choosing what comes next
---

# Orchard service: directions

_Last updated: 2026-12-18_

Marks: 🔴 needs you · 🟠 waiting on someone · 🟢 ready for an agent · ✅ done. Ids: `#n` is a ledger row.

## The directions

| Direction | Outcome | State |
| --- | --- | --- |
| [1. Harvest](#-1-harvest) | Every tree is picked on time | Live since 16 December, with two crews. Rehearsals done |
| [2. Storage](#-2-storage) | Nothing spoils | Shelves built, no fruit on them |

## Tonight: the open day

**What to show, in this order**

| # | Show | Where | Why it matters to visitors | State |
| --- | --- | --- | --- | --- |
| 1 | The picking robot | North field | One machine does the work of four people, every day since spring | Ready. It starts by itself |
| 2 | The cold room | Barn | It stays at three degrees | Not built |

**Before the open day**

| # | Work | Who | State |
| --- | --- | --- | --- |
| T1 | Sweep the barn | Agent | Done on 17 December: every corner, and the waiting room too |
| T2 | Print the signs | Agent | Running until Friday |

**What comes next, in order:** the [work list](work-list.md).

## Waiting on you

| id | ask | what I need from you | if you say nothing |
| --- | --- | --- | --- |
| `Fence` | Check how high the fence must be, in the [fence guide](fence.md) | A height | It stays at two metres |
| `K1`, `K2` | Which apples go first | A name | The red ones |
| `Gate` | Nothing to decide. [#4](https://github.com/acme/orchard/pull/4) is in | None | |

## 🧭 1. Harvest

⏩ now. Crews pick while it is dry.

### 🎯 Every row picked

✅ Accepted when: every row gets a live count in [the ledger](ledger.md), read back and never deleted.

| id | state | task |
| --- | --- | --- |
| K1 | 🔴 needs you | Pick the first rows |
| H2 | 🟠 waiting on K1 | Count the baskets |
| H3 | 🟠 running | Dry the ladders |
| H4 | 🟢 ready | The three gates are in [`GATES.md`](gates.md) |

## 🧭 2. Storage

**Shelves**

| Part | What is missing |
| --- | --- |
| Top shelf | A ladder long enough to reach it from the barn floor |

| Screen | Left |
| --- | --- |
| Stock page | Built. Nobody uses it yet |
