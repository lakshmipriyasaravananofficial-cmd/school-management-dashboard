
"use client";

import { useState } from "react";
import { useAppData } from "@/context/AppDataContext";
import Link from "next/link";

export default function ClassesPage() {
  const {
    classes,
    students,
    teachers,
    addClass,
    updateClass,
    deleteClass
  } = useAppData();

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const emptyForm = {
    name: "",
    subject: "",
    teacher: "Priya S",
    year: "2026-27"
  };

  const [form, setForm] = useState(emptyForm);

  // Calculate student count for every class
  const classesWithCounts = classes.map((item) => ({
    ...item,
    students: students.filter((student) =>
      student.classIds.includes(item.id)
    ).length
  }));

  // Search classes
  const filteredClasses = classesWithCounts.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.subject.toLowerCase().includes(search.toLowerCase())
  );

  // Open Add Modal
  function openAddModal() {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  }

  // Open Edit Modal
  function openEditModal(item) {
    setEditingId(item.id);

    setForm({
      name: item.name,
      subject: item.subject,
      teacher: item.teacher,
      year: item.year
    });

    setShowModal(true);
  }

  // Save class
  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name.trim() || !form.subject.trim()) {
      alert("Please enter class name and subject.");
      return;
    }

    if (editingId !== null) {
      updateClass(editingId, form);
    } else {
      addClass(form);
    }

    setShowModal(false);
  }

  // Delete class
  function handleDelete() {
    deleteClass(deleteId);
    setDeleteId(null);
  }

  const classToDelete = classes.find(
    (item) => item.id === deleteId
  );

  return (
    <div className="p-6 md:p-8">

      {/* Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold">Classes</h1>

          <p className="text-sm text-[#5A6573] mt-1">
            {classes.length} classes in 2026-27
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            placeholder="Search by class or subject"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-64 border border-[#DCE1E8] rounded-md px-3 py-2 text-sm bg-white outline-none focus:ring-2 focus:ring-blue-200"
          />

          <button
            onClick={openAddModal}
            className="bg-[#2350C8] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
          >
            Add class
          </button>
        </div>
      </div>

      {/* Classes Table */}
      <div className="bg-white border border-[#DCE1E8] rounded-lg overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-[#5A6573]">
            <tr>
              <th className="px-4 py-3 font-medium">Class</th>
              <th className="px-4 py-3 font-medium">Subject</th>
              <th className="px-4 py-3 font-medium">Teacher</th>
              <th className="px-4 py-3 text-center font-medium">Students</th>
              <th className="px-4 py-3 text-center font-medium">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredClasses.map((item) => (
              <tr
                key={item.id}
                className="border-t border-[#DCE1E8] hover:bg-gray-50"
              >
                <td className="px-4 py-3 font-medium">
                  <Link
                    href={`/classes/${item.id}`}
                    className="text-[#2350C8] hover:underline"
                  >
                    {item.name}
                  </Link>
                </td>

                <td className="px-4 py-3">{item.subject}</td>

                <td className="px-4 py-3">
                  {item.teacher === "Not assigned" ? (
                    <span className="text-[#B4500E]">
                      {item.teacher}
                    </span>
                  ) : item.teacher}
                </td>

                <td className="px-4 py-3 text-center">
                  {item.students}
                </td>

                <td className="px-4 py-3">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => openEditModal(item)}
                      className="border border-[#DCE1E8] rounded-md px-3 py-1.5 text-xs hover:bg-gray-100"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => setDeleteId(item.id)}
                      className="border border-[#B4500E] text-[#B4500E] rounded-md px-3 py-1.5 text-xs hover:bg-orange-50"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredClasses.length === 0 && (
          <div className="text-center py-12 text-sm text-[#5A6573]">
            No classes found.
          </div>
        )}
      </div>

      {/* ADD / EDIT MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">

            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-bold">
                {editingId !== null ? "Edit class" : "Add class"}
              </h2>

              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 text-xl"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <label className="block text-sm font-medium mb-1">
                  Class name
                </label>

                <input
                  type="text"
                  placeholder="e.g. CSE 3C"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className="w-full border border-[#DCE1E8] rounded-md px-3 py-2 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="e.g. Operating Systems"
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  className="w-full border border-[#DCE1E8] rounded-md px-3 py-2 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Academic year
                </label>

                <select
                  value={form.year}
                  onChange={(e) =>
                    setForm({ ...form, year: e.target.value })
                  }
                  className="w-full border border-[#DCE1E8] rounded-md px-3 py-2 text-sm bg-white"
                >
                  <option>2026-27</option>
                  <option>2027-28</option>
                  <option>2028-29</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Teacher
                </label>

                <select
                  value={form.teacher}
                  onChange={(e) =>
                    setForm({ ...form, teacher: e.target.value })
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

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="border border-[#DCE1E8] px-4 py-2 rounded-md text-sm"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="bg-[#2350C8] text-white px-4 py-2 rounded-md text-sm"
                >
                  {editingId !== null ? "Save changes" : "Save class"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      {deleteId !== null && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-sm p-6">

            <h2 className="font-bold text-lg mb-2">
              Delete {classToDelete?.name}?
            </h2>

            <p className="text-sm text-[#5A6573] mb-5">
              This removes the class but keeps its students in the Students list.
              This action cannot be undone.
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
                Delete class
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
