'use strict';

const path = require('path');
const { spawn } = require('child_process');

let child = null;
let stopping = false;
let restarting = false;
let restartTimer = null;

function launch() {
  if (stopping) return;

  const args = [path.join(__dirname, 'index.js'), ...process.argv.slice(2)];
  child = spawn(process.execPath, args, {
    stdio: ['inherit', 'inherit', 'inherit', 'ipc']
  });

  child.on('message', (message) => {
    if (message !== 'reset' || restarting || stopping) return;
    restarting = true;
    console.log('[EXPLORE MD] Restart requested by bot process.');
    child.kill();
  });

  child.on('error', (error) => {
    console.error('[EXPLORE MD] Child process error:', error.message);
  });

  child.on('exit', (code, signal) => {
    child = null;
    if (stopping) return;

    if (restarting) {
      restarting = false;
      clearTimeout(restartTimer);
      restartTimer = setTimeout(launch, 250);
      return;
    }

    if (code === 0) {
      console.log('[EXPLORE MD] Bot exited cleanly; restart wrapper is stopping.');
      stopping = true;
      return;
    }

    console.error(`[EXPLORE MD] Bot exited unexpectedly (code=${code}, signal=${signal || 'none'}); restarting.`);
    clearTimeout(restartTimer);
    restartTimer = setTimeout(launch, 1000);
  });
}

function shutdown(signal) {
  stopping = true;
  clearTimeout(restartTimer);
  if (child) child.kill(signal === 'SIGINT' ? 'SIGINT' : 'SIGTERM');
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

launch();
