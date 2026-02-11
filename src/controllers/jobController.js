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



module.exports = {
    getJobs,
};