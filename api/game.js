export default function handler(req, res) {
  const winChance = 0.4;
  const win = Math.random() < winChance;

  res.json({
    win,
    message: win ? "💰 You WON!" : "❌ Try again"
  });
}
