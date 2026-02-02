const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

// Simple .env parser to avoid adding dependencies
function loadEnv() {
    try {
        const envPath = path.resolve(process.cwd(), '.env');
        const envFile = fs.readFileSync(envPath, 'utf8');
        const envVars = {};

        envFile.split('\n').forEach(line => {
            const cleanLine = line.trim();
            if (!cleanLine || cleanLine.startsWith('#')) return; // Skip comments and empty lines

            const match = cleanLine.match(/^([^=]+)=(.*)$/);
            if (match) {
                const key = match[1].trim();
                let value = match[2].trim();
                // Remove quotes if present
                if (value.startsWith('"') && value.endsWith('"')) {
                    value = value.slice(1, -1);
                }
                envVars[key] = value;
            } else {
                console.log('Skipping line (no match):', cleanLine);
            }
        });
        return envVars;
    } catch (error) {
        console.error('Error loading .env file:', error.message);
        return {};
    }
}

const env = loadEnv();
const user = env.EMAIL_USER;
const pass = env.EMAIL_PASS ? env.EMAIL_PASS.replace(/\s+/g, '') : undefined; // Sanitize password

console.log('--- Email Debug Script ---');
console.log(`User: ${user ? user : 'NOT SET'}`);
console.log(`Pass: ${pass ? 'SET (Hidden)' : 'NOT SET'}`);

if (!user || !pass) {
    console.error('ERROR: EMAIL_USER or EMAIL_PASS not found in .env');
    process.exit(1);
}

const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true, // use SSL
    auth: {
        user: user,
        pass: pass
    }
});

async function verify() {
    try {
        console.log('Attempting to verify connection...');
        await transporter.verify();
        console.log('✅ Success: Server is ready to take our messages');
    } catch (error) {
        console.error('❌ Error: Connection failed');
        console.error(error);
    }
}

verify();
