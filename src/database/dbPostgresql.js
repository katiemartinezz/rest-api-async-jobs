const { Pool } = require("pg")
const { poolConnection } = require("../../config");

const pool = new Pool(poolConnection);

async function connectDB() {
    pool.query(`SELECT 1`);
};

// QUERIES
// create tables
const queryCreateTableUsers = `
        CREATE TABLE IF NOT EXISTS users(
            id SERIAL PRIMARY KEY,
            name VARCHAR(50) NOT NULL,
            username VARCHAR(50) UNIQUE,
            password VARCHAR(255) NOT NULL
        )
`;

const queryCreateTableJobs = `
    CREATE TABLE IF NOT EXISTS jobs(
        id SERIAL PRIMARY KEY,
        user_id integer NOT NULL,
        status VARCHAR(20) NOT NULL,
        input VARCHAR(255) NOT NULL,
        result VARCHAR(255),
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ,
        FOREIGN KEY (user_id) REFERENCES users(id)
    )
`;

const queryCreateTableTokens = `CREATE TABLE IF NOT EXISTS refresh_tokens(
        jti VARCHAR(255) PRIMARY KEY,
        token_hash VARCHAR(255) NOT NULL,
        user_id integer NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id)
    )
`;

// insert to table
const queryInsertUser = `
        INSERT INTO users(name, username, password) VALUES($1, $2, $3)
        RETURNING id, username
`;

const queryInsertJob = ` 
        INSERT INTO jobs(user_id, input, status, created_at) VALUES($1, $2, $3, $4)
        RETURNING id
`;

const queryInsertRefreshToken = ` 
        INSERT INTO refresh_tokens(jti, token_hash, user_id) VALUES($1, $2, $3)
`;

// find in table
const queryFindUser = ` 
        SELECT id, username, password
        FROM users
        WHERE username = $1
`;

const queryFindJob = `
        SELECT status, result
        FROM jobs
        WHERE id = $1 and user_id = $2
`;

const queryFindJobsByUser = `
        SELECT *
        FROM jobs
        WHERE user_id = $1
`;

const queryFindRefreshToken = ` 
        SELECT token_hash, user_id
        FROM refresh_tokens
        WHERE jti = $1
`;

// update
const queryUpdateJob = ` 
        UPDATE jobs
        SET status = $1, result = $2, updated_at = $3
        WHERE id = $4 and user_id = $5
        RETURNING id, status
`;

// QUERY DB

async function createTable(table) {
    switch(table) {
        case "users":
            query = queryCreateTableUsers;
            break;
        case "jobs":
            query = queryCreateTableJobs;
            break;
        case "tokens":
            query = queryCreateTableTokens;
            break;
        default:
            return "not valid table";
    }

    await pool.query(query);
};

async function insertRow(table, values) {
    switch(table) {
        case "users":
            query = queryInsertUser;
            break;
        case "jobs":
            query = queryInsertJob;
            break;
        case "tokens":
            query = queryInsertRefreshToken;
            break;
        default:
            return "not valid table";
    }
    const res = await pool.query(query, values);
    return res.rows[0];
}

async function findRow(table, identification) {
    switch(table) {
        case "users":
            query = queryFindUser;
            break;
        case "tokens":
            query = queryFindRefreshToken;
            break;
        default:
            return "not valid table";
    }
    const res = await pool.query(query, [identification]);
    return res.rows[0];
}

async function findJobByIdForUser(jobId, userId) {
    const res = await pool.query(
        queryFindJob,
        [jobId, userId]
    );
    return res.rows[0];
}

async function findRows(table, identification) {
    switch(table) {
        case "jobs":
            query = queryFindJobsByUser;
            break;
        default:
            return "not valid table";
    }
    const res = await pool.query(query, [identification]);
    return res.rows;
}

async function updateRow(table, values) {
    switch(table) {
        case "jobs":
            query = queryUpdateJob;
            break;
        default:
            return "not valid table";
    }
    const res = await pool.query(query, values);
    return res.rows[0];
}

module.exports = {
    connectDB,
    createTable,
    insertRow,
    updateRow,
    findRow,
    findRows,
    findJobByIdForUser
};

