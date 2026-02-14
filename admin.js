// Firebase Config (Same as app.js)
const firebaseConfig = {
    apiKey: "AIzaSyDvtZJhIN850tU7cETuiqRyCyjCBdlFt-Y",
    authDomain: "fynora-81313.firebaseapp.com",
    databaseURL: "https://fynora-81313-default-rtdb.firebaseio.com",
    projectId: "fynora-81313",
    storageBucket: "fynora-81313.firebasestorage.app",
    messagingSenderId: "593306264446",
    appId: "1:593306264446:web:da476d4c77ae4ede6b492f"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// ১. নতুন টাস্ক যোগ করা
function addTask() {
    const title = document.getElementById('taskTitle').value;
    const reward = document.getElementById('taskReward').value;
    const link = document.getElementById('taskLink').value;
    const type = document.getElementById('taskType').value;

    const newTaskRef = db.ref('tasks').push();
    newTaskRef.set({
        title, reward, link, type, id: newTaskRef.key
    }).then(() => alert("Task Added Successfully!"));
}

// ২. পেন্ডিং টাস্কগুলো দেখা
db.ref('submissions').on('value', (snapshot) => {
    const list = document.getElementById('pendingTasksList');
    list.innerHTML = "";
    const data = snapshot.val();
    if (!data) { list.innerHTML = "No pending tasks."; return; }

    for (let id in data) {
        const sub = data[id];
        list.innerHTML += `
            <div style="border-bottom: 1px solid #444; padding: 10px;">
                <p>User: ${sub.userId} | Task: ${sub.taskTitle}</p>
                <button class="btn-approve" onclick="approveTask('${id}', '${sub.userId}', ${sub.reward})">Approve</button>
                <button class="btn-reject" onclick="rejectTask('${id}')">Reject</button>
            </div>
        `;
    }
});

// টাস্ক অ্যাপ্রুভ করা
function approveTask(submissionId, userId, reward) {
    const userRef = db.ref('users/' + userId + '/balance');
    userRef.transaction((current) => (current || 0) + parseInt(reward));
    db.ref('submissions/' + submissionId).remove();
    alert("Approved!");
}

// টাস্ক রিজেক্ট করা
function rejectTask(submissionId) {
    db.ref('submissions/' + submissionId).remove();
    alert("Rejected!");
}

// ৩. ইউজার ব্যান এবং ব্যালেন্স আপডেট
function updateBalance() {
    const uid = document.getElementById('targetUserId').value;
    const amount = document.getElementById('newBalance').value;
    db.ref('users/' + uid).update({ balance: parseInt(amount) });
    alert("Balance Updated!");
}

function banUser() {
    const uid = document.getElementById('targetUserId').value;
    db.ref('users/' + uid + '/banned').once('value', snap => {
        const status = snap.val() || false;
        db.ref('users/' + uid).update({ banned: !status });
        alert(status ? "User Unbanned!" : "User Banned!");
    });
}