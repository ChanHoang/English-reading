/* Makes the recorded voice files smaller without touching the sound, when the site is published (.github/workflows/pages.yml).

   cc -O2 -o pack-mp3 tools/pack-mp3.c && ./pack-mp3 _site/audio/[name].mp3 …      (or: find _site/audio -name '*.mp3' -print0 | xargs -0 ./pack-mp3)

   The files in audio/ have a constant bitrate, so every second of silence costs as much as a second of speech, and each clip has
   about 1.3 seconds of silence. This program moves the same coded sound into frames of the smallest size that holds it (a variable bitrate).
   The coded bits are copied, not coded again: the decoded sound is identical, sample for sample.
   Each new file is read back and compared before it replaces the old one; a file with an unknown form stays as it is.
   Only for what tools/make-audio.py makes: MPEG-2 Layer III, 24 kHz, mono, no CRC. */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SIDE 9
#define HEAD (4 + SIDE)
#define MAXF 40000
typedef unsigned char u8;
static const int KBPS[15] = { 0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160 };

typedef struct { int n, info, infolen; int off[MAXF], len[MAXF]; u8 *m; int mlen; } Mp3;   /* off: start of a frame's sound data in m; len: its bytes */

static int fsize(const u8 *p) {   /* bytes of the frame at p, 0 if it is not the kind we know */
  if (p[0] != 0xFF || p[1] != 0xF3) return 0;                       /* MPEG-2, Layer III, no CRC */
  int br = p[2] >> 4, sr = (p[2] >> 2) & 3;
  if (br < 1 || br > 14 || sr != 1 || (p[3] >> 6) != 3) return 0;   /* 24 kHz, mono */
  return 3 * KBPS[br] + ((p[2] >> 1) & 1);
}
static int part23(const u8 *side) { return ((side[1] & 0x7F) << 5) | (side[2] >> 3); }   /* after main_data_begin (8 bits) and one private bit: 12 bits */

static int start(const u8 *d, int n) {   /* skip an ID3v2 tag */
  if (n > 10 && !memcmp(d, "ID3", 3)) return 10 + ((d[6] & 127) << 21 | (d[7] & 127) << 14 | (d[8] & 127) << 7 | (d[9] & 127));
  return 0;
}
/* reads the frames; heads[i] points at frame i */
static int parse(const u8 *d, int n, Mp3 *q, const u8 **heads) {
  int i = start(d, n); q->n = 0; q->info = -1; q->mlen = 0;
  while (i + HEAD <= n) {
    if (n - i == 128 && !memcmp(d + i, "TAG", 3)) break;
    int s = fsize(d + i); if (!s || i + s > n) return 0;
    if (q->n == 0 && q->info < 0 && s > HEAD + 120 && (!memcmp(d + i + HEAD, "Info", 4) || !memcmp(d + i + HEAD, "Xing", 4))) { q->info = i; q->infolen = s; i += s; continue; }
    if (q->n >= MAXF) return 0;
    int mdb = d[i + 4], bytes = (part23(d + i + 4) + 7) / 8;
    if (mdb > q->mlen) return 0;
    q->off[q->n] = q->mlen - mdb; q->len[q->n] = bytes; heads[q->n++] = d + i;
    memcpy(q->m + q->mlen, d + i + HEAD, s - HEAD); q->mlen += s - HEAD; i += s;
    if (q->off[q->n - 1] + bytes > q->mlen) return 0;
  }
  return q->n > 0;
}
static void be32(u8 *p, unsigned v) { p[0] = v >> 24; p[1] = v >> 16; p[2] = v >> 8; p[3] = v; }
static unsigned crc16(const u8 *p, int n) { unsigned c = 0; while (n--) { c ^= *p++; for (int k = 0; k < 8; k++) c = c & 1 ? (c >> 1) ^ 0xA001 : c >> 1; } return c; }

