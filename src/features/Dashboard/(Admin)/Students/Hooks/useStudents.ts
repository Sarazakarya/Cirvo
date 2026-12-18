import { useCallback, useMemo, useState } from "react";

import { studentsList } from "../data/students";
import { CohortFilter } from "../types/StudentType";

const useStudents = () => {
  const [selectedCohort, setSelectedCohort] = useState<CohortFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState(
    studentsList[0]?.id ?? "",
  );

  const filteredStudents = useMemo(() => {
    return studentsList.filter((student) => {
      const searchText = searchQuery.toLowerCase().trim();

      const studentName = student.name.toLowerCase();
      const mentorName = student.mentor.toLowerCase();
      const studentPhone = student.phone;

      const isSameCohort =
        selectedCohort === "all" || student.cohort === selectedCohort;

      const matchesSearch =
        studentName.includes(searchText) ||
        mentorName.includes(searchText) ||
        studentPhone.includes(searchText);

      return isSameCohort && matchesSearch;
    });
  }, [selectedCohort, searchQuery]);

  const selectedStudent = useMemo(() => {
    const student = filteredStudents.find(
      (student) => student.id === selectedStudentId,
    );

    return student || filteredStudents[0] || null;
  }, [filteredStudents, selectedStudentId]);

  const avgAttendance = useMemo(() => {
    if (studentsList.length === 0) {
      return 0;
    }

    let totalAttendance = 0;

    studentsList.forEach((student) => {
      totalAttendance += student.attendanceRate;
    });

    return Math.round(totalAttendance / studentsList.length);
  }, []);

  const belowMinimumCount = useMemo(() => {
    const studentsBelowMinimum = studentsList.filter(
      (student) => student.attendanceRate < 80,
    );

    return studentsBelowMinimum.length;
  }, []);

  const handleExportCsv = useCallback(() => {
    const headers = [
      "Name",
      "Phone",
      "Cohort",
      "Mentor",
      "Attendance",
      "Late",
      "Status",
    ];

    const studentRows = filteredStudents.map((student) => {
      return [
        student.name,
        student.phone,
        student.cohort,
        student.mentor,
        `${student.attendanceRate}%`,
        student.lateCount,
        student.status,
      ];
    });

    const allRows = [headers, ...studentRows];

    const csvContent = allRows
      .map((row) => {
        return row.map((value) => `"${value}"`).join(",");
      })
      .join("\n");

    const blob = new Blob(["\uFEFF", csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const fileUrl = URL.createObjectURL(blob);

    const downloadLink = document.createElement("a");
    downloadLink.href = fileUrl;
    downloadLink.download = "students-attendance.csv";
    downloadLink.click();

    URL.revokeObjectURL(fileUrl);
  }, [filteredStudents]);

  return {
    selectedCohort,
    setSelectedCohort,
    searchQuery,
    setSearchQuery,
    selectedStudent,
    setSelectedStudentId,
    filteredStudents,
    avgAttendance,
    belowMinimumCount,
    handleExportCsv,
  };
};

export default useStudents;
