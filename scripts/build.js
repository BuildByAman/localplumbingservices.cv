import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import statesData from "../data/states.js";

console.log("🚀 Starting Chunked Production Build...");

// Clean previous build directory to ensure a fresh build
const siteDir = path.join(process.cwd(), "_site");
// if (fs.existsSync(siteDir)) {
//     console.log("🗑️  Cleaning old build files...");
//     fs.rmSync(siteDir, { recursive: true, force: true });
// }

// Read states from the data file
console.log("📊 Extracting unique states from data...");

const statesToBuild = statesData.map(s => ({
    slug: s.slug,
    name: s.name,
    cityCount: s.cities ? s.cities.length : 0
})).sort((a, b) => a.slug.localeCompare(b.slug));

console.log(`✨ Found ${statesToBuild.length} states to build.`);

console.log(`\n====================================`);
console.log(`🏗️  BUILDING BASE PAGES...`);
try {
    const startTime = Date.now();
    execSync(`node --max-old-space-size=8192 node_modules/@11ty/eleventy/cmd.cjs --quiet`, { 
        env: { ...process.env, BUILD_TYPE: "base" },
        stdio: "pipe" 
    });
    const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
    console.log(`✅ Built BASE PAGES in ${elapsed}s`);
} catch (error) {
    console.error(`❌ Build failed for Base Pages. Exiting.`);
    if (error.stdout) console.error(error.stdout.toString());
    if (error.stderr) console.error(error.stderr.toString());
    process.exit(1);
}

for (const stateObj of statesToBuild) {
    const stateCode = stateObj.slug;
    const cityCount = stateObj.cityCount;
    
    console.log(`\n🏗️  BUILDING STATE: ${stateObj.name} (${cityCount} cities)...`);
    const startTime = Date.now();
    
    try {
        // Run Eleventy natively, passing the state code to the environment
        // Use stdio: 'pipe' and --quiet to suppress the massive file output logs
        execSync(`node --max-old-space-size=8192 node_modules/@11ty/eleventy/cmd.cjs --quiet`, { 
            env: { ...process.env, BUILD_TYPE: "state", BUILD_STATE: stateCode },
            stdio: "pipe" 
        });
        const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
        console.log(`✅ Built ${stateObj.name} (${cityCount} cities) in ${elapsed}s`);
    } catch (error) {
        console.error(`❌ Build failed for ${stateObj.name}. Exiting.`);
        if (error.stdout) console.error(error.stdout.toString());
        if (error.stderr) console.error(error.stderr.toString());
        process.exit(1);
    }
}

console.log("\n✅ ALL STATES FINISHED SUCCESSFULLY!");

