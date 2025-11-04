import store from "../../../lib/studentsStore";

export default function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json(store.getAll());
  }

  if (req.method === "POST") {
    const { name, age, major } = req.body;
    if (!name || !age || !major) return res.status(400).send("Field tidak lengkap");
    const student = store.add({ name, age, major });
    return res.status(201).json(student);
  }

  res.status(405).end();
}
