import store from "../../../lib/studentsStore";

export default function handler(req, res) {
  const id = parseInt(req.query.id);

  if (req.method === "PUT") {
    const { name, age, major } = req.body;
    const updated = store.update(id, { name, age, major });
    if (!updated) return res.status(404).send("Siswa tidak ditemukan");
    return res.status(200).json(updated);
  }

  if (req.method === "DELETE") {
    const removed = store.remove(id);
    if (!removed) return res.status(404).send("Siswa tidak ditemukan");
    return res.status(200).json(removed);
  }

  res.status(405).end();
}
