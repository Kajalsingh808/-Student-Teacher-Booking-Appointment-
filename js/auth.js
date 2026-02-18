function register(email, password, role) {
    auth.createUserWithEmailAndPassword(email, password)
        .then(userCredential => {
            db.collection("users").doc(userCredential.user.uid).set({
                email: email,
                role: role,
                approved: role === "student" ? false : true
            });
            alert("Registered Successfully");
        })
        .catch(error => alert(error.message));
}

function login(email, password) {
    auth.signInWithEmailAndPassword(email, password)
        .then(userCredential => {
            db.collection("users").doc(userCredential.user.uid).get()
                .then(doc => {
                    const role = doc.data().role;
                    if (role === "admin") window.location = "admin.html";
                    else if (role === "teacher") window.location = "teacher.html";
                    else window.location = "student.html";
                });
        })
        .catch(error => alert(error.message));
}