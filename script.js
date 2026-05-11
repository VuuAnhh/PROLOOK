const THE_KEY = "VUANHH"; 

function runLogin() {
    const input = document.getElementById('keyField').value;
    const music = document.getElementById('bg-music');

    if (input === THE_KEY) {
        // "MỞ KHÓA" NHẠC NGAY KHI BẤM LOGIN
        music.play().then(() => {
            music.pause();
            music.currentTime = 0;
        }).catch(e => console.log("Cần tương tác người dùng"));

        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('loading-screen').style.display = 'block';
        
        setTimeout(() => {
            document.getElementById('loading-screen').style.display = 'none';
            document.getElementById('menu-screen').style.display = 'block';
            showToast("ĐĂNG NHẬP THÀNH CÔNG!");
        }, 2000);
    } else {
        showToast("KEY KHÔNG HỢP LỆ HOẶC HẾT HẠN!");
    }
}

function handleToggle(element, name) {
    const loadingBox = document.getElementById('action-loading');
    const progressBar = document.getElementById('progress-bar');
    const statusText = document.getElementById('loading-status');
    const music = document.getElementById('bg-music');

    if (element.checked) {
        // PHÁT NHẠC REMIX
        if (name === 'Nhạc Cực Căng') {
            music.play().catch(e => showToast("Vui lòng chạm màn hình!"));
        }

        loadingBox.style.display = 'block';
        statusText.innerText = "Đang nạp " + name + "...";
        progressBar.style.width = '0%';
        let width = 0;
        let interval = setInterval(() => {
            if (width >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    loadingBox.style.display = 'none';
                    showToast("KÍCH HOẠT " + name + " XONG!");
                }, 400);
            } else {
                width += 5; 
                progressBar.style.width = width + '%';
            }
        }, 40);
    } else {
        if (name === 'Nhạc Cực Căng') {
            music.pause();
            music.currentTime = 0;
        }
        showToast("ĐÃ TẮT " + name);
        loadingBox.style.display = 'none';
    }
}

function showToast(msg) {
    const t = document.getElementById('toast');
    t.innerText = msg;
    t.style.top = "20px";
    setTimeout(() => { t.style.top = "-60px"; }, 2000);
}

function masterToggle(status) {
    const music = document.getElementById('bg-music');
    document.querySelectorAll('.switch input').forEach(cb => cb.checked = status);
    if (status) { music.play(); } else { music.pause(); music.currentTime = 0; }
    showToast(status ? "ĐÃ BẬT TẤT CẢ" : "ĐÃ TẮT TẤT CẢ");
}
