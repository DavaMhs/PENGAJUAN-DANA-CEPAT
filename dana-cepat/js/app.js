const WEBHOOK_URL = "https://n8n-7cfa5ciwspnm.eu1.sumopod.my.id/webhook/pengajuan-pinjaman";

function getSessionId() {
  let sid = localStorage.getItem("dana_cepat_session_id");
  if (!sid) {
    sid = "web-" + (crypto.randomUUID ? crypto.randomUUID() : Date.now() + "-" + Math.random().toString(36).substring(2, 9));
    localStorage.setItem("dana_cepat_session_id", sid);
  }
  return sid;
}

let currentSessionId = getSessionId();

const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const btnSend = document.getElementById("btnSend");
const typingIndicator = document.getElementById("typingIndicator");
const btnResetSession = document.getElementById("btnResetSession");

const rangeNominal = document.getElementById("rangeNominal");
const rangeTenor = document.getElementById("rangeTenor");
const labelNominal = document.getElementById("labelNominal");
const labelTenor = document.getElementById("labelTenor");
const hasilCicilan = document.getElementById("hasilCicilan");
const btnGunakanSimulasi = document.getElementById("btnGunakanSimulasi");

function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(angka);
}

function updateSimulasi() {
  const nominal = parseInt(rangeNominal.value, 10);
  const tenor = parseInt(rangeTenor.value, 10);
  const bungaPerBulan = 0.015;
  const cicilan = (nominal / tenor) + (nominal * bungaPerBulan);

  labelNominal.textContent = formatRupiah(nominal);
  labelTenor.textContent = tenor + " Bulan";
  hasilCicilan.textContent = formatRupiah(Math.round(cicilan));
}

rangeNominal.addEventListener("input", updateSimulasi);
rangeTenor.addEventListener("input", updateSimulasi);
updateSimulasi();

btnGunakanSimulasi.addEventListener("click", () => {
  const nominal = formatRupiah(parseInt(rangeNominal.value, 10));
  const tenor = rangeTenor.value;
  kirimPesan(`Saya ingin mengajukan pinjaman sebesar ${nominal} dengan tenor ${tenor} bulan.`);
});

document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    kirimPesan(chip.getAttribute("data-text"));
  });
});

function appendMessage(text, sender) {
  const div = document.createElement("div");
  div.className = `msg ${sender}`;
  div.textContent = text.replace(/\*\*/g, "");
  chatMessages.insertBefore(div, typingIndicator);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function setLoading(isLoading) {
  chatInput.disabled = isLoading;
  btnSend.disabled = isLoading;
  typingIndicator.classList.toggle("active", isLoading);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function kirimPesan(teks) {
  const pesanBersih = teks.trim();
  if (!pesanBersih) return;

  appendMessage(pesanBersih, "user");
  chatInput.value = "";
  setLoading(true);

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        sessionId: currentSessionId,
        chatInput: pesanBersih
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} (${response.statusText})`);
    }

    const data = await response.json();
    const balasanAI = data.reply || data.output || (Array.isArray(data) && data[0]?.output);

    if (!balasanAI) {
      throw new Error("Respons JSON tidak memuat field 'reply' atau 'output'.");
    }

    appendMessage(balasanAI, "ai");
  } catch (err) {
    console.error("Detail Error Webhook:", err);
    appendMessage(
      `Gagal terhubung ke server (${err.message}). Pastikan workflow n8n berstatus Active dan CORS diizinkan.`,
      "error"
    );
  } finally {
    setLoading(false);
    chatInput.focus();
  }
}

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  kirimPesan(chatInput.value);
});

btnResetSession.addEventListener("click", () => {
  localStorage.removeItem("dana_cepat_session_id");
  currentSessionId = getSessionId();

  const messages = chatMessages.querySelectorAll(".msg");
  messages.forEach((msg, index) => {
    if (index > 0) msg.remove();
  });
});