import mongoose from "mongoose";

const cacheKey = Symbol.for("ankit-portfolio.mongo-connection");
const serverlessCache = globalThis[cacheKey] ?? (globalThis[cacheKey] = {
  connection: null,
  promise: null
});

export function createCachedMongoConnector({
  mongooseClient = mongoose,
  cache = serverlessCache,
  getUri = () => process.env.MONGODB_URI
} = {}) {
  return async function connectDatabase() {
    const uri = getUri();
    if (!uri) throw new Error("MONGODB_URI must be configured before using the contact API.");

    const readyState = mongooseClient.connection?.readyState;
    if (cache.connection && readyState === 1) return cache.connection;
    if (readyState === 1) {
      cache.connection = mongooseClient;
      return mongooseClient;
    }
    if (readyState === 0 || readyState === 3) {
      cache.connection = null;
      cache.promise = null;
    }

    if (!cache.promise) {
      cache.promise = mongooseClient.connect(uri, {
        serverSelectionTimeoutMS: 10000,
        maxPoolSize: 5
      }).then((connection) => {
        cache.connection = connection;
        return connection;
      }).catch((error) => {
        cache.connection = null;
        cache.promise = null;
        throw error;
      });
    }

    return cache.promise;
  };
}

export const connectDatabase = createCachedMongoConnector();
