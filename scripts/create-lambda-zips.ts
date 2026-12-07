
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const artifactsDirectory = "lambda-artifacts";
const packagesDirectory = "lambda-packages";

// Remove previous ZIP packages
fs.rmSync(packagesDirectory, {
    recursive: true,
    force: true
});

// Create output directory
fs.mkdirSync(packagesDirectory, {
    recursive: true
});

// Get all Lambda folders
const lambdaFolders = fs.readdirSync(
    artifactsDirectory,
    { withFileTypes: true }
).filter(item => item.isDirectory());

for (const lambda of lambdaFolders) {
    const lambdaDirectory = path.join(
        artifactsDirectory,
        lambda.name
    );

    const files = fs.readdirSync(lambdaDirectory)
        .filter(file => file.endsWith(".js"));

    if (files.length !== 1) {
        throw new Error(
            `Expected exactly one JavaScript file in ${lambda.name}`
        );
    }

    const jsFile = path.join(lambdaDirectory, files[0]);

    const zipFile = path.resolve(
        packagesDirectory,
        `${lambda.name}.zip`
    );

    // Create ZIP with JavaScript file at the ZIP root
    execFileSync("powershell.exe", [
        "-NoProfile",
        "-Command",
        "Compress-Archive",
        "-LiteralPath",
        jsFile,
        "-DestinationPath",
        zipFile,
        "-Force"
    ]);

    console.log(`Created: ${lambda.name}.zip`);
}

console.log("\nAll Lambda ZIP packages created successfully.");
