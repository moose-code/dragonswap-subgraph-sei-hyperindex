import {
  Factory,
  Pair,
  type PairCreatedEvent,
  type MintEvent,
  type BurnEvent,
  type SwapEvent,
  type TransferEvent,
  type SyncEvent,
} from "generated";

// Register dynamic Pair contracts when PairCreated is emitted
Factory.PairCreated.contractRegister(({ event, context }) => {
  context.addPair(event.params.pair);
});

// Factory event handler
Factory.PairCreated.handler(async ({ event, context }) => {
  const entity: PairCreatedEvent = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: event.block.number,
    timestamp: event.block.timestamp,
    token0: event.params.token0,
    token1: event.params.token1,
    pair: event.params.pair,
    pairIndex: event.params._3,
  };
  context.PairCreatedEvent.set(entity);
});

// Pair event handlers
Pair.Mint.handler(async ({ event, context }) => {
  const entity: MintEvent = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: event.block.number,
    timestamp: event.block.timestamp,
    pair_id: event.srcAddress,
    sender: event.params.sender,
    amount0: event.params.amount0,
    amount1: event.params.amount1,
  };
  context.MintEvent.set(entity);
});

Pair.Burn.handler(async ({ event, context }) => {
  const entity: BurnEvent = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: event.block.number,
    timestamp: event.block.timestamp,
    pair_id: event.srcAddress,
    sender: event.params.sender,
    amount0: event.params.amount0,
    amount1: event.params.amount1,
    to: event.params.to,
  };
  context.BurnEvent.set(entity);
});

Pair.Swap.handler(async ({ event, context }) => {
  const entity: SwapEvent = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: event.block.number,
    timestamp: event.block.timestamp,
    pair_id: event.srcAddress,
    sender: event.params.sender,
    amount0In: event.params.amount0In,
    amount1In: event.params.amount1In,
    amount0Out: event.params.amount0Out,
    amount1Out: event.params.amount1Out,
    to: event.params.to,
  };
  context.SwapEvent.set(entity);
});

Pair.Transfer.handler(async ({ event, context }) => {
  const entity: TransferEvent = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: event.block.number,
    timestamp: event.block.timestamp,
    pair_id: event.srcAddress,
    from: event.params.from,
    to: event.params.to,
    value: event.params.value,
  };
  context.TransferEvent.set(entity);
});

Pair.Sync.handler(async ({ event, context }) => {
  const entity: SyncEvent = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: event.block.number,
    timestamp: event.block.timestamp,
    pair_id: event.srcAddress,
    reserve0: event.params.reserve0,
    reserve1: event.params.reserve1,
  };
  context.SyncEvent.set(entity);
});
