const express = require("express");
const fs = require("fs").promises;

const app = express();
const PORT = 3000;

function simulateDelay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

app.get("/callback", (req, res) => {
  setTimeout(() => {
    try {
      const data = { id: 1, name: "YourName" };
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: "Callback failed" });
    }
  }, 1000);
});

function getDataPromise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const data = { id: 2, name: "YourName" };
      resolve(data);
    }, 1000);
  });
}

app.get("/promise", (req, res) => {
  getDataPromise()
    .then((data) => res.json(data))
    .catch(() => res.status(500).json({ error: "Promise failed" }));
});

async function getDataAsync() {
  await simulateDelay(1000);
  return { id: 3, name: "YourName" };
}

app.get("/async", async (req, res) => {
  try {
    const data = await getDataAsync();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Async/Await failed" });
  }
});

app.get("/file", async (req, res) => {
  try {
    const data = await fs.readFile("sample.txt", "utf-8");
    res.json({ content: data });
  } catch (err) {
    res.status(500).json({ error: "File read failed", details: err.message });
  }
});

app.get("/chain", async (req, res) => {
  try {
    const steps = [];

    await simulateDelay(500);
    console.log("Login successful");
    steps.push("Login complete");

    await simulateDelay(500);
    console.log("Data fetched");
    steps.push("Fetched user data");

    await simulateDelay(500);
    console.log("Rendered page");
    steps.push("Rendered UI");

    res.json({ steps });
  } catch (err) {
    res.status(500).json({ error: "Chained process failed" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});