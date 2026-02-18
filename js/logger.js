export function logAction(action, user) {
    console.log(`[LOG] ${new Date().toISOString()} | ${user} | ${action}`);

    db.collection("logs").add({
        user: user,
        action: action,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    });
}