// Search Teacher
function searchTeacher(name) {
    db.collection("teachers")
        .where("name", "==", name)
        .get()
        .then(snapshot => {
            snapshot.forEach(doc => {
                console.log(doc.data());
            });
        });
}

// Book Appointment
function bookAppointment(studentId, teacherId, date, message) {
    db.collection("appointments").add({
        studentId,
        teacherId,
        date,
        message,
        status: "Pending"
    });
    alert("Appointment Requested");
}