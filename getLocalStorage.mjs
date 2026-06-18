import pkg from 'level';
const { Level } = pkg;
import fs from 'fs-extra';
import path from 'path';
import { homedir } from 'os';

export async function getLocalStorage() {
  const userHome = homedir();
  const srcDir = path.join(userHome, '.config/BraveSoftware/Brave-Browser/Default/Local Storage/leveldb');
  const tmpDir = path.join(userHome, 'pile-placer-telemetry', 'tmp_leveldb_read');

  try {
    if (!fs.existsSync(srcDir)) {
      console.error(`Brave storage directory not found at: ${srcDir}`);
      return null;
    }

    if (fs.existsSync(tmpDir)) fs.removeSync(tmpDir);
    fs.copySync(srcDir, tmpDir);

    const db = new Level(tmpDir, { valueEncoding: 'utf8' });
    let driverId = null;

    for await (const [key, value] of db.iterator()) {
      if (key.includes('pile-placer.netlify.app') && key.includes('user')) {
        
        const cleanValue = value.replace(/[^\x20-\x7E]/g, '');

        try {
          const parsed = JSON.parse(cleanValue);
          
          driverId = parsed.user_id || parsed.id || parsed.uid || parsed.email || parsed;
          
          if (typeof driverId === 'object') {
            driverId = JSON.stringify(driverId);
          }
        } catch {
          driverId = cleanValue;
        }
        
        if (driverId) break; 
      }
    }

    await db.close();
    fs.removeSync(tmpDir);
    return driverId;

  } catch (error) {
    console.error("Failed to read driver storage data:", error);
    return null;
  }
}