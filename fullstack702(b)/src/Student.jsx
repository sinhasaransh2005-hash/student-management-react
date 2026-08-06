function Student({ name, age, course, grade }) {
  return (
    <div style={styles.card}>
      <div style={styles.avatar}>
        {name.charAt(0)}
      </div>

      <h2 style={styles.name}>{name}</h2>

      <p>
        <strong> Age:</strong> {age}
      </p>

      <p>
        <strong> Course:</strong> {course}
      </p>

      <p>
        <strong>Grade:</strong> {grade}
      </p>

      <button style={styles.button}>View Profile</button>
    </div>
  );
}

const styles = {
  card: {
    width: "280px",
    padding: "20px",
    margin: "15px",
    borderRadius: "20px",
    background: "linear-gradient(135deg, #89f7fe, #66a6ff)",
    color: "#fff",
    textAlign: "center",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
  },

  avatar: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    backgroundColor: "#fff",
    color: "#66a6ff",
    fontSize: "30px",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 15px",
  },

  name: {
    marginBottom: "15px",
  },

  button: {
    marginTop: "15px",
    padding: "10px 20px",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    backgroundColor: "#fff",
    color: "#66a6ff",
    fontWeight: "bold",
  },
};

export default Student;