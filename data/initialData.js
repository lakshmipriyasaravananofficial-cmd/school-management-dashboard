
const names = [
  "Aarav Kumar",
  "Bhavya R",
  "Charan S",
  "Divya M",
  "Ezhil N",
  "Farhan A",
  "Karthik V",
  "Kavya D",
  "Kamal R",
  "Kevin R",
  "Lakshmi T",
  "Naveen B"
];

function createStudents(classId, prefix, count, startNumber) {
  return Array.from({ length: count }, (_, index) => {
    const name = names[index % names.length];

    return {
      id: `${classId}-${index + 1}`,
      name:
        index < names.length
          ? name
          : `${name} ${Math.floor(index / names.length) + 1}`,
      rollNumber: `${prefix}${String(startNumber + index).padStart(3, "0")}`,
      email:
        index % 3 === 1
          ? ""
          : `${name.split(" ")[0].toLowerCase()}@college.edu`,
      classIds: [classId]
    };
  });
}

export const initialClasses = [
  {
    id: 1,
    name: "CSE 3A",
    subject: "Data Structures",
    teacher: "Priya S",
    year: "2026-27"
  },
  {
    id: 2,
    name: "CSE 3B",
    subject: "DBMS",
    teacher: "Priya S",
    year: "2026-27"
  },
  {
    id: 3,
    name: "ECE 2A",
    subject: "Mathematics",
    teacher: "Arun K",
    year: "2026-27"
  },
  {
    id: 4,
    name: "MECH 1B",
    subject: "Engineering Drawing",
    teacher: "Not assigned",
    year: "2026-27"
  }
];

export const initialTeachers = [
  { id: 1, name: "Priya S" },
  { id: 2, name: "Arun K" }
];

export const initialStudents = [
  ...createStudents(1, "21CS", 42, 1),
  ...createStudents(2, "21CS", 40, 101),
  ...createStudents(3, "21EC", 38, 201)
];
