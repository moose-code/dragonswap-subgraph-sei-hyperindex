# DragonSwap SEI HyperIndex Indexer

An [Envio HyperIndex](https://docs.envio.dev) indexer for the DragonSwap DEX on SEI Network.

Migrated from the original [subgraph](https://github.com/Miljan9602/dragonswap-subgraph-sei).

## Indexed Events

**Factory Contract** (`0x71f6b49ae1558357bBb5A6074f1143c46cBcA03d`):
- `PairCreated` - Tracks new liquidity pair creation

**Pair Contracts** (dynamically registered):
- `Mint` - Liquidity additions
- `Burn` - Liquidity removals
- `Swap` - Token swaps
- `Transfer` - LP token transfers
- `Sync` - Reserve updates

## Quick Start

1. Get a HyperSync API key from https://envio.dev/app/api-tokens
2. Create `.env` file with `ENVIO_API_TOKEN=your_key`
3. Run the indexer:

```bash
pnpm i
pnpm dev
```

Visit http://localhost:8080 for the GraphQL Playground (password: `testing`).

## Development

```bash
pnpm codegen  # Regenerate types after config/schema changes
pnpm tsc --noEmit  # Type check
```

## Note

This is a boilerplate indexer that saves raw event data. Handler logic can be extended to compute derived metrics like TVL, volume, etc.

## Pre-requisites

- [Node.js v22+](https://nodejs.org/en/download/current)
- [pnpm](https://pnpm.io/installation)
- [Docker](https://www.docker.com/products/docker-desktop/)
