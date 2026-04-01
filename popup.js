document.getElementById("sendBtn").addEventListener("click", () => {
  const status = document.getElementById("status");
  status.textContent = "Sending...";

  chrome.runtime.sendMessage({ action: "sendNow" }, (response) => {
    if (response && response.success) {
      status.textContent = "Sent.";
    } else {
      status.textContent = "Failed. Is the listener up?";
    }
  });
});
