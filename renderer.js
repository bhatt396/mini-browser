const webview = document.getElementById('webview');
const urlInput = document.getElementById('url');
const backBtn = document.getElementById('back');
const forwardBtn = document.getElementById('forward');
const reloadBtn = document.getElementById('reload');
const goBtn = document.getElementById('go');

// Update address bar when URL changes
webview.addEventListener('did-navigate-in-page', (e) => {
  urlInput.value = e.url;
});
webview.addEventListener('did-navigate', (e) => {
  urlInput.value = e.url;
});

// Buttons
backBtn.addEventListener('click', () => { if (webview.canGoBack()) webview.goBack(); });
forwardBtn.addEventListener('click', () => { if (webview.canGoForward()) webview.goForward(); });
reloadBtn.addEventListener('click', () => webview.reload());
goBtn.addEventListener('click', navigateToInput);
urlInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') navigateToInput(); });

function navigateToInput() {
  let url = urlInput.value.trim();
  if (!url) return;
  if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
  webview.loadURL(url);
}
