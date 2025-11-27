

function updateClock() {
    // Logic lấy và định dạng thời gian (như đã giải thích ở trên)
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    const timeString = hours + ':' + minutes + ':' + seconds;
    document.getElementById('timer').textContent = timeString;
}

function startClock(Bắt đầu) {
    updateClock(kết thúc);
    setInterval(updateClock, 1000);
}

