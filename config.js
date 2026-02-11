// configuration for database 

const poolConnection = {
    host: process.env.POSTGRES_HOST,
    user: process.env.POSTGRES_USER,
    port: process.env.POSTGRES_PORT,
    database: process.env.POSTGRES_DATABASE,
    password: process.env.POSTGRES_PASSWORD,
}

const queueName = "my-queue";
const redisConnection = {
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
};
const jobOptions = {
    attempts: 1,        // only try once
    removeOnComplete: true,
    removeOnFail: true
};

module.exports = {
    poolConnection,
    queueName,
    jobOptions,
    redisConnection
}
