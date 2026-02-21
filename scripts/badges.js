async function loadBadges() {
  try {
    const health = await fetch("/api/model/health").then((r) => r.json());
    const metrics = await fetch("/metrics").then((r) => r.text());

    document.getElementById("badges").innerText =
      `Model: ${health.model || "unknown"} | Latency: ${health.latency_ms}ms\n` +
      metrics;
  } catch (e) {
    document.getElementById("badges").innerText = "Badges unavailable.";
  }
}

setInterval(loadBadges, 5000);
loadBadges();
