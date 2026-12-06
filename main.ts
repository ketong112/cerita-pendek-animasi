// Cerita Pendek Terbaik untuk Animasi AI — entry program (v1)
// Writes one complete short story (<=1000 chars, Bahasa Indonesia) to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const story = `Naila menanam biji mangga pemberian ayahnya di pot plastik, di balkon lantai sembilan. "Kalau pohon ini berbuah," kata ayah sebelum naik bus ke pelabuhan, "ayah pulang."

Pohon itu tumbuh terlalu cepat. Akarnya merayap menembus beton, dahannya mengetuk jendela tetangga, dan setiap pagi Naila menemukan daun baru di atas bantalnya. Tetangga-tetangga protes. Pengelola gedung menempel surat peringatan di pintu: TEBANG BESOK PAGI.

Malam itu Naila memeluk batangnya yang hangat. "Satu buah saja," bisiknya. "Satu saja."

Fajar menyingsing. Di dahan tertinggi, satu mangga emas menggantung — dan di depan pintu, ayah berdiri dengan koper lusuh, menggenggam sehelai daun mangga. Naila berlari menuruni sembilan lantai tangga.`;

// Gate guard: the entry must be 1–1000 non-whitespace characters.
if (story.length < 1 || story.length > 1000 || !story.trim()) {
  throw new Error(`entry length ${story.length} is outside the 1–1000 character gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", story, "utf8");
