
"use client";

import { useState, Suspense } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useAppData } from "@/context/AppDataContext";

export default function ClassDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-sm text-[#5A6573]">
          Loading class details...
        </div>
      }
    >
      <ClassDetailsContent />
    </Suspense>
  );
}

function ClassDetailsContent() {
  const { id } = useParams();
  const classId = Number(id);

  const {
    classes,
    students,
    teachers,
    updateClass,
    addStudentsToClass,
    removeStudentFromClass
  } = useAppData();

  // Find selected class
  const classItem = classes.find(
    (item) => item.id === classId
  );

  // Students belonging to this class
  const classStudents = students.filter(
    (student) => student.classIds.includes(classId)
  );

  // Search existing students
  const [search, setSearch] = useState("");

  const filteredStudents = classStudents.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.rollNumber.toLowerCase().includes(search.toLowerCase())
  );

  // Display all filtered students
  const visibleStudents = filteredStudents;

  // Add students modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [availableSearch, setAvailableSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);

  // Students not already assigned to this class
  const availableStudents = students.filter(
    (student) =>
      !student.classIds.includes(classId) &&
      (
        student.name.toLowerCase().includes(availableSearch.toLowerCase()) ||
        student.rollNumber.toLowerCase().includes(availableSearch.toLowerCase())
      )
  );

  // Remove confirmation
  const [removeId, setRemoveId] = useState(null);

  const studentToRemove = classStudents.find(
    (student) => student.id === removeId
  );

  // Edit class modal
  const [showEditModal, setShowEditModal] = useState(false);

  const [editForm, setEditForm] = useState({
    name: "",
    subject: "",
    teacher: "",
    year: ""
  });

  function openEditModal() {
    setEditForm({
      name: classItem.name,
      subject: classItem.subject,
      teacher: classItem.teacher,
      year: classItem.year
    });

    setShowEditModal(true);
  }

  function handleEditSubmit(e) {
    e.preventDefault();

    if (!editForm.name.trim() || !editForm.subject.trim()) {
      alert("Class name and subject are required.");
      return;
    }

    updateClass(classId, editForm);
    setShowEditModal(false);
  }

  function toggleStudent(studentId) {
    setSelectedIds((previous) =>
      previous.includes(studentId)
        ? previous.filter((id) => id !== studentId)
        : [...previous, studentId]
    );
  }

  function handleAddStudents() {
    addStudentsToClass(classId, selectedIds);

    setSelectedIds([]);
    setAvailableSearch("");
    setShowAddModal(false);
  }

  function handleRemoveStudent() {
    removeStudentFromClass(classId, removeId);
    setRemoveId(null);
  }

  // Invalid class
  if (!classItem) {
    return (
      <div className="p-8">
        <h1 className="text-xl font-bold">
          Class not found
        </h1>

        <Link
          href="/classes"
          className="text-[#2350C8] text-sm mt-3 inline-block"
        >
          Back to Classes
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8">
      {/* Breadcrumb */}
      <div className="text-xs text-[#5A6573] mb-5">
        <Link href="/classes" className="hover:text-[#2350C8]">
          Classes
        </Link>

        <span className="mx-2">/</span>

        <span>{classItem.name}</span>
      </div>

      {/* Class Heading */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-7">
        <div>
          <h1 className="text-2xl font-bold">
            {classItem.name} · {classItem.subject}
          </h1>

          <p className="text-sm text-[#5A6573] mt-1">
            Teacher: {classItem.teacher} · {classItem.year} · {classStudents.length} students
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={openEditModal}
            className="border border-[#DCE1E8] bg-white px-4 py-2 rounded-md text-sm hover:bg-gray-50"
          >
            Edit class
          </button>

          <button
            onClick={() => {
              setSelectedIds([]);
              setAvailableSearch("");
              setShowAddModal(true);
            }}
            className="bg-[#2350C8] text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700"
          >
            Add students
          </button>
        </div>
      </div>

      {/* Student Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <h2 className="font-semibold text-base">
          Students in this class
        </h2>

        <input
          type="text"
          placeholder="Search by name or roll no."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-64 border border-[#DCE1E8] rounded-md px-3 py-2 text-sm bg-white outline-none focus:ring-2 focus:ring-blue-200"
        />
      </div>

      {/* Student Table */}
      <div className="bg-white border border-[#DCE1E8] rounded-lg overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-[#5A6573]">
            <tr>
              <th className="px-4 py-3 font-medium">Roll no.</th>
              <th className="px-4 py-3 font-medium">Student</th>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {visibleStudents.map((student) => (
              <tr
                key={student.id}
                className="border-t border-[#DCE1E8] hover:bg-gray-50"
              >
                <td className="px-4 py-3">
                  {student.rollNumber}
                </td>

                <td className="px-4 py-3 font-medium">
                  {student.name}
                </td>

                <td className="px-4 py-3 text-[#5A6573]">
                  {student.email || "—"}
                </td>

                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => setRemoveId(student.id)}
                    className="border border-[#B4500E] text-[#B4500E] rounded-md px-3 py-1.5 text-xs hover:bg-orange-50"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Empty State */}
        {filteredStudents.length === 0 && (
          <div className="text-center py-12 text-sm text-[#5A6573]">
            {search
              ? "No students found."
              : "No students in this class yet."}
          </div>
        )}
      </div>

      <p className="text-xs text-[#5A6573] mt-4">
        Showing {visibleStudents.length} of {filteredStudents.length} students.
        {" "}Remove takes a student out of this class only.
      </p>

      {/* ADD STUDENTS MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-lg">
                Add students to {classItem.name}
              </h2>

              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-500 text-xl"
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            <input
              type="text"
              placeholder="Search students..."
              value={availableSearch}
              onChange={(e) => setAvailableSearch(e.target.value)}
              className="w-full border border-[#DCE1E8] rounded-md px-3 py-2 text-sm mb-4 outline-none focus:ring-2 focus:ring-blue-200"
            />

            <div className="border border-[#DCE1E8] rounded-md max-h-56 overflow-y-auto">
              {availableStudents.map((student) => (
                <label
                  key={student.id}
                  className="flex items-center gap-3 px-3 py-3 border-b last:border-b-0 border-[#DCE1E8] cursor-pointer hover:bg-gray-50"
                >
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(student.id)}
                    onChange={() => toggleStudent(student.id)}
                    className="accent-[#2350C8]"
                  />

                  <span className="text-sm">
                    {student.name} · {student.rollNumber}
                  </span>
                </label>
              ))}

              {availableStudents.length === 0 && (
                <p className="text-center text-sm text-[#5A6573] p-5">
                  No available students found.
                </p>
              )}
            </div>

            <p className="text-xs text-[#5A6573] mt-3">
              Only students who aren't in this class are listed.
            </p>

            <div className="flex items-center justify-between mt-5">
              <span className="text-sm text-[#5A6573]">
                {selectedIds.length} selected
              </span>

              <div className="flex gap-2">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="border border-[#DCE1E8] px-3 py-2 rounded-md text-sm"
                >
                  Cancel
                </button>

                <button
                  onClick={handleAddStudents}
                  disabled={selectedIds.length === 0}
                  className="bg-[#2350C8] text-white px-3 py-2 rounded-md text-sm disabled:opacity-50"
                >
                  Add {selectedIds.length} students
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* EDIT CLASS MODAL */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <form
            onSubmit={handleEditSubmit}
            className="bg-white rounded-xl shadow-xl w-full max-w-md p-6"
          >
            <div className="flex justify-between mb-5">
              <h2 className="font-bold text-lg">
                Edit class
              </h2>

              <button
                type="button"
                onClick={() => setShowEditModal(false)}
                className="text-gray-500 text-xl"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1">
                  Class name
                </label>

                <input
                  value={editForm.name}
                  onChange={(e) =>
                    setEditForm({ ...editForm, name: e.target.value })
                  }
                  className="w-full border border-[#DCE1E8] rounded-md px-3 py-2 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-1">
                  Subject
                </label>

                <input
                  value={editForm.subject}
                  onChange={(e) =>
                    setEditForm({ ...editForm, subject: e.target.value })
                  }
                  className="w-full border border-[#DCE1E8] rounded-md px-3 py-2 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-1">
                  Academic year
                </label>

                <select
                  value={editForm.year}
                  onChange={(e) =>
                    setEditForm({ ...editForm, year: e.target.value })
                  }
                  className="w-full border border-[#DCE1E8] rounded-md px-3 py-2 text-sm bg-white"
                >
                  <option>2026-27</option>
                  <option>2027-28</option>
                  <option>2028-29</option>
                </select>
              </div>

              <div>
                <label className="block text-sm mb-1">
                  Teacher
                </label>

                <select
                  value={editForm.teacher}
                  onChange={(e) =>
                    setEditForm({ ...editForm, teacher: e.target.value })
                  }
                  className="w-full border border-[#DCE1E8] rounded-md px-3 py-2 text-sm bg-white"
                >
                  {teachers.map((teacher) => (
                    <option key={teacher.id} value={teacher.name}>
                      {teacher.name}
                    </option>
                  ))}

                  <option>Not assigned</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-5">
              <button
                type="button"
                onClick={() => setShowEditModal(false)}
                className="border border-[#DCE1E8] px-4 py-2 rounded-md text-sm"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="bg-[#2350C8] text-white px-4 py-2 rounded-md text-sm"
              >
                Save changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* REMOVE STUDENT CONFIRMATION */}
      {removeId !== null && studentToRemove && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-sm p-6">
            <h2 className="font-bold text-lg mb-2">
              Remove {studentToRemove.name}?
            </h2>

            <p className="text-sm text-[#5A6573] mb-5">
              This removes the student from {classItem.name} only.
              The student will remain in the Students list and other classes.
            </p>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setRemoveId(null)}
                className="border border-[#DCE1E8] px-4 py-2 rounded-md text-sm"
              >
                Cancel
              </button>

              <button
                onClick={handleRemoveStudent}
                className="bg-[#B4500E] text-white px-4 py-2 rounded-md text-sm"
              >
                Remove student
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
