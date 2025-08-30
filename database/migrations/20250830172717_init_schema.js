/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
  await knex.schema.createTable("users", function(table) {
    table.specificType("ReferenceId", "uniqueidentifier")
    .defaultTo(knex.raw("NEWID()"))
    .notNullable()
    .primary();
    table.string("username", 100).notNullable().unique();
    table.string("email", 256).notNullable().unique();
    table.string("passwordhash",500).notNullable();
    table.dateTime("createdate").notNullable().defaultTo(knex.fn.now());
    table.boolean("isactive").notNullable().defaultTo(true);
  });
};

exports.down = async function(knex) {
  await knex.schema.dropTableIfExists("users");
};