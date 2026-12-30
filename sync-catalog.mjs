// Sync: pull latest catalog/site files from GitHub into this PC copy.
// Run: node sync-catalog.mjs   (uses git if this folder is a clone)
import {execSync} from 'child_process';
try{execSync('git pull --ff-only',{stdio:'inherit'});console.log('Synced from GitHub. Restart server to serve new catalog.')}
catch(e){console.log('git pull failed — clone https://github.com/daisupply/Offishle first, or download the zip from GitHub.')}
