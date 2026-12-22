import { mainLoop } from './main';

// Runtime configuration
const MODEL_CONFIG = {
  model: 'gemini-3-8-flash',
  maxRetries: 2,
};

mainLoop(MODEL_CONFIG).catch((err) => {
  console.error(err);
  process.exit(1);
});
