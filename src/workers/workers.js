require("dotenv").config();
const { Worker } = require("bullmq");
const { queueName, redisConnection } = require("../../config");
const db = require("../database/dbPostgresql");

async function runWorkers() {
    console.log("starting workers...");
    await db.connectDB(); // pool is connected

    new Worker(queueName, async(job) => {
       console.log("worker picked up job: ", job.id, job.data);
       try {
        const processing = await db.updateRow("jobs", ["processing", null, new Date(), job.data.jobId, job.data.userId]);
        console.log(`Job ${processing.id} is ${processing.status}`);

        // long-running work here
        // const result = await processPdf(path);
        const result = "processed successfully";

        const completed = await db.updateRow("jobs", ["completed", result, new Date(), job.data.jobId, job.data.userId]);
        console.log(`Job ${completed.id} is ${completed.status}`);

        return { success: true };
        } catch (err) {
            await db.updateRow("jobs", ["failed", null, new Date(), job.data.jobId, job.data.userId]);
            throw err;
    }}, { connection: redisConnection });

}

module.exports = { runWorkers };