static int same(const Mp3 *a, const u8 **ha, const Mp3 *b, const u8 **hb) {
  if (a->n != b->n) return 0;
  for (int i = 0; i < a->n; i++) {
    int bits = part23(ha[i] + 4), full = bits / 8, rest = bits % 8;
    if (a->len[i] != b->len[i] || memcmp(ha[i] + 5, hb[i] + 5, SIDE - 1) || ha[i][3] != hb[i][3]) return 0;
    if (memcmp(a->m + a->off[i], b->m + b->off[i], full)) return 0;
    if (rest && (a->m[a->off[i] + full] ^ b->m[b->off[i] + full]) >> (8 - rest)) return 0;
  }
  return 1;
}

static Mp3 A, B; static const u8 *HA[MAXF], *HB[MAXF];

int main(int argc, char **argv) {
  long before = 0, after = 0; int done = 0, kept = 0;
  for (int f = 1; f < argc; f++) {
    FILE *h = fopen(argv[f], "rb"); if (!h) { perror(argv[f]); return 1; }
    fseek(h, 0, SEEK_END); int n = ftell(h); rewind(h);
    u8 *d = calloc(n + 16, 1), *o = calloc(2 * n + 4096, 1); A.m = calloc(n + 16, 1); B.m = calloc(2 * n + 4096, 1);
    if (fread(d, 1, n, h) != (size_t)n) { perror(argv[f]); return 1; } fclose(h);
    int w = 0, ok = parse(d, n, &A, HA);
    if (ok) {
      static int at[MAXF]; int inf = 0, res = 0, fill = 0;   /* res: free bytes before this frame; fill: where they start in the output's own data stream */
      if (A.info >= 0) { memcpy(o, d + A.info, A.infolen); w = A.infolen; inf = 1; }
      /* the output's data stream is built first, then cut into frames */
      int sm = 0; u8 *m = B.m; static int size[MAXF], mdb[MAXF];
      for (int i = 0; i < A.n; i++) {
        int L = A.len[i], br = 1; if (res > 255) { sm = fill + (res - 255); res = 255; } else sm = fill;
        while (br < 14 && res + 3 * KBPS[br] - HEAD < L) br++;
        if (res + 3 * KBPS[br] - HEAD < L) { ok = 0; break; }
        mdb[i] = res; size[i] = br; memcpy(m + sm, A.m + A.off[i], L);
        res = res + 3 * KBPS[br] - HEAD - L; fill = sm + L;
      }
      if (ok) {
        int pos = 0;
        for (int i = 0; i < A.n; i++) {
          int s = 3 * KBPS[size[i]]; at[i] = w; memcpy(o + w, HA[i], HEAD);
          o[w + 2] = (o[w + 2] & 0x0D) | (size[i] << 4); o[w + 4] = mdb[i];
          memcpy(o + w + HEAD, m + pos, s - HEAD); pos += s - HEAD; w += s;
        }
        if (inf) {   /* the first frame tells the player the length and where to jump to */
          u8 *t = o + HEAD, *p = t + 8; int flags = t[7]; memcpy(t, "Xing", 4);
          if (flags & 1) { be32(p, A.n); p += 4; } if (flags & 2) { be32(p, w); p += 4; }
          if (flags & 4) { for (int k = 0; k < 100; k++) p[k] = (u8)(256.0 * at[(long)k * A.n / 100] / w); p += 100; }
          if (flags & 8) p += 4;
          if (p + 36 <= o + A.infolen && !memcmp(p, "La", 2)) { p[9] = (p[9] & 0xF0) | 4; be32(p + 28, w); unsigned c = crc16(o, (int)(p + 34 - o)); p[34] = c >> 8; p[35] = c; }
        }
        memset(B.m, 0, 2 * n + 4096); ok = parse(o, w, &B, HB) && same(&A, HA, &B, HB);
      }
    }
    before += n;
    if (ok && w < n) { h = fopen(argv[f], "wb"); if (!h || fwrite(o, 1, w, h) != (size_t)w || fclose(h)) { perror(argv[f]); return 1; } after += w; done++; }
    else { after += n; kept++; }
    free(d); free(o); free(A.m); free(B.m);
  }
  printf("%d files packed, %d left as they were: %.1f MB -> %.1f MB\n", done, kept, before / 1e6, after / 1e6);
  return 0;
}
