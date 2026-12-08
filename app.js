const scripts = [
  {level:1,text:"Tết 2027 đang đến rất gần, nhà ai muốn không gian sáng bừng và đón lộc đầu năm thì nhìn ngay chiếc đèn xoay 360 độ này trên màn hình!"},
  {level:1,text:"Trên giỏ hàng góc trái đang có đèn xoay 360 độ và bộ tranh Tết 2027, ai ưng mẫu nào bấm chọn ngay để áp mã ưu đãi trên phiên live nhé!"},
  {level:1,text:"Cầm trực tiếp chiếc đèn xoay trên tay mới thấy ánh sáng tỏa đều và nhịp xoay mượt thế nào, bật lên là thấy không khí Tết rõ rệt ngay!"},
  {level:1,text:"Ai đang phân vân chọn tranh treo phòng khách hay treo cửa ra vào cho năm 2027 thì bình luận không gian nhà mình để em tư vấn mẫu cân đối!"},
  {level:1,text:"Bộ tranh Tết 2027 bên em cầm chắc tay, sắc nét từng chi tiết, treo lên giúp góc nhà gọn gàng và nổi bật hơn hẳn!"},
  {level:1,text:"Đặt đồ trang trí Tết sớm giúp cả nhà chủ động thời gian treo lắp và chọn được mẫu mình thích, bấm vào giỏ hàng xem chi tiết ngay hôm nay!"},
  {level:1,text:"Ngại khoan tường làm hỏng bề mặt sơn thì cứ yên tâm, bộ tranh có sẵn phụ kiện hỗ trợ treo gọn nhẹ, tự tay lắp đặt cực kỳ dễ!"},
  {level:2,text:"Màu sắc em quay thực tế ngay tại phiên live để cả nhà nhìn rõ độ sáng và chi tiết thật, ưng mắt thì chốt ngay trên giỏ hàng!"},
  {level:2,text:"Phối một đôi đèn xoay 360 độ hai bên cùng bộ tranh Tết 2027 ở giữa tạo điểm nhấn cực hài hòa cho khu vực đón khách!"},
  {level:2,text:"Số lượng từng đợt có hạn theo kho, mẫu nào đang sáng đèn trên live là mẫu sẵn hàng, bấm mua ngay để giữ suất ưu đãi!"},
  {level:2,text:"Điểm cộng lớn của chiếc đèn xoay này là vận hành êm ái và dễ treo lắp, phù hợp cả hiên nhà, ban công lẫn phòng thờ!"},
  {level:2,text:"Cả nhà thích phong cách tranh Tết truyền thống sắc đỏ nổi bật hay mẫu trang trí hiện đại hơn, bình luận ý kiến để em đưa lên sát camera!"},
  {level:2,text:"Hàng trước khi đi đơn đều được kiểm tra kỹ và đóng gói cẩn thận để hạn chế va đập trên đường giao đến tay cả nhà!"},
  {level:2,text:"Đừng lướt qua vội nếu đang tìm món đồ trang trí Tết 2027 vừa đẹp mắt vừa dễ dùng, ghé xem ngay mã đèn và tranh đang ghim!"},
  {level:3,text:"Nghiêng nhẹ bề mặt tranh dưới ánh sáng là thấy rõ độ sắc nét và điểm nhấn trang trí, treo ngày Tết lên hình chụp ảnh cực kỳ đẹp!"},
  {level:3,text:"Chốt đơn trực tiếp trên phiên live lúc này vừa có mức giá tốt vừa được hỗ trợ mã giảm giá từ nền tảng, nhanh tay bấm đặt ngay!"},
  {level:3,text:"Những ai đã nhận hàng và treo trang trí sớm cho nhà mình thì để lại vài dòng chia sẻ để mọi người cùng tham khảo nhé!"},
  {level:3,text:"Một chiếc đèn xoay ánh sáng ấm áp kết hợp bộ tranh chủ đề Tết 2027 giúp góc sinh hoạt chung thêm rộn ràng và ấm cúng!"},
  {level:3,text:"Cần tư vấn kỹ hơn về kích thước tranh hoặc cách treo đèn cho hợp diện tích nhà, cứ để lại bình luận em giải đáp ngay trên live!"},
  {level:3,text:"Cuối phiên ưu đãi đang mở trên giỏ hàng, cả nhà chọn đúng phân loại đèn xoay hoặc bộ tranh Tết 2027 rồi bấm thanh toán sớm nhé!"}
];

let timer = null;
let index = 0;
let lastSpokenIndex = -1;
let activeAudio = null;

const list = document.querySelector('#scriptList');
scripts.forEach((item, i) => {
  const row = document.createElement('div');
  row.className = 'script-item';
  const number = document.createElement('b');
  number.textContent = String(i + 1);
  const textarea = document.createElement('textarea');
  textarea.setAttribute('aria-label', `Câu ${i + 1}`);
  textarea.value = item.text;
  const level = document.createElement('span');
  level.className = 'level';
  level.textContent = `CẤP ${item.level}`;
  row.append(number, textarea, level);
  list.appendChild(row);
});

function currentLevel(viewers) {
  if (viewers <= 4) return 1;
  if (viewers <= 10) return 2;
  return 3;
}

