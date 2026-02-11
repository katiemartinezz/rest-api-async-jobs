const db = require("../database/dbPostgresql");
const myBullMQ = require("../queue/queue");

async function getJobsByUser(userId) {
    return db.findRows("jobs", userId);
}

async function getJobById(id, user_id) {
    return db.findJobByIdForUser(id, user_id);
}

async function createJob({ userId, filePath }) {
    // store in db
    const job = [userId, filePath, "pending", new Date()];
    const jobId = await db.insertRow("jobs", job); // { id: }

    const jobData = {
        jobId: jobId.id,
        userId: userId,
        path: filePath,
    };

    // enqueue bullmq job - metadata only
    await myBullMQ.addJob("process-pdf", jobData);

    return jobId;
}


module.exports = {
    getJobsByUser,
    getJobById,
    createJob,

};