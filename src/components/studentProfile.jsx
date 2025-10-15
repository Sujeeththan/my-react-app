function StudentProfile() {
     const fname = "sujeeththan";
      const lname = "kanagalingam"
      const email = "sujeeth@gmail.com";
      const age = 19;
      const isPresent = false;

    return(
         <>
      <div className="profile-container">
        <h2>Full Name: {fname} {lname}</h2>
        <h2>Name with initial: {lname.charAt().toLocaleUpperCase()}.{fname}</h2>
        <h2>Email: {email}</h2>
        <h2>Age: {age + 1}</h2>
        <h2>Status: {isPresent  ? "Present" : "Absent"}</h2>
      </div>
    </>
    )
}

export default StudentProfile;