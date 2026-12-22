const fs = require("node:fs");
const mysql = require("mysql2/promise");
const properties = Object.fromEntries(
  fs.readFileSync("backend/src/main/resources/application.properties", "utf8")
    .split(/\r?\n/)
    .filter((line) => line.includes("="))
    .map((line) => {
      const index = line.indexOf("=");
      return [line.slice(0, index), line.slice(index + 1)];
    }),
);

(async () => {
  const connection = await mysql.createConnection({
    host: new URL(properties["spring.datasource.url"]).hostname,
    port: 3306,
    user: properties["spring.datasource.username"],
    password: properties["spring.datasource.password"],
    database: new URL(properties["spring.datasource.url"]).pathname.slice(1),
    connectTimeout: 5000,
  });
  const [rows] = await connection.query(
    "SELECT TABLE_NAME, COLUMN_NAME, DATA_TYPE FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND (LOWER(COLUMN_NAME) LIKE ? OR LOWER(TABLE_NAME) LIKE ? OR LOWER(TABLE_NAME) LIKE ? OR LOWER(COLUMN_NAME) LIKE ?) ORDER BY TABLE_NAME, ORDINAL_POSITION",
    ["%user%", "%user%", "%activity%", "%activity%"],
  );
  for (const row of rows) console.log(`${row.TABLE_NAME}\t${row.COLUMN_NAME}\t${row.DATA_TYPE}`);
  await connection.end();
})().catch((error) => {
  console.error("Database metadata lookup failed:", error.code || error.message);
  process.exitCode = 1;
});
