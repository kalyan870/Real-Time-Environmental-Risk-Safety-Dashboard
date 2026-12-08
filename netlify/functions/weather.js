const weatherHandler = require("../../api/weather");

exports.handler = async (event) => {
  const query = new URLSearchParams(event.queryStringParameters || {}).toString();
  const req = {
    method: event.httpMethod,
    url: `/api/weather${query ? `?${query}` : ""}`,
  };
  const headers = {};
  let statusCode = 200;
  let body;
  const res = {
    setHeader(name, value) {
      headers[name] = value;
    },
    status(code) {
      statusCode = code;
      return this;
    },
    json(value) {
      body = value;
      return this;
    },
  };

  await weatherHandler(req, res);
  return {
    statusCode,
    headers,
    body: JSON.stringify(body),
  };
};
