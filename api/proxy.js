const TARGET = "https://combo-6dd8a-default-rtdb.europe-west1.firebasedatabase.app";

module.exports = async function handler(req, res) {
  const { __path = "", ...restQuery } = req.query;
  const qs = new URLSearchParams(restQuery).toString();
  const targetUrl = `${TARGET}/${__path}${qs ? "?" + qs : ""}`;

  const hasBody = req.method !== "GET" && req.method !== "HEAD";
  const body = hasBody
    ? (typeof req.body === "string" ? req.body : JSON.stringify(req.body))
    : undefined;

  const response = await fetch(targetUrl, {
    method: req.method,
    headers: { "Content-Type": "application/json" },
    body,
  });

  const text = await response.text();
  res.status(response.status).setHeader("Content-Type", "application/json").send(text);
};
