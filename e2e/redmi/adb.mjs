// The agents' test phone, found by its model, so no other phone or emulator that is plugged in is ever touched.
import { execFileSync } from 'node:child_process';

const MODEL = 'M2101K6P';
export function serial() {
  const line = execFileSync('adb', ['devices', '-l'], { encoding: 'utf8' }).split('\n').find(l => l.includes(`model:${MODEL}`) && / device /.test(l));
  if (!line) throw new Error('the test phone is not connected: adb devices -l');
  return line.split(/\s+/)[0];
}
export const phone = (...args) => execFileSync('adb', ['-s', serial(), ...args], { encoding: 'utf8', timeout: 30_000 });
if (process.argv[1]?.endsWith('adb.mjs')) console.log(serial());
