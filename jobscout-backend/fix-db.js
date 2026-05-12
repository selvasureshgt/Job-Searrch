const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

console.log("🛠️  Reverting database to SQLite for an instant fix...");

const schemaPath = path.join(__dirname, 'prisma', 'schema.prisma');
const envPath = path.join(__dirname, '.env');

// 1. Update schema.prisma
let schema = fs.readFileSync(schemaPath, 'utf8');
schema = schema.replace('provider = "postgresql"', 'provider = "sqlite"');
fs.writeFileSync(schemaPath, schema);
console.log("✅ Updated schema.prisma to use SQLite");

// 2. Update .env
let envFile = fs.readFileSync(envPath, 'utf8');
envFile = envFile.replace(/DATABASE_URL=".+"/g, 'DATABASE_URL="file:./dev.db"');
fs.writeFileSync(envPath, envFile);
console.log("✅ Updated .env to use SQLite file");

// 3. Generate and Push
try {
    console.log("⏳ Generating Prisma Client... (this may take a few seconds)");
    execSync('npx prisma generate', { stdio: 'inherit' });
    
    console.log("⏳ Creating SQLite database tables...");
    execSync('npx prisma db push', { stdio: 'inherit' });

    console.log("🎉 SUCCESS! Your database is fixed and ready to go.");
    console.log("👉 You can now run 'npm start' to start your server!");
} catch (error) {
    console.error("❌ An error occurred while setting up the database.", error.message);
}
