
"use client";

import { useMemo, useState } from "react";
import { useAppData } from "@/context/AppDataContext";

const emptyForm = {
  name: "",
  rollNumber: "",
  email: "",
  classIds: [],
};

export default function StudentsPage() {
  const {
    students,
    classes,
    addStudent,
    updateStudent,
    deleteStudent,
  } = useAppData();

  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const studentsPerPage = 20;

  // SEARCH AND FILTER

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        student.name.toLowerCase().includes(searchText) ||
        student.rollNumber.toLowerCase().includes(searchText) ||
        (student.email || "").toLowerCase().includes(searchText);

      const matchesClass =
        classFilter === "all" ||
        student.classIds.includes(Number(classFilter));

      return matchesSearch && matchesClass;
    });
  }, [students, search, classFilter]);

  // PAGINATION

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStudents.length / studentsPerPage)
  );

  const safePage = Math.min(currentPage, totalPages);

  const startIndex = (safePage - 1) * studentsPerPage;

  const visibleStudents = filteredStudents.slice(
    startIndex,
    startIndex + studentsPerPage
  );

  // OPEN ADD MODAL

  function openAddModal() {
    setEditingStudent(null);
    setForm(emptyForm);
    setShowModal(true);
  }

  // OPEN EDIT MODAL

  function openEditModal(student) {
    setEditingStudent(student);

    setForm({
      name: student.name,
      rollNumber: student.rollNumber,
      email: student.email || "",
      classIds: [...student.classIds],
    });

    setShowModal(true);
  }

  // SELECT OR UNSELECT CLASS

  function toggleClass(classId) {
    setForm((previous) => ({
      ...previous,
      classIds: previous.classIds.includes(classId)
        ? previous.classIds.filter((id) => id !== classId)
        : [...previous.classIds, classId],
    }));
  }

  // SAVE STUDENT

  function handleSubmit(e) {
    e.preventDefault();

    const cleanRollNumber = form.rollNumber.trim();

    if (!form.name.trim() || !cleanRollNumber) {
      alert("Student name and roll number are required.");
      return;
    }

    const duplicateRollNumber = students.some(
      (student) =>
        student.rollNumber.toLowerCase() ===
          cleanRollNumber.toLowerCase() &&
        student.id !== editingStudent?.id
    );

    if (duplicateRollNumber) {
      alert("This roll number already exists.");
      return;
    }

    const studentData = {
      name: form.name.trim(),
      rollNumber: cleanRollNumber,
      email: form.email.trim(),
      classIds: form.classIds,
    };

    if (editingStudent) {
      updateStudent(editingStudent.id, studentData);
    } else {
      addStudent(studentData);
    }

    setShowModal(false);
    setEditingStudent(null);
    setForm(emptyForm);
    setCurrentPage(1);
  }

  // DELETE STUDENT

  function handleDelete() {
    deleteStudent(deleteId);
    setDeleteId(null);
  }

  // CLASS NAMES FOR EACH STUDENT

  function getStudentClasses(student) {
    return classes
      .filter((classItem) =>
        student.classIds.includes(classItem.id)
      )
      .map((classItem) => classItem.name);
  }

  // RESET PAGINATION WHEN SEARCH OR FILTER CHANGES

  function handleSearch(value) {
    setSearch(value);
    setCurrentPage(1);
  }

  function handleClassFilter(value) {
    setClassFilter(value);
    setCurrentPage(1);
  }

  const studentToDelete = students.find(
    (student) => student.id === deleteId
  );

  return (
    <div className="p-6 md:p-8">

      {/* PAGE HEADER */}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-7">
        <div>
          <h1 className="text-2xl font-bold text-[#14202B]">
            Students
          </h1>

          <p className="text-sm text-[#5A6573] mt-1">
            Manage student records and class assignments.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="bg-[#2350C8] text-white px-4 py-2.5 rounded-md text-sm font-medium hover:bg-blue-700"
        >
          + Add student
        </button>
      </div>

      {/* SUMMARY */}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-white border border-[#DCE1E8] rounded-lg p-5">
          <p className="text-sm text-[#5A6573]">
            Total students
          </p>

          <h2 className="text-2xl font-bold text-[#14202B] mt-2">
            {students.length}
          </h2>
        </div>

        <div className="bg-white border border-[#DCE1E8] rounded-lg p-5">
          <p className="text-sm text-[#5A6573]">
            Students without a class
          </p>

          <h2 className="text-2xl font-bold text-[#14202B] mt-2">
            {students.filter(
              (student) => student.classIds.length === 0
            ).length}
          </h2>
        </div>
      </div>

      {/* SEARCH AND FILTER */}

      <div className="flex flex-col md:flex-row gap-3 mb-5">
        <input
          type="text"
          placeholder="Search by name, roll number or email..."
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          className="flex-1 border border-[#DCE1E8] rounded-md px-3 py-2.5 text-sm bg-white outline-none focus:ring-2 focus:ring-blue-200"
        />

        <select
          value={classFilter}
          onChange={(e) => handleClassFilter(e.target.value)}
          className="w-full md:w-56 border border-[#DCE1E8] rounded-md px-3 py-2.5 text-sm bg-white outline-none"
        >
          <option value="all">All classes</option>

          {classes.map((classItem) => (
            <option
              key={classItem.id}
              value={classItem.id}
            >
              {classItem.name}
            </option>
          ))}
        </select>
      </div>

      {/* STUDENTS TABLE */}

      <div className="bg-white border border-[#DCE1E8] rounded-lg overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-[#5A6573]">
            <tr>
              <th className="px-4 py-3 font-medium">
                Roll no.
              </th>

              <th className="px-4 py-3 font-medium">
                Student
              </th>

              <th className="px-4 py-3 font-medium">
                Email
              </th>

              <th className="px-4 py-3 font-medium">
                Class
              </th>

              <th className="px-4 py-3 font-medium text-right">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {visibleStudents.map((student) => (
              <tr
                key={student.id}
                className="border-t border-[#DCE1E8] hover:bg-gray-50"
              >
                <td className="px-4 py-3 text-[#5A6573]">
                  {student.rollNumber}
                </td>

                <td className="px-4 py-3 font-medium text-[#14202B]">
                  {student.name}
                </td>

                <td className="px-4 py-3 text-[#5A6573]">
                  {student.email || "—"}
                </td>

                <td className="px-4 py-3">
                  {getStudentClasses(student).length > 0
                    ? getStudentClasses(student).join(", ")
                    : "Not assigned"}
                </td>

                <td className="px-4 py-3 text-right whitespace-nowrap">
                  <button
                    onClick={() => openEditModal(student)}
                    className="border border-[#DCE1E8] rounded-md px-3 py-1.5 text-xs hover:bg-gray-100 mr-2"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => setDeleteId(student.id)}
                    className="border border-[#B4500E] text-[#B4500E] rounded-md px-3 py-1.5 text-xs hover:bg-orange-50"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredStudents.length === 0 && (
          <div className="text-center py-12 text-sm text-[#5A6573]">
            No students found.
          </div>
        )}
      </div>

      {/* PAGINATION */}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-4">
        <p className="text-xs text-[#5A6573]">
          Showing{" "}
          {filteredStudents.length === 0
            ? 0
            : startIndex + 1}
          {" "}to{" "}
          {Math.min(
            startIndex + studentsPerPage,
            filteredStudents.length
          )}
          {" "}of {filteredStudents.length} students
        </p>

        <div className="flex items-center gap-2">
          <button
            onClick={() =>
              setCurrentPage((page) => Math.max(1, page - 1))
            }
            disabled={safePage === 1}
            className="border border-[#DCE1E8] rounded-md px-3 py-2 text-sm disabled:opacity-40"
          >
            Previous
          </button>

          <span className="text-sm text-[#5A6573] px-2">
            Page {safePage} of {totalPages}
          </span>

          <button
            onClick={() =>
              setCurrentPage((page) =>
                Math.min(totalPages, page + 1)
              )
            }
            disabled={safePage === totalPages}
            className="border border-[#DCE1E8] rounded-md px-3 py-2 text-sm disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>

      {/* ADD / EDIT STUDENT MODAL */}

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-5">
              <h2 className="font-bold text-lg text-[#14202B]">
                {editingStudent ? "Edit student" : "Add student"}
              </h2>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-gray-500 text-xl"
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1">
                  Student name *
                </label>

                <input
                  value={form.name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      name: e.target.value,
                    })
                  }
                  placeholder="Enter student name"
                  className="w-full border border-[#DCE1E8] rounded-md px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-200"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-1">
                  Roll number *
                </label>

                <input
                  value={form.rollNumber}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      rollNumber: e.target.value,
                    })
                  }
                  placeholder="Enter roll number"
                  className="w-full border border-[#DCE1E8] rounded-md px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-200"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-1">
                  Email address
                </label>

                <input
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      email: e.target.value,
                    })
                  }
                  placeholder="Enter email address"
                  className="w-full border border-[#DCE1E8] rounded-md px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">
                  Assign classes
                </label>

                <div className="border border-[#DCE1E8] rounded-md max-h-40 overflow-y-auto">
                  {classes.map((classItem) => (
                    <label
                      key={classItem.id}
                      className="flex items-center gap-3 px-3 py-3 border-b last:border-b-0 border-[#DCE1E8] cursor-pointer hover:bg-gray-50"
                    >
                      <input
                        type="checkbox"
                        checked={form.classIds.includes(classItem.id)}
                        onChange={() => toggleClass(classItem.id)}
                        className="accent-[#2350C8]"
                      />

                      <span className="text-sm">
                        {classItem.name} · {classItem.subject}
                      </span>
                    </label>
                  ))}

                  {classes.length === 0 && (
                    <p className="text-sm text-[#5A6573] p-4">
                      No classes available.
                    </p>
                  )}
                </div>

                <p className="text-xs text-[#5A6573] mt-2">
                  You can assign a student to more than one class.
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="border border-[#DCE1E8] px-4 py-2 rounded-md text-sm"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="bg-[#2350C8] text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700"
              >
                {editingStudent ? "Save changes" : "Add student"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* DELETE CONFIRMATION */}

      {deleteId !== null && studentToDelete && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-sm p-6">
            <h2 className="font-bold text-lg mb-2 text-[#14202B]">
              Delete {studentToDelete.name}?
            </h2>

            <p className="text-sm text-[#5A6573] mb-5">
              This will permanently remove this student from
              the Students list and all assigned classes.
            </p>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setDeleteId(null)}
                className="border border-[#DCE1E8] px-4 py-2 rounded-md text-sm"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                className="bg-[#B4500E] text-white px-4 py-2 rounded-md text-sm"
              >
                Delete student
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
