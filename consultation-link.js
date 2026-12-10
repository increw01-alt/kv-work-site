document.addEventListener('click', (event) => {
  const link = event.target.closest?.('a[href="https://chat.koreagiftcard.co.kr/"]');
  if (!link) return;
  const params = { link_url: link.href, link_text: link.textContent.trim() };
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'channel_talk_click', params);
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: 'channel_talk_click', ...params });
  }
});
