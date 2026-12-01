module.exports = async (req, res) => {
  const TARGET = "https://18comic.vip/";
  const p = req.query.p || "";
  let upstream;
  try {
    upstream = await fetch(TARGET + "/" + p, {
      method: req.method,
      headers: {
        "user-agent": req.headers["user-agent"] || "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        "accept": req.headers["accept"] || "text/html,application/xhtml+xml,*/*",
        "accept-language": req.headers["accept-language"] || "en-US,en;q=0.9",
        "accept-encoding": "identity",
      },
      redirect: "manual",
    });
  } catch (e) {
    return res.status(502).send("fetch failed: " + e.message);
  }

  res.status(upstream.status);
  upstream.headers.forEach((v, k) => {
    const lk = k.toLowerCase();
    if (["content-encoding","content-length","transfer-encoding","content-security-policy","x-frame-options"].includes(lk)) return;
    res.setHeader(k, v);
  });
  res.send(Buffer.from(await upstream.arrayBuffer()));
};
