import { readFile } from 'fs/promises';
import { homedir } from 'os';

const filePath = `${homedir()}/pplacer/settings.json`;

export async function getSettings() {
    try {
        const data = await readFile(filePath, 'utf8');
        return JSON.parse(data);

    } catch (error) {
        console.error(`error reading settings file: ${error.message}`);
        return null;
    }
}