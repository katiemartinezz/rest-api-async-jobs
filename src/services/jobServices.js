const db = require("../database/dbPostgresql");

async function getJobsByUser(userId) {
    return db.findRows("jobs", userId);
}

module.exports = {
    getJobsByUser,

};