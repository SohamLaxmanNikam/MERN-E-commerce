import { createClient } from "redis"
import dotenv from "dotenv";
import Redis from "ioredis";

dotenv.config();




export const redis = new Redis(
  process.env.UPSTASH_REDIS_URL
);

// client.on("error", function(err) {
//   throw err;
// });
// await client.connect()
// await client.set('foo','bar');

// // Disconnect after usage
// await client.disconnect();