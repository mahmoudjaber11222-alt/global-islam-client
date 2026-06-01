const cache = new Map();
const inFlight = new Map();
const MAX_CONCURRENCY = 3;
const queue = [];
let activeRequests = 0;

function schedule(task) {
  return new Promise((resolve, reject) => {
    queue.push({ task, resolve, reject });
    processQueue();
  });
}

function processQueue() {
  if (activeRequests >= MAX_CONCURRENCY || queue.length === 0) {
    return;
  }

  const { task, resolve, reject } = queue.shift();
  activeRequests++;

  task()
    .then((result) => resolve(result))
    .catch((err) => reject(err))
    .finally(() => {
      activeRequests--;
      processQueue();
    });
}
const apikey = "354UhBpU4GQpsaJHVwwyBE";

function getCacheKey(text, source, target) {
  return `${source}:${target}:${text}`;
}

// Function to translate text using Apertium API
export default async function translateText(text, source, target) {
  if (!text || source === target) {
    return text;
  }

  const cacheKey = getCacheKey(text, source, target);
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey);
  }

  if (inFlight.has(cacheKey)) {
    return inFlight.get(cacheKey);
  }

  const translationRequest = schedule(async () => {
    const res = await fetch("https://api.langbly.com/language/translate/v2", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + apikey
      },
      body: JSON.stringify({
        q: text,
        source,
        target
      })
    });

    if (!res.ok) {
      throw new Error(`Translation request failed with status ${res.status}`);
    }

    const data = await res.json();
    const result = data?.data?.translations?.[0] ?? text;
    cache.set(cacheKey, result);
    return result;
  }).finally(() => {
    inFlight.delete(cacheKey);
  });

  inFlight.set(cacheKey, translationRequest);
  return translationRequest;
}
