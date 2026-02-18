// Approve Appointment
function approveAppointment(id) {
    db.collection("appointments").doc(id).update({
        status: "Approved"
    });
}

// Cancel Appointment
function cancelAppointment(id) {
    db.collection("appointments").doc(id).update({
        status: "Cancelled"
    });
}

// View All Appointments
function loadAppointments(teacherId) {
    db.collection("appointments")
        .where("teacherId", "==", teacherId)
        .get()
        .then(snapshot => {
            snapshot.forEach(doc => {
                console.log(doc.data());
            });
        });
}