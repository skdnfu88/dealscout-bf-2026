# DealScout

[![make.fun · black-friday-deal-finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme)

Real Black Friday & Cyber Monday 2026 deals — each with store link, sale price, usual price, percent off, check time, and an honest "is it really a deal?" signal (new low / strong / routine / inflated).

Entry for the make.fun bounty `black-friday-deal-finder-01`.

## Stack
Static ES modules, no build step, no network at load. `main.ts` is a Node 22 packer.

## Run
```
node serve.ts   # http://localhost:8080
MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT.
