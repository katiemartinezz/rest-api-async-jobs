const { Queue } = require("bullmq");
const { queueName, redisConnection, jobOptions } = require("../../config");

const myQueue = new Queue(queueName, { connection: redisConnection, defaultJobOptions: jobOptions, });

async function addJob(jobName, jobData) {
    const job = await myQueue.add(jobName, jobData);
    console.log("added job to queue: ", job.id);
}

module.exports = { addJob };