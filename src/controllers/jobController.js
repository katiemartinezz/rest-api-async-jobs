const jobService = require("../services/jobServices");

async function getJobs(req, res) {
    try {
        const jobs = await jobService.getJobsByUser(req.payload.id);
        if (!jobs) { return res.sendStatus(404); }
        return res.json(jobs);
    } catch (err) {
        return res.sendStatus(404);
    }
}


async function getJobById(req, res) {
    const id = req.params.id;
    const userId = req.payload.id;
    if (!id) return res.sendStatus(400);

    try {
        const job = await jobService.getJobById(id, userId);
        if (!job) return res.sendStatus(404);
        return res.status(200).send({ jobInfo: job });
    } catch (err) {
        return res.sendStatus(404);
    }
}

async function uploadJob(req, res) {
    // after multer parsed the file
    if (!req.file) {
        return res.status(400).json({ error: "no file" });
    }

    // validate type and size
    if (req.file.mimetype !== "application/pdf") {
        return res.status(400).json({ error: "must be PDF type" });
    }

    try {
        const job = await jobService.createJob({
            userId: req.payload.id,
            filePath: req.file.path,
        });

        return res.status(202).json({ jobId: job });
    } catch (err) {
        return res.sendStatus(500);
    }
}



module.exports = {
    getJobs,
    getJobById,
    uploadJob,
};