function updateViewer() {
  const viewers = Number(document.querySelector('#viewerRange').value);
  document.querySelector('#viewerCount').textContent = viewers;
  const level = currentLevel(viewers);
  document.querySelector('#levelBadge').textContent = `CẤP ${level} · ${level === 1 ? '1–4 mắt' : level === 2 ? '5–10 mắt' : '11–25 mắt'}`;
  return level;
}

document.querySelector('#viewerRange').addEventListener('input', updateViewer);

function stopSpeech() {
  window.speechSynthesis?.cancel();
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.src = '';
    activeAudio = null;
  }
}

function browserSpeak(text) {
  return new Promise((resolve, reject) => {
    if (!window.speechSynthesis) return reject(new Error('Trình duyệt này không hỗ trợ đọc văn bản.'));
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'vi-VN';
    utterance.rate = 0.98;
    utterance.pitch = 1;
    utterance.onend = resolve;
    utterance.onerror = event => reject(new Error(event.error || 'Không phát được giọng trình duyệt.'));
    window.speechSynthesis.speak(utterance);
  });
}

async function speak(text) {
  stopSpeech();
  const apiKey = document.querySelector('#apiKey').value.trim();
  const voiceId = document.querySelector('#voiceId').value.trim();
  const voiceStatus = document.querySelector('#voiceStatus');
  if (!apiKey || !voiceId) {
    voiceStatus.textContent = 'Đang dùng giọng trình duyệt';
    try { await browserSpeak(text); } catch (error) { voiceStatus.textContent = error.message; }
    return;
  }

  voiceStatus.textContent = 'Đang tạo giọng AI…';
  try {
    const response = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ apiKey, voiceId, text })
    });
    if (!response.ok) {
      const result = await response.json().catch(() => ({}));
      throw new Error(result.error || `TTS không thành công (${response.status}).`);
    }
    const audioBlob = await response.blob();
    activeAudio = new Audio(URL.createObjectURL(audioBlob));
    activeAudio.onended = () => {
      if (activeAudio) URL.revokeObjectURL(activeAudio.src);
      activeAudio = null;
      voiceStatus.textContent = 'Đang dùng giọng AI clone';
    };
    activeAudio.onerror = () => { voiceStatus.textContent = 'Không phát được audio AI.'; };
    await activeAudio.play();
    voiceStatus.textContent = 'Đang dùng giọng AI clone';
  } catch (error) {
    voiceStatus.textContent = `${error.message} · thử giọng trình duyệt`;
    try { await browserSpeak(text); } catch (fallbackError) { voiceStatus.textContent = fallbackError.message; }
  }
}

function chooseRow() {
  const level = updateViewer();
  const rows = [...document.querySelectorAll('.script-item')];
  let candidates = rows.filter(row => row.querySelector('.level').textContent === `CẤP ${level}`);
  if (!candidates.length) candidates = rows;

  if (document.querySelector('#mode').value === 'random') {
    if (candidates.length > 1 && lastSpokenIndex >= 0) {
      const withoutLast = candidates.filter(row => Number(row.querySelector('b').textContent) - 1 !== lastSpokenIndex);
      if (withoutLast.length) candidates = withoutLast;
    }
    const row = candidates[Math.floor(Math.random() * candidates.length)];
    lastSpokenIndex = Number(row.querySelector('b').textContent) - 1;
    return row;
  }
  return rows[index++ % rows.length];
}

async function readNext() {
  const row = chooseRow();
  const text = row.querySelector('textarea').value.trim();
  if (!text) return;
  document.querySelector('#currentScript').textContent = text;
  document.querySelector('#obsScript').textContent = text;
  await speak(text);
}

document.querySelector('#toggleRead').addEventListener('click', event => {
  if (timer) {
    clearInterval(timer);
    timer = null;
    stopSpeech();
    event.target.textContent = 'Bắt đầu đọc';
  } else {
    readNext();
    timer = setInterval(readNext, 38000);
    event.target.textContent = 'Dừng đọc';
  }
});

document.querySelector('#testVoice').addEventListener('click', () => {
  const apiKey = document.querySelector('#apiKey').value.trim();
  const voiceId = document.querySelector('#voiceId').value.trim();
  if (!apiKey || !voiceId) {
    document.querySelector('#voiceStatus').textContent = 'Hãy nhập cả API key và Voice ID để thử giọng AI.';
    return;
  }
  speak('Xin chào cả nhà, mình đang thử giọng đọc AI cho phiên live hôm nay.');
});

document.querySelector('#apiKey').addEventListener('input', () => {
  document.querySelector('#voiceStatus').textContent = 'Key chỉ nằm trong phiên trang hiện tại; không được lưu.';
});

document.querySelector('#connect').addEventListener('click', () => {
  const handle = document.querySelector('#tiktok').value.trim().replace(/^@/, '');
  const status = document.querySelector('#status');
  if (!handle) return;
  status.textContent = `Đã nhập @${handle} · chưa kết nối dữ liệu live`;
  status.classList.add('live');
});

['productName','productPrice'].forEach(id => document.querySelector(`#${id}`).addEventListener('input', () => {
  document.querySelector('#obsName').textContent = document.querySelector('#productName').value;
  document.querySelector('#obsPrice').textContent = document.querySelector('#productPrice').value;
}));
