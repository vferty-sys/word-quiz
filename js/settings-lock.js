// settings-lock.js — 설정 잠금: [설정]에 들어갈 때 묻는 부모님 비밀번호
// 비밀번호 자체는 저장하지 않고, 소금(salt)을 섞은 SHA-256 값만 localStorage "wordQuizSettingsLock"에 둔다 (백업 파일에 안 들어감)
// 5번 틀리면 1분 동안 기다려야 한다. 잊었으면 잠금을 풀 수 있지만, 그때 AI 채점 도우미 주소·비밀번호도 함께 지운다
// (아이가 잠금을 풀어도 몰래 설정을 바꿀 수는 없고, AI 채점이 꺼진 것으로 부모님이 알 수 있게)

var SettingsLock = (function () {
  var KEY = "wordQuizSettingsLock";
  var MIN_LENGTH = 4;
  var MAX_FAILS = 5;
  var WAIT_MS = 60000;

  // ===== SHA-256 (file://에서도 쓰려고 직접 계산한다) =====
  var K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];

  function utf8(text) {
    var bytes = [];
    var s = unescape(encodeURIComponent(String(text)));
    for (var i = 0; i < s.length; i++) bytes.push(s.charCodeAt(i));
    return bytes;
  }

  // 예: sha256("abc") → "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
  function sha256(text) {
    var bytes = utf8(text);
    var bitLength = bytes.length * 8;
    bytes.push(0x80);
    while (bytes.length % 64 !== 56) bytes.push(0);
    for (var b = 7; b >= 0; b--) bytes.push(b >= 4 ? 0 : (bitLength >>> (b * 8)) & 0xff);
    var h = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    var w = new Array(64);
    function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }
    for (var off = 0; off < bytes.length; off += 64) {
      for (var t = 0; t < 16; t++) {
        w[t] = (bytes[off + t * 4] << 24) | (bytes[off + t * 4 + 1] << 16) | (bytes[off + t * 4 + 2] << 8) | bytes[off + t * 4 + 3];
      }
      for (t = 16; t < 64; t++) {
        var s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
        var s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
      }
      var a = h[0], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], hh = h[7], bb = h[1];
      for (t = 0; t < 64; t++) {
        var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        var ch = (e & f) ^ (~e & g);
        var temp1 = (hh + S1 + ch + K[t] + w[t]) | 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        var maj = (a & bb) ^ (a & c) ^ (bb & c);
        var temp2 = (S0 + maj) | 0;
        hh = g; g = f; f = e; e = (d + temp1) | 0;
        d = c; c = bb; bb = a; a = (temp1 + temp2) | 0;
      }
      h[0] = (h[0] + a) | 0; h[1] = (h[1] + bb) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + d) | 0;
      h[4] = (h[4] + e) | 0; h[5] = (h[5] + f) | 0; h[6] = (h[6] + g) | 0; h[7] = (h[7] + hh) | 0;
    }
    return h.map(function (x) { return ("00000000" + (x >>> 0).toString(16)).slice(-8); }).join("");
  }

  // ===== 저장 =====

  function read() {
    try {
      var raw = api.backend.getItem(KEY);
      var lock = raw ? JSON.parse(raw) : null;
      return lock && typeof lock.salt === "string" && typeof lock.hash === "string" ? lock : null;
    } catch (e) {
      return null;
    }
  }

  function write(lock) {
    try {
      api.backend.setItem(KEY, JSON.stringify(lock));
      return true;
    } catch (e) {
      return false;
    }
  }

  function randomSalt() {
    var out = "";
    var cryptoObj = typeof window !== "undefined" ? (window.crypto || window.msCrypto) : null;
    if (cryptoObj && cryptoObj.getRandomValues) {
      var buf = new Uint8Array(16);
      cryptoObj.getRandomValues(buf);
      for (var i = 0; i < buf.length; i++) out += ("0" + buf[i].toString(16)).slice(-2);
      return out;
    }
    for (var j = 0; j < 32; j++) out += Math.floor(Math.random() * 16).toString(16);
    return out;
  }

  function isSet() {
    return !!read();
  }

  // 새 비밀번호로 잠근다 (바꿀 때도). 너무 짧으면 false
  function set(pin) {
    if (String(pin).length < MIN_LENGTH) return false;
    var salt = randomSalt();
    return write({ salt: salt, hash: sha256(salt + ":" + pin), fails: 0, until: 0 });
  }

  // 비밀번호 확인 → { ok, wait(초, 기다려야 하면), left(남은 기회) }
  // 예: 맞음 → { ok: true }, 세 번째 틀림 → { ok: false, left: 2 }, 다섯 번째 틀림 → { ok: false, wait: 60 }
  function check(pin) {
    var lock = read();
    if (!lock) return { ok: true };
    var now = api.now();
    if (lock.until && now < lock.until) return { ok: false, wait: Math.ceil((lock.until - now) / 1000) };
    if (sha256(lock.salt + ":" + pin) === lock.hash) {
      lock.fails = 0;
      lock.until = 0;
      write(lock);
      return { ok: true };
    }
    lock.fails = (lock.fails || 0) + 1;
    if (lock.fails >= MAX_FAILS) {
      lock.fails = 0;
      lock.until = now + WAIT_MS;
      write(lock);
      return { ok: false, wait: Math.ceil(WAIT_MS / 1000) };
    }
    write(lock);
    return { ok: false, left: MAX_FAILS - lock.fails };
  }

  function clear() {
    try { api.backend.removeItem(KEY); } catch (e) { /* 저장소를 못 쓰면 지울 것도 없다 */ }
  }

  var api = {
    KEY: KEY,
    MIN_LENGTH: MIN_LENGTH,
    sha256: sha256,
    isSet: isSet,
    set: set,
    check: check,
    clear: clear,
    backend: (function () { try { return window.localStorage; } catch (e) { return null; } })(),
    now: function () { return Date.now(); }
  };
  return api;
})();
