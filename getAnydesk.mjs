import { readFile } from 'fs/promises';

export async function getAnydesk() {
    const configPath = '/etc/anydesk/system.conf';

    try {
        const fileContent = await readFile(configPath, 'utf8');
        const lines = fileContent.split('\n');
        const idLine = lines.find(line => line.startsWith('ad.anynet.id='));
        
        if (idLine) {
            return idLine.split('=')[1].trim();
        }

        console.error("system error output: 'ad.anynet.id' not found in config file");
        return null;

    } catch (error) {
        console.error(`error executing command: ${error.message}`);
        return null;
    }
}