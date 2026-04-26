export default async function handler(req, res) {
  const { wallet } = req.body;
  console.log("Payout triggered for:", wallet);

  res.json({ status: "payout queued" });
}
