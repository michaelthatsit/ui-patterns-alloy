// Resource IDs follow the order of resources.media in package.json (IDs start
// at 1; the compiled JavaScript comes after).
// 1 and 2 are TICK_BLACK and TICK_WHITE: in resources.media but not used from
// JavaScript (pebble-ui/lists draws its ticks), so they are left out here.
export const RESOURCE_ID = { CONFIRM: 3, CROSS: 4, TICK: 5, WARNING: 6, CONFIG_REQUIRED: 7 };
