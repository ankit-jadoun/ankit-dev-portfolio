import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import test from "node:test";
import vercelApp, { createApp } from "../server.js";
import { createCachedMongoConnector } from "../config/db.js";

const validPayload = {
  name: "  Ankit Jadoun  ",
  email: "  Ankit@example.com ",
  message: "I would like to discuss a full stack role."
};
const allowRequest = (_req, _res, next) => next();
const testErrorHandler = (_error, _req, res, _next) => {
  res.status(500).json({ message: "Something went wrong. Please try again later." });
};

async function startApi({ connectionError, create } = {}) {
  const records = [];
  let saveCalls = 0;
  let connectionCalls = 0;
  let connected = false;
  const ContactModel = {
    db: { readyState: 1 },
    async create(payload) {
      saveCalls += 1;
      assert.equal(connected, true, "MongoDB connection must complete before a save");
      if (create) return create(payload, records);
      const record = { ...payload, id: `contact-${records.length + 1}` };
      records.push(record);
      return record;
    }
  };
  const app = createApp({
    ContactModel,
    contactRateLimiter: allowRequest,
    handleError: testErrorHandler,
    databaseConnector: async () => {
      connectionCalls += 1;
      if (connectionError) throw connectionError;
      connected = true;
    }
  });

  const server = createServer(app);
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const { port } = server.address();
  return {
    server,
    origin: `http://127.0.0.1:${port}`,
    records,
    get saveCalls() { return saveCalls; },
    get connectionCalls() { return connectionCalls; }
  };
}

async function submit(origin, payload) {
  return fetch(`${origin}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
}

async function close(server) {
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
}

test("default Express export serves the health endpoint without listening during import", async (t) => {
  assert.equal(typeof vercelApp, "function");
  assert.equal(vercelApp.get("trust proxy"), 1);
  const server = createServer(vercelApp);
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => close(server));

  const response = await fetch(`http://127.0.0.1:${server.address().port}/api/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ok" });
});

test("POST /api/contact connects first, validates, and stores valid submissions", async (t) => {
  const api = await startApi();
  t.after(() => close(api.server));

  const response = await submit(api.origin, validPayload);
  const body = await response.json();

  assert.equal(response.status, 201);
  assert.equal(api.connectionCalls, 1);
  assert.equal(body.message, "Thanks for reaching out. Your message has been saved successfully.");
  assert.deepEqual(api.records[0], {
    name: "Ankit Jadoun",
    email: "ankit@example.com",
    message: "I would like to discuss a full stack role.",
    id: "contact-1"
  });
});

test("POST /api/contact rejects invalid email and empty fields", async (t) => {
  const api = await startApi();
  t.after(() => close(api.server));

  const invalidEmail = await submit(api.origin, { ...validPayload, email: "not-an-email" });
  const emptyFields = await submit(api.origin, { name: "", email: "", message: "" });

  assert.equal(invalidEmail.status, 400);
  assert.equal(emptyFields.status, 400);
  assert.equal(api.saveCalls, 0);
  assert.equal(api.records.length, 0);
});

test("POST /api/contact returns 503 when MongoDB cannot connect", async (t) => {
  const api = await startApi({ connectionError: new Error("database is unavailable") });
  t.after(() => close(api.server));

  const response = await submit(api.origin, validPayload);
  const body = await response.json();

  assert.equal(response.status, 503);
  assert.match(body.message, /temporarily unavailable/i);
  assert.equal(api.connectionCalls, 1);
  assert.equal(api.saveCalls, 0);
});

test("POST /api/contact returns an error if MongoDB save fails", async (t) => {
  const api = await startApi({ create: async () => { throw new Error("database write failed"); } });
  t.after(() => close(api.server));

  const response = await submit(api.origin, validPayload);
  const body = await response.json();

  assert.equal(response.status, 500);
  assert.equal(body.message, "Something went wrong. Please try again later.");
  assert.equal(api.connectionCalls, 1);
  assert.equal(api.saveCalls, 1);
  assert.equal(api.records.length, 0);
});

test("Mongo connector reuses a warm connection and retries a failed connection", async () => {
  const cache = { connection: null, promise: null };
  const mongooseClient = { connection: { readyState: 0 }, calls: 0 };
  mongooseClient.connect = async () => {
    mongooseClient.calls += 1;
    if (mongooseClient.calls === 1) throw new Error("initial connection failed");
    mongooseClient.connection.readyState = 1;
    return mongooseClient;
  };
  const connect = createCachedMongoConnector({
    mongooseClient,
    cache,
    getUri: () => "mongodb://test.invalid/portfolio"
  });

  await assert.rejects(connect(), /initial connection failed/);
  const first = await connect();
  const second = await connect();

  assert.strictEqual(first, mongooseClient);
  assert.strictEqual(second, mongooseClient);
  assert.equal(mongooseClient.calls, 2);
});

test("Mongo connector requires a configured connection string", async () => {
  const connect = createCachedMongoConnector({
    mongooseClient: { connection: { readyState: 0 }, connect: async () => assert.fail("must not connect") },
    cache: { connection: null, promise: null },
    getUri: () => ""
  });
  await assert.rejects(connect(), /MONGODB_URI must be configured/);
});
