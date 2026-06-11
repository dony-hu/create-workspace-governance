#!/usr/bin/env node

import { parseArgs } from 'node:util';
import { runPrompts } from '../src/prompts.mjs';
import { generate } from '../src/generator.mjs';

const { values } = parseArgs({
  options: {
    preset: { type: 'string', short: 'p' },
    dir: { type: 'string', short: 'd' },
    force: { type: 'boolean', short: 'f', default: false },
  },
  strict: false,
});

const config = await runPrompts(values);
await generate(config);
