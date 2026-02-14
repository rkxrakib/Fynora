function doTask(taskId, title, reward, type, link) {
    window.open(link, '_blank');
    
    const userId = "USER_TELEGRAM_ID"; // এখানে টেলিগ্রাম থেকে পাওয়া আইডি বসবে

    if (type === 'manual') {
        db.ref('submissions').push({
            userId: userId,
            taskTitle: title,
            reward: reward,
            status: 'pending'
        });
        alert("Task submitted! Admin will review it.");
    } else {
        // Automatic reward logic
        db.ref('users/' + userId + '/balance').transaction(c => (c || 0) + parseInt(reward));
        alert("Task completed! Reward added.");
    }
}