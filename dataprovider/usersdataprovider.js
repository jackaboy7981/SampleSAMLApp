const {sql, poolPromise} = require("./dbconnection");

class UserDataProvider {
    static async createUser(user) {
        try {
            const pool = await poolPromise;
            const result = await pool.request()
                .input("username", sql.NVarChar(100), user.username)
                .input("email", sql.NVarChar(256), user.email)
                .input("passwordhash", sql.NVarChar(256), user.passwordHash)
                .query(`
                    INSERT INTO [users] (username, email, passwordhash)
                    VALUES (@username, @email, @passwordhash)
                `);
            return result;
        } catch (err) {
            console.error("Error inserting user:", err);
            throw err;
        }
    }

    static async getUser(username) {
        try {
            const pool = await poolPromise;
            const result = await pool.request()
                .input("username", sql.NVarChar(100), username)
                .query(`
                    SELECT * FROM users u WHERE u.username = @username or u.email = @username
                `);
            return result.recordset[0];
        } catch (err) {
            console.error("Error inserting user:", err);
            throw err;
        }
    }
}

module.exports = UserDataProvider;