
'use strict';

const Redis = require('ioredis');

// Create Redis connection
const redis = new Redis({
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379'),
  lazyConnect: true
});

// Get data from Redis cache
async function cacheGet(key) {
  try {
    const data = await redis.get(key);

    // If cache is empty
    if (data === null) {
      return null;
    }

    // Convert JSON string into JavaScript object
    return JSON.parse(data);

  } catch (error) {
    console.log('[cache] GET error:', error.message);
    return null;
  }
}

// Store data in Redis with expiry time
async function cacheSet(key, data, ttlSeconds) {
  try {
    await redis.set(
      key,
      JSON.stringify(data),
      'EX',
      ttlSeconds
    );

  } catch (error) {
    console.log('[cache] SET error:', error.message);
  }
}

// Delete data from Redis cache
async function cacheDel(key) {
  try {
    await redis.del(key);

  } catch (error) {
    console.log('[cache] DEL error:', error.message);
  }
}

// Export functions
module.exports = {
  cacheGet,
  cacheSet,
  cacheDel
};
