// list is bsically Array
const client = require("./client");

async function init() {
    // await client.expire('user:1', 20);
    const result = await client.lpush("user:1", "value1");
    console.log(result);

    const res3 = await client.rPop('bikes:repairs');
    console.log(res3);

    const res14 = await client.lRange('bikes:finished', 0, -1);
    console.log(res14);  //

}

init()