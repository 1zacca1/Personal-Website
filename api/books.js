const FEED_URL = 'https://www.goodreads.com/review/list_rss/145297564?shelf=read&per_page=200';

async function fetchDirect() {
  const res = await fetch(FEED_URL, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'Accept-Language': 'en-US,en;q=0.5',
    }
  });
  if (!res.ok) throw new Error(`direct: ${res.status}`);
  return res.text();
}

async function fetchViaProxy() {
  const encoded = encodeURIComponent(FEED_URL);
  const res = await fetch(`https://api.allorigins.win/raw?url=${encoded}`, {
    headers: { 'User-Agent': 'Mozilla/5.0' }
  });
  if (!res.ok) throw new Error(`proxy: ${res.status}`);
  return res.text();
}

module.exports = async function handler(req, res) {
  try {
    let xml;
    try {
      xml = await fetchDirect();
    } catch {
      xml = await fetchViaProxy();
    }
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.status(200).send(xml);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch books' });
  }
};
