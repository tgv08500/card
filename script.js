const profile = {
  name: "김태헌",
  role: "SideOnAI 대표",
  email: "th@sideonai.com",
  phone: "010-1111-1111",
  linkedin: "https://www.linkedin.com/",
  youtube: "https://www.youtube.com/@ai-study",
  tagline: "AI와 함께 놀고 있습니다. 같이 노실 분?",
};

const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2000);
}

// 연락처 저장 (vCard 다운로드)
document.getElementById("saveBtn").addEventListener("click", () => {
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${profile.name};;;;`,
    `FN:${profile.name}`,
    `TITLE:${profile.role}`,
    `EMAIL;TYPE=INTERNET:${profile.email}`,
    `TEL;TYPE=CELL:${profile.phone}`,
    `NOTE:${profile.tagline}`,
    `URL:${profile.linkedin}`,
    `URL:${profile.youtube}`,
    "END:VCARD",
  ].join("\r\n");

  const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${profile.name}.vcf`;
  link.click();
  URL.revokeObjectURL(url);

  showToast("연락처(vCard)가 저장되었습니다");
});

// 정보 복사
document.getElementById("copyBtn").addEventListener("click", async () => {
  const text = `${profile.name} | ${profile.role}\n${profile.email}\n${profile.phone}\n${profile.linkedin}\n${profile.youtube}`;
  try {
    await navigator.clipboard.writeText(text);
    showToast("명함 정보가 복사되었습니다");
  } catch {
    showToast("복사에 실패했습니다");
  }
});

// 마우스 움직임에 따른 가벼운 3D 틸트 효과
const card = document.getElementById("card");
card.addEventListener("mousemove", (e) => {
  const rect = card.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  card.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
});

card.addEventListener("mouseleave", () => {
  card.style.transform = "rotateY(0) rotateX(0)";
});
