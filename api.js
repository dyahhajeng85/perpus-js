async function api(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: { 'Content-Type': 'application/json' },
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data.errors || ['Terjadi kesalahan.']).join('\n'));
  return data;
}
function escapeHtml(s) {
  const peta = { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' };
  return String(s ?? '').replace(/[&<>"']/g, c => peta[c]);
}
function tampilPesan(pesan, tipe='success', target='pesan') {
  const el = document.getElementById(target);
  el.innerHTML = `<div class="alert alert-${tipe}">${escapeHtml(pesan).replace(/\n/g,'<br>')}</div>`;
  if (tipe === 'success') setTimeout(() => { el.innerHTML = ''; }, 3000);
}
