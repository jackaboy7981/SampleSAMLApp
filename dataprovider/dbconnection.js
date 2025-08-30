const sql = require("mssql");

const config = {
    user: "sa",
    password: "Welcome@1234567",
    server: "INL373",
    database: "AuthApp",
    options: {
        encrypt: true, // for Azure
        trustServerCertificate: true, // for local dev
    },
};

const poolPromise = sql.connect(config)
    .then(pool => {
        console.log("Connected to MSSQL");
        return pool;
    })
    .catch(err => console.log("DB Connection Failed: ", err));

module.exports = {
    sql,
    poolPromise,
};