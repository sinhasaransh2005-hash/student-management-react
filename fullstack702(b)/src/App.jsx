import Student from "./Student";

function App() {
  const students = [
    { id: 1, name: "Harman Singh", age: 20, course: "CSE", grade: "A" },
    { id: 2, name: "Rahul Sharma", age: 21, course: "ECE", grade: "B+" },
    { id: 3, name: "Simran Kaur", age: 19, course: "IT", grade: "A+" },
    { id: 4, name: "Aman Verma", age: 22, course: "ME", grade: "B" },
    { id: 5, name: "Priya Gupta", age: 20, course: "CE", grade: "A" },
  ];

  return (
    <div>
      <h1>📚 Student List</h1>

      {students.map((student) => (
        <Student
          key={student.id}
          name={student.name}
          age={student.age}
          course={student.course}
          grade={student.grade}
        />
      ))}
    </div>
  );
}

export default App;