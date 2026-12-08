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
const greetings = [
  'Chào mừng cả nhà vừa ghé phiên live nha! Cứ thoải mái xem mẫu, cần tư vấn thì để lại bình luận nhé.',
  'Xin chào mọi người mới vào live, cảm ơn cả nhà đã ghé chơi. Mình đang giới thiệu đèn xoay và tranh Tết 2027 đây ạ!',
  'Chào cả nhà vừa vào xem live! Mọi người đang ở đâu, để lại lời chào cho vui nha.',
  'Rất vui vì cả nhà ghé xem phiên live. Cứ xem thoải mái, cần xem kỹ mẫu nào thì nhắn mình nhé!',
  'Em chào cả nhà mới vào live ạ! Hôm nay mình đang xem đồ trang trí Tết, có câu hỏi cứ bình luận giúp em nha.'
];

let scriptTimer = null;
let scriptIndex = 0;
let lastSpokenIndex = -1;
let activeAudio = null;
let greetingTimer = null;
let lastGreetingAt = 0;
let previousViewerCount = Number(document.querySelector('#viewerRange').value);
let speechGeneration = 0;

const $ = selector => document.querySelector(selector);
const list = $('#scriptList');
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

function currentLevel(viewers) { return viewers <= 4 ? 1 : viewers <= 10 ? 2 : 3; }
function updateViewerDisplay(viewers) {
  $('#viewerCount').textContent = viewers;
  const level = currentLevel(viewers);
  $('#levelBadge').textContent = `CẤP ${level} · ${level === 1 ? '1–4 mắt' : level === 2 ? '5–10 mắt' : '11–25 mắt'}`;
  return level;
}
function stopSpeech() {
  speechGeneration++;
  window.speechSynthesis?.cancel();
  if (activeAudio) { activeAudio.pause(); URL.revokeObjectURL(activeAudio.src); activeAudio = null; }
}
function browserSpeak(text, generation) {
  return new Promise((resolve, reject) => {
    if (!window.speechSynthesis) return reject(new Error('Trình duyệt không hỗ trợ đọc văn bản.'));
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'vi-VN'; utterance.rate = 0.98; utterance.pitch = 1;
    utterance.onend = resolve;
    utterance.onerror = event => reject(new Error(event.error || 'Không phát được giọng trình duyệt.'));
    if (generation === speechGeneration) window.speechSynthesis.speak(utterance);
  });
}
async function speak(text) {
  stopSpeech();
  const generation = speechGeneration;
  const apiKey = $('#apiKey').value.trim();
  const voiceId = $('#voiceId').value.trim();
  const status = $('#voiceStatus');
  if (!apiKey || !voiceId) {
    status.textContent = 'Đang dùng giọng trình duyệt';
    try { await browserSpeak(text, generation); } catch (error) { status.textContent = error.message; }
    return;
  }
  status.textContent = 'Đang tạo giọng AI…';
  try {
    const response = await fetch('/api/tts', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({apiKey,voiceId,text}) });
    if (!response.ok) {
      const result = await response.json().catch(() => ({}));
      throw new Error(result.error || `TTS không thành công (${response.status}).`);
    }
    const blob = await response.blob();
    if (generation !== speechGeneration) return;
    activeAudio = new Audio(URL.createObjectURL(blob));
    activeAudio.onended = () => { if (activeAudio) URL.revokeObjectURL(activeAudio.src); activeAudio = null; };
    activeAudio.onerror = () => { status.textContent = 'Không phát được audio AI.'; };
    await activeAudio.play();
    status.textContent = 'Đang dùng giọng AI clone';
  } catch (error) {
    if (generation !== speechGeneration) return;
    status.textContent = `${error.message} · thử giọng trình duyệt`;
    try { await browserSpeak(text, generation); } catch (fallbackError) { status.textContent = fallbackError.message; }
  }
}
function chooseScript() {
  const level = currentLevel(Number($('#viewerRange').value));
  const rows = [...document.querySelectorAll('.script-item')];
  let candidates = rows.filter(row => row.querySelector('.level').textContent === `CẤP ${level}`);
  if ($('#mode').value === 'sequence') return rows[scriptIndex++ % rows.length];
  if (candidates.length > 1 && lastSpokenIndex >= 0) {
    const remaining = candidates.filter(row => Number(row.querySelector('b').textContent) - 1 !== lastSpokenIndex);
    if (remaining.length) candidates = remaining;
  }
  const selected = candidates[Math.floor(Math.random() * candidates.length)];
  lastSpokenIndex = Number(selected.querySelector('b').textContent) - 1;
  return selected;
}
async function readNext() {
  const row = chooseScript();
  const text = row.querySelector('textarea').value.trim();
  if (!text) return;
  $('#currentScript').textContent = text;
  $('#obsScript').textContent = text;
  await speak(text);
}
function greetViewer() {
  const now = Date.now();
  const cooldown = Number($('#greetingCooldown').value) * 1000;
  if (!$('#greetEnabled').checked) return;
  if (now - lastGreetingAt < cooldown) {
    $('#greetingStatus').textContent = 'Có lượt vào mới · đang nghỉ chống lặp lời chào.';
    return;
  }
  const message = greetings[Math.floor(Math.random() * greetings.length)];
  lastGreetingAt = now;
  $('#greetingStatus').textContent = `Đang chào người xem mới (mô phỏng): “${message}”`;
  $('#currentScript').textContent = message;
  $('#obsScript').textContent = message;
  speak(message);
}
$('#viewerRange').addEventListener('input', () => {
  const count = Number($('#viewerRange').value);
  updateViewerDisplay(count);
  if (count > previousViewerCount) {
    clearTimeout(greetingTimer);
    const arrivals = count - previousViewerCount;
    previousViewerCount = count;
    $('#greetingStatus').textContent = `${arrivals} lượt vào xem mới (mô phỏng) · chờ chào…`;
    greetingTimer = setTimeout(greetViewer, 1200);
  } else {
    previousViewerCount = count;
  }
});
$('#testGreeting').addEventListener('click', greetViewer);
$('#toggleRead').addEventListener('click', event => {
  if (scriptTimer) {
    clearInterval(scriptTimer); scriptTimer = null; stopSpeech(); event.currentTarget.textContent = 'Bắt đầu đọc';
  } else {
    readNext(); scriptTimer = setInterval(readNext, 38000); event.currentTarget.textContent = 'Dừng đọc';
  }
});
$('#testVoice').addEventListener('click', () => {
  if (!$('#apiKey').value.trim() || !$('#voiceId').value.trim()) {
    $('#voiceStatus').textContent = 'Nhập cả API key và Voice ID để thử giọng AI.'; return;
  }
  speak('Xin chào cả nhà, mình đang thử giọng đọc AI cho phiên live hôm nay.');
});
$('#apiKey').addEventListener('input', () => { $('#voiceStatus').textContent = 'Key chỉ nằm trong phiên trang hiện tại; không được lưu.'; });
$('#connect').addEventListener('click', () => {
  const handle = $('#tiktok').value.trim().replace(/^@/, '');
  $('#status').textContent = handle ? `Đã nhập @${handle} · chưa kết nối sự kiện live thật` : 'Nhập username TikTok trước.';
});
['productName','productPrice'].forEach(id => $(`#${id}`).addEventListener('input', () => {
  $('#obsName').textContent = $('#productName').value;
  $('#obsPrice').textContent = $('#productPrice').value;
}));
updateViewerDisplay(previousViewerCount);
