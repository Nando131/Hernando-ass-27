let students = [
  { id: 1, name: "Budi", age: "15", major: "RPL" },
  { id: 2, name: "Siti", age: "16", major: "TKJ" },
];
let nextId = 3;

export default {
  getAll: () => students,
  add: (data) => {
    const newStudent = { id: nextId++, ...data };
    students.push(newStudent);
    return newStudent;
  },
  update: (id, data) => {
    const idx = students.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    students[idx] = { ...students[idx], ...data };
    return students[idx];
  },
  remove: (id) => {
    const idx = students.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    return students.splice(idx, 1)[0];
  },
};
