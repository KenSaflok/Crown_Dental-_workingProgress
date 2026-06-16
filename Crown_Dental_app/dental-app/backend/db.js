const oracledb = require("oracledb");

 

const dbConfig = {

  user: "your_user",

  password: "your_password",

  connectString: "localhost/XEPDB1"

};

 

async function connect() {

  return await oracledb.getConnection(dbConfig);

}

 

module.exports = { connect };