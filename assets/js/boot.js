// Portfolio V5 app loader (deflate-raw parts → exact glass-folder UI)
const PARTS = ["/assets/js/p0.txt","/assets/js/p1.txt","/assets/js/p2.txt","/assets/js/p3.txt"];
async function main() {
  const texts = await Promise.all(PARTS.map((u) => fetch(u).then((r) => {
    if (!r.ok) throw new Error("Failed to load " + u);
    return r.text();
  })));
  const b64 = texts.join("");
  const compressed = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  const ds = new DecompressionStream("deflate-raw");
  const stream = new Blob([compressed]).stream().pipeThrough(ds);
  const code = await new Response(stream).text();
  const blob = new Blob([code], { type: "text/javascript" });
  const url = URL.createObjectURL(blob);
  await import(url);
}
main().catch((e) => {
  console.error(e);
  const root = document.getElementById("root");
  if (root) {
    root.innerHTML = '<pre style="padding:2rem;font:14px/1.4 system-ui,monospace;color:#141416">Failed to load Portfolio V5 app.\n' + String(e) + '</pre>';
  }
});
