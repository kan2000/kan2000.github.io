// The same rules as the iPhone app (App/Model.swift). Keep the two in step.
(function (root) {
  const DAY = 86400000;
  const utcDay = (y, m, d) => Date.UTC(y, m - 1, d);

  // Puzzle numbers follow the player's own calendar date.
  function dayNumber(date, firstDay) {
    const [y, m, d] = firstDay.split("-").map(Number);
    const today = utcDay(date.getFullYear(), date.getMonth() + 1, date.getDate());
    return Math.max(1, Math.round((today - utcDay(y, m, d)) / DAY) + 1);
  }
  function puzzle(content, n) {
    const ids = content.daily[(n - 1) % content.daily.length];
    return ids.map((id) => content.items.find((i) => i.id === id));
  }
  function verdict(amount, price) {
    if (Math.abs(amount - price) <= Math.max(price * 0.05, 0.5)) return "bullseye";
    return amount > price ? "over" : "under";
  }
  function score(amount, price) {
    if (!(amount > 0)) return 0;
    if (verdict(amount, price) === "bullseye") return 100;
    return Math.min(99, Math.max(0, Math.round(100 * (1 - Math.abs(Math.log10(amount / price))))));
  }
  function headline(total) {
    if (total >= 450) return "Human price tag";
    if (total >= 350) return "Sharp shopper";
    if (total >= 250) return "Not bad at all";
    if (total >= 150) return "Impulse buyer";
    return "Never go shopping alone";
  }
  function money(v) {
    const digits = Number.isInteger(v) ? 0 : 2;
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: digits, maximumFractionDigits: digits }).format(v);
  }
  function words(v) {
    for (const [size, name] of [[1e12, "trillion"], [1e9, "billion"], [1e6, "million"]])
      if (v >= size) return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(v / size) + " " + name;
    return "";
  }
  const symbol = { bullseye: "🎯", over: "🔺", under: "🔻" };
  const api = { dayNumber, puzzle, verdict, score, headline, money, words, symbol };
  if (typeof module !== "undefined") module.exports = api; else root.Game = api;
})(this);
