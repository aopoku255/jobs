export default async function handler(req, res) {
  const r = await fetch("https://api.npoint.io/7e64cc332afeba990369");
  const data = await r.json();
  res.status(200).json(data);
}
