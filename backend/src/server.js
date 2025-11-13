require('dotenv').config();
async function start() {
try {
await mongoose.connect(process.env.MONGO_URI);
console.log('MongoDB connected');


const server = app.listen(PORT, () => {
console.log(`Server listening on http://localhost:${PORT}`);
});


// start background jobs
try {
const { startPolling } = require('./jobs/pollGmail');
startPolling();
} catch (err) {
console.warn('Polling job failed to start:', err.message);
}


} catch (err) {
console.error('Failed to start server', err);
process.exit(1);
}
}


start();






