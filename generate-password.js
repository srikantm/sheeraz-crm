const bcrypt = require('bcryptjs');

// Get password from command line argument
const password = process.argv[2];

if (!password) {
    console.log('Usage: node generate-password.js <password>');
    process.exit(1);
}

// Generate salt rounds (10 is a good default)
const saltRounds = 10;

// Hash the password
bcrypt.hash(password, saltRounds, (err, hash) => {
    if (err) {
        console.error('Error generating hash:', err);
        return;
    }
    console.log('Password:', password);
    console.log('Hashed:', hash);
});


