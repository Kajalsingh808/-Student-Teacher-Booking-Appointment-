// Add Teacher
function addTeacher(name, dept, subject) {
    db.collection("teachers").add({
        name,
        department: dept,
        subject
    });
    alert("Teacher Added");
}

// Approve Student
function approveStudent(uid) {
    db.collection("users").doc(uid).update({
        approved: true
    });
    alert("Student Approved");
}