const students = [
  { name: "Aisha", course: "DIT", year: 1, gpa: 3.6 },
  { name: "Ben", course: "DS", year: 2, gpa: 3.2 },
  { name: "Chloe", course: "DIT", year: 1, gpa: 3.9 },
  { name: "Daniel", course: "DIT", year: 2, gpa: 2.8 },
  { name: "Evelyn", course: "DS", year: 1, gpa: 3.7 },
  { name: "Farah", course: "DIT", year: 2, gpa: 3.4 }
];

// Task 1: Return student objects whose course equals courseCode.
function getStudentsByCourse(items, courseCode) {
  // TODO: Use filter() and return the resulting array.
  const normalisedQuery = courseCode.toLowerCase();
  return items.filter((student) => {
    // TODO: return true when the course matches.
    return student.course.toLowerCase().includes(normalisedQuery);
  });
}

// Task 2: Return student objects whose GPA is >= minimumGpa.
function getStudentsByGpa(items, minimumGpa) {
  // TODO: Use filter() and return the resulting array.
  return items.filter((student) => {
    // TODO: return true when the course matches.
    return student.gpa >= minimumGpa;
  });
}


// Task 3: Return new objects with only name and course properties.
function getStudentSummaries(items) {
  // TODO: Use map() and return the resulting array.
  return items.map((student) => {
    return {
      // TODO: add name and course.
      name: student.name,
      course: student.course
    };
  });
}


// Task 4: Return the number of students matching courseCode.
// Reuse Task 1 rather than writing a second filter.
function countStudentsByCourse(items, courseCode) {
  // TODO: Return a number.
  return getStudentsByCourse(items, courseCode).length;
}

// Open index.html and inspect the browser Console after saving app.js.
console.log("Task 1 (DIT names):", getStudentsByCourse(students, "DIT")?.map(s => s.name));
console.log("Task 2 (GPA >= 3.5 names):", getStudentsByGpa(students, 3.5)?.map(s => s.name));
console.log("Task 3 (first summary):", getStudentSummaries(students)?.[0]);
console.log("Task 4 (DS count):", countStudentsByCourse(students, "DS"));
console.log("Check: no matching course:", getStudentsByCourse(students, "DCS"));
