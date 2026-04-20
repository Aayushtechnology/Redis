const client = require("./client");

async function init (){
    await client.expire('user:1',20);
    const result = await client.set("user:1");
console.log(result);

}

init ()