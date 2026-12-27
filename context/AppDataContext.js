
"use client";

import { createContext, useContext, useState } from "react";
import {
  initialClasses,
  initialStudents,
  initialTeachers,
} from "@/data/initialData";

const AppDataContext = createContext(null);

export function AppDataProvider({ children }) {
  const [classes, setClasses] = useState(initialClasses);
  const [students, setStudents] = useState(initialStudents);
  const [teachers] = useState(initialTeachers);

  // CLASS FUNCTIONS

  function addClass(classData) {
    const newClass = {
      ...classData,
      id: Date.now(),
    };

    setClasses((previous) => [...previous, newClass]);
  }

  function updateClass(id, updatedData) {
    setClasses((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, ...updatedData } : item
      )
    );
  }

  function deleteClass(id) {
    setClasses((previous) =>
      previous.filter((item) => item.id !== id)
    );

    setStudents((previous) =>
      previous.map((student) => ({
        ...student,
        classIds: student.classIds.filter(
          (classId) => classId !== id
        ),
      }))
    );

  }

  // STUDENT ASSIGNMENT FUNCTIONS

  function addStudentsToClass(classId, studentIds) {
    setStudents((previous) =>
      previous.map((student) =>
        studentIds.includes(student.id)
          ? {
              ...student,
              classIds: student.classIds.includes(classId)
                ? student.classIds
                : [...student.classIds, classId],
            }
          : student
      )
    );
  }

  function removeStudentFromClass(classId, studentId) {
    setStudents((previous) =>
      previous.map((student) =>
        student.id === studentId
          ? {
              ...student,
              classIds: student.classIds.filter(
                (id) => id !== classId
              ),
            }
          : student
      )
    );
  }

  // STUDENT MANAGEMENT FUNCTIONS

  function addStudent(studentData) {
    const newStudent = {
      ...studentData,
      id: Date.now(),
      classIds: studentData.classIds || [],
    };

    setStudents((previous) => [...previous, newStudent]);
  }

  function updateStudent(id, updatedData) {
    setStudents((previous) =>
      previous.map((student) =>
        student.id === id
          ? {
              ...student,
              ...updatedData,
              classIds: updatedData.classIds || [],
            }
          : student
      )
    );
  }

  function deleteStudent(id) {
    setStudents((previous) =>
      previous.filter((student) => student.id !== id)
    );
  }


  return (
    <AppDataContext.Provider
      value={{
        classes,
        students,
        teachers,
        addClass,
        updateClass,
        deleteClass,
        addStudentsToClass,
        removeStudentFromClass,
        addStudent,
        updateStudent,
        deleteStudent,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const context = useContext(AppDataContext);

  if (!context) {
    throw new Error(
      "useAppData must be used inside AppDataProvider"
    );
  }

  return context;
}
