// Update with your config settings.

/**
 * @type { Object.<string, import("knex").Knex.Config> }
 */
module.exports = {
  development: {
    client: "mssql",
    connection: {
      server: "<serverName>",
      user: "<username>",
      password: "<password>",
      database: "<databasename>",
      options: {
        encrypt: false, // or true if using Azure
        enableArithAbort: true
      }
    },
    migrations: {
      directory: "./migrations"
    }
  }
};
