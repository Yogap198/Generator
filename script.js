async function generateImage() {
  const prompt = document.getElementById("prompt").value.trim();
  const resultContainer = document.getElementById("result-container");
  resultContainer.innerHTML = "🔄 Menghasilkan gambar...";

  if (!prompt) {
    alert("Tulis prompt terlebih dahulu!");
    return;
  }

  try {
    const res = await fetch("/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    const data = await res.json();
    const imageUrl = data.image_url;

    const img = document.createElement("img");
    img.src = imageUrl;
    img.onload = () => {
      resultContainer.innerHTML = "";
      resultContainer.appendChild(img);

      const saveBtn = document.createElement("button");
      saveBtn.textContent = "💾 Simpan Gambar";
      saveBtn.onclick = () => saveImage(imageUrl);

      const downloadBtn = document.createElement("button");
      downloadBtn.textContent = "⬇️ Download Gambar";
      downloadBtn.onclick = () => downloadImage(imageUrl, `${prompt}.jpg`);

      resultContainer.appendChild(saveBtn);
      resultContainer.appendChild(downloadBtn);
    };
  } catch (err) {
    resultContainer.innerHTML = "❌ Gagal generate gambar.";
    console.error(err);
  }
}

// ...fungsi saveImage(), loadSavedImages(), downloadImage() sama seperti sebelumnya...

window.onload = loadSavedImages;