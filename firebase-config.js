// =====================================================================
//  Wire the Mountain: Engineering Challenge settings
//  These Firebase values are designed to be public. Your data is protected
//  by the security rules (firestore.rules), not by keeping these secret.
// =====================================================================

window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyAgB1Jk3rbL8i8DFSZqakb7Q40nVx-gKYA",
  authDomain: "wire-the-mountain.firebaseapp.com",
  projectId: "wire-the-mountain",
  storageBucket: "wire-the-mountain.firebasestorage.app",
  messagingSenderId: "591015005155",
  appId: "1:591015005155:web:f95178fd4cec5f5b2f6ed6"
};

// The competition's name in the database. It must match "eng-comp-2026" in
// firestore.rules, so don't change one without the other.
window.EVENT_CODE = "eng-comp-2026";
