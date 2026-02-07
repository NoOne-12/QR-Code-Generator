const generateBtn = document.getElementById("generate-btn");
const downloadBtn = document.getElementById("download-btn");
const qrOutput = document.getElementById("qr-output");
const textInput = document.getElementById("text-input");
const sizeInput = document.getElementById("size");
const colorInput = document.getElementById("color");
const body = document.body;

// Array of background gradients for animation
const bgColors = [
  "linear-gradient(135deg, #ff9a9e, #fad0c4)",
  "linear-gradient(135deg, #a18cd1, #fbc2eb)",
  "linear-gradient(135deg, #ffecd2, #fcb69f)",
  "linear-gradient(135deg, #d4fc79, #96e6a1)",
  "linear-gradient(135deg, #00c6ff, #0072ff)"
];

function generateQR() {
  const text = textInput.value.trim();
  if (!text) {
    alert("Please enter text or URL to generate QR code!");
    return;
  }

  // Clear previous QR
  qrOutput.innerHTML = "";

  // Random background for animation
  const randomBg = bgColors[Math.floor(Math.random() * bgColors.length)];
  body.style.background = randomBg;

  // Scale animation
  qrOutput.style.transform = "scale(0.8)";
  setTimeout(() => {
    qrOutput.style.transform = "scale(1)";
  }, 100);

  // Generate QR
  new QRCode(qrOutput, {
    text: text,
    width: parseInt(sizeInput.value),
    height: parseInt(sizeInput.value),
    colorDark: colorInput.value,
    colorLight: "#ffffff",
  });
}

function downloadQR() {
  const img = qrOutput.querySelector("img") || qrOutput.querySelector("canvas");
  if (!img) {
    alert("Please generate a QR code first!");
    return;
  }

  const link = document.createElement("a");
  if (img.tagName === "IMG") {
    link.href = img.src;
  } else {
    link.href = img.toDataURL("image/png");
  }
  link.download = "qr-code.png";
  link.click();
}

generateBtn.addEventListener("click", generateQR);
downloadBtn.addEventListener("click", downloadQR);
