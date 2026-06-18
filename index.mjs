import { getAnydesk } from './getAnydesk.mjs';
import { getSettings } from './getSettings.mjs';
import { getLocalStorage } from './getLocalStorage.mjs';
import { getLocations, gettilts } from './telemetry.mjs';

const interval = 0.1; //this should be 10 but for testing purposes we can set it to 0.1 (6 seconds)

setInterval(async () => {
    const anydesk = await getAnydesk();
    const settings = await getSettings();
    const id = await getLocalStorage();
    const location = await getLocations(); 
    const tilt = await gettilts();

    console.log({ anydesk, settings, id, location, tilt });

    // todo: updateRemote({ anydesk, settings, id, location, tilt })

}, interval * 60 * 1000);