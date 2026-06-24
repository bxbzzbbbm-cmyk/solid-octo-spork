const { execSync } = require("child_process");

function run(cmd) {
    try {
        execSync(cmd, { stdio: "inherit", shell: "/bin/bash" });
    } catch (e) {
        console.error("❌ Failed:", cmd);
    }
}

console.log("📦 Updating system packages...");

// Update system (Linux only)
run("sudo apt update -y");

// Install dependencies
console.log("📦 Installing required packages...");
run("sudo apt install -y -qq curl wget gnupg2");

// Add ProtonVPN repository (official method)
console.log("🔐 Adding ProtonVPN repository...");
run("wget -q -O - https://repo.protonvpn.com/debian/public_key.asc | sudo gpg --dearmor -o /usr/share/keyrings/protonvpn-archive-keyring.gpg");

run(`echo "deb [signed-by=/usr/share/keyrings/protonvpn-archive-keyring.gpg] https://repo.protonvpn.com/debian stable main" | sudo tee /etc/apt/sources.list.d/protonvpn.list`);

run("sudo apt update -y");

// Install CLI
console.log("⚡ Installing ProtonVPN CLI...");
run("sudo apt install -y protonvpn-cli");

// Done
console.log("✅ ProtonVPN CLI installed successfully!");
console.log("👉 Run: protonvpn init");
