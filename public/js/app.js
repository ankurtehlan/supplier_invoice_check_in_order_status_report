let outputBlob = null;

// Show file names
document.getElementById("supplier").onchange = e => {
  document.getElementById("supplierName").innerText =
    e.target.files[0]?.name || "No file selected";
};

document.getElementById("packing").onchange = e => {
  document.getElementById("packingName").innerText =
    e.target.files[0]?.name || "No file selected";
};

document.getElementById("processBtn").onclick = async () => {
  const supplier = document.getElementById("supplier").files[0];
  const packing = document.getElementById("packing").files[0];

  if (!supplier || !packing) {
    alert("Please upload both files");
    return;
  }

  const progressBox = document.getElementById("progressBox");
  const bar = document.getElementById("progressBar");
  const downloadBox = document.getElementById("downloadBox");

  progressBox.classList.remove("d-none");
  downloadBox.classList.add("d-none");

  let progress = 0;
  const timer = setInterval(() => {
    if (progress < 90) {
      progress += 2;
      bar.style.width = progress + "%";
      bar.innerText = progress + "% Processing...";
    }
  }, 120);

  const fd = new FormData();
  fd.append("supplier", supplier);
  fd.append("packing", packing);

  const response = await fetch("/process/upload", {
    method: "POST",
    body: fd
  });

  clearInterval(timer);
  bar.style.width = "100%";
  bar.innerText = "Processing Complete";

  outputBlob = await response.blob();

  // Show download button
  downloadBox.classList.remove("d-none");
};

document.getElementById("downloadBtn").onclick = () => {
  if (!outputBlob) return;

  const url = window.URL.createObjectURL(outputBlob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "sku_packing_result.xlsx";
  document.body.appendChild(a);
  a.click();
  a.remove();
};
