import { spawn, execSync, ChildProcess } from 'child_process';
import path from 'path';

let serverProc: ChildProcess | null = null;

async function waitForUrl(url: string, timeoutMs = 15000): Promise<void> {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Server not ready yet
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

export async function startPracticeServers(): Promise<void> {
  if (serverProc) return;
  const appDir = path.resolve(process.cwd(), 'practice-app');
  serverProc = spawn('npm', ['run', 'dev'], {
    cwd: appDir,
    shell: true,
    stdio: 'ignore',
    detached: false,
  });
  await Promise.all([
    waitForUrl('http://localhost:4000/api/health'),
    waitForUrl('http://localhost:5173'),
  ]);
}

export async function stopPracticeServers(): Promise<void> {
  if (!serverProc?.pid) return;
  const pid = serverProc.pid;
  serverProc = null;
  try {
    if (process.platform === 'win32') {
      execSync(`taskkill /PID ${pid} /T /F`, { stdio: 'ignore' });
    } else {
      process.kill(-pid, 'SIGKILL');
    }
  } catch {
    // Already exited
  }
}
