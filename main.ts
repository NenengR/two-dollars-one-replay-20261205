// Two Dollars, One Replay: dip-reversion paper bot.
// Run by the grader as `node main.ts`; the SDK shim is vendored byte for byte in vendor/.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

const onBatch = createStrategy(DEFAULT_PARAMS);

await runBot({ onBatch });
