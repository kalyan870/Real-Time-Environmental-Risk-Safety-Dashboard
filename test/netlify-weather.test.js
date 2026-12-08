const { afterEach, test } = require("node:test");
const assert = require("node:assert/strict");
const { handler } = require("../netlify/functions/weather");

const originalKey = process.env.OPENWEATHER_API_KEY;
const originalFetch = global.fetch;

afterEach(() => {
  if (originalKey === undefined) delete process.env.OPENWEATHER_API_KEY;
  else process.env.OPENWEATHER_API_KEY = originalKey;
  global.fetch = originalFetch;
});

test("Netlify adapter returns a clear configuration response when the key is absent", async () => {
  delete process.env.OPENWEATHER_API_KEY;
  const response = await handler({
    httpMethod: "GET",
    queryStringParameters: { action: "current", city: "Visakhapatnam" },
  });
  assert.equal(response.statusCode, 503);
  assert.deepEqual(JSON.parse(response.body), { error: "Weather service is not configured." });
});

test("Netlify adapter forwards validated query data to the shared weather proxy", async () => {
  process.env.OPENWEATHER_API_KEY = "test-only-key";
  let requestedUrl;
  global.fetch = async (url) => {
    requestedUrl = new URL(url);
    return { status: 200, json: async () => ({ name: "Visakhapatnam" }) };
  };
  const response = await handler({
    httpMethod: "GET",
    queryStringParameters: { action: "current", city: "Visakhapatnam" },
  });
  assert.equal(response.statusCode, 200);
  assert.deepEqual(JSON.parse(response.body), { name: "Visakhapatnam" });
  assert.equal(requestedUrl.hostname, "api.openweathermap.org");
  assert.equal(requestedUrl.searchParams.get("q"), "Visakhapatnam,IN");
});
