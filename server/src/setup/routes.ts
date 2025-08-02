import express, { type Express } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import baseControl from '../routes/baseControl/baseControl';
import deviceStatus from '../routes/deviceStatus/deviceStatus';
import execute from '../routes/execute/execute';
import logs from '../routes/logs/logs';
import sleep from '../routes/metrics/sleep';
import vitals from '../routes/metrics/vitals';
import schedules from '../routes/schedules/schedules';
import settings from '../routes/settings/settings';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default function (app: Express) {
  app.use('/api/', baseControl);
  app.use('/api/', deviceStatus);
  app.use('/api/', execute);
  app.use('/api/', schedules);
  app.use('/api/', settings);
  app.use('/api/metrics/', sleep);
  app.use('/api/metrics/', vitals);
  app.use('/api/logs', logs);
  // // Serve static files from the Vite output directory
  app.use(express.static(path.join(__dirname, '../../public')));

  // Catch-all route to serve the React app for any unknown route
  app.get('{*splat}', (req, res) => {
    res.sendFile(path.resolve(__dirname, '../../public', 'index.html'));
  });
}
