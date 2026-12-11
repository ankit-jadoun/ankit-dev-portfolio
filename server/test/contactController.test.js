import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import express from "express";
import test from "node:test";
import { createContactRoutes } from "../routes/contactRoutes.js";

const validPayload = {
  name: "  Ankit Jadoun  ",
  email: "  Ankit@example.com ",
  message: "I would like to discuss a full stack role."
};

async function startContactApi({ readyState = 1, create } = {}) {
  const records = [];
  let saveCalls = 0;
  const ContactModel = {
    db: { readyState },
    async create(payload) {
      saveCalls += 1;
      if (create) return create(payload, records);
      const record = { ...payload, id: `contact-${records.length + 1}` };
      records.push(record);
      return record;
    }
  };
  const app = express();
  app.use(express.json({ limit: "10kb" }));
  app.use("/api/contact", createContactRoutes({ ContactModel }));
  app.use((error, _req, res, _next) => {
    res.status(500).json({ message: "Something went wrong. Please try again later." });
  });

  const server = createServer(app);
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const { port } = server.address();
  return { server, origin: `http://127.0.0.1:${port}`, records, get saveCalls() { return saveCalls; } };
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

test("POST /api/contact validates and stores valid submissions", async (t) => {
  const api = await startContactApi();
  t.after(() => close(api.server));

  const response = await submit(api.origin, validPayload);
  const body = await response.json();

  assert.equal(response.status, 201);
  assert.equal(body.message, "Thanks for reaching out. Your message has been saved successfully.");
  assert.equal(api.records.length, 1);
  assert.deepEqual(api.records[0], {
    name: "Ankit Jadoun",
    email: "ankit@example.com",
    message: "I would like to discuss a full stack role.",
    id: "contact-1"
  });
});

test("POST /api/contact rejects invalid email and empty fields", async (t) => {
  const api = await startContactApi();
  t.after(() => close(api.server));

  const invalidEmail = await submit(api.origin, { ...validPayload, email: "not-an-email" });
  const emptyFields = await submit(api.origin, { name: "", email: "", message: "" });

  assert.equal(invalidEmail.status, 400);
  assert.equal(emptyFields.status, 400);
  assert.equal(api.saveCalls, 0);
  assert.equal(api.records.length, 0);
});

test("POST /api/contact returns an error when MongoDB is unavailable", async (t) => {
  const api = await startContactApi({ readyState: 0 });
  t.after(() => close(api.server));

  const response = await submit(api.origin, validPayload);
  const body = await response.json();

  assert.equal(response.status, 503);
  assert.match(body.message, /temporarily unavailable/i);
  assert.equal(api.saveCalls, 0);
});

test("POST /api/contact returns an error if MongoDB save fails", async (t) => {
  const api = await startContactApi({ create: async () => { throw new Error("database write failed"); } });
  t.after(() => close(api.server));

  const response = await submit(api.origin, validPayload);
  const body = await response.json();

  assert.equal(response.status, 500);
  assert.equal(body.message, "Something went wrong. Please try again later.");
  assert.equal(api.saveCalls, 1);
  assert.equal(api.records.length, 0);
});
