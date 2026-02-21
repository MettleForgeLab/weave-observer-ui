async function loadBenchBadge() {
  try {
    const res = await fetch("/api/bench/summary?n=40");
    if (!res.ok) return;
    const data = await res.json();
    if (!data.pairs) return;

    const delta = data.delta_ms_median;
    const faster = delta < 0 ? "B faster" : "A faster";

    document.getElementById("bench-badge").innerText =
      `${faster} | median Δ ${delta}ms | pairs ${data.pairs}`;
  } catch (e) {
    // silent
  }
}

setInterval(loadBenchBadge, 5000);
loadBenchBadge();
