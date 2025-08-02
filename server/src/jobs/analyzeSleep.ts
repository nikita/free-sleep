import type { Side } from '../db/schedulesSchema';
import { executePythonScript } from './executePython';

export const executeAnalyzeSleep = (
  side: Side,
  startTime: string,
  endTime: string,
): Promise<void> => {
  return executePythonScript({
    script: '/home/dac/free-sleep/biometrics/sleep_detection/analyze_sleep.py',
    args: [
      `--side=${side}`,
      `--start_time=${startTime}`,
      `--end_time=${endTime}`,
    ],
  });
};
