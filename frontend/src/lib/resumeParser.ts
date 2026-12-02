import type {
  ResumeAnalysisResult,
  ResumeRecommendation,
  ResumeSectionFlags,
} from "@/types/student";

const SKILL_CATALOG: Array<{ label: string; pattern: RegExp }> = [
  { label: "JavaScript", pattern: /(?<![.\w])(javascript|js)\b/i },
  { label: "TypeScript", pattern: /(?<![.\w])(typescript|ts)\b/i },
  { label: "Python", pattern: /\bpython\b/i },
  { label: "Java", pattern: /\bjava\b/i },
  { label: "C++", pattern: /(?:^|[\s,;/|(])c\+\+(?:$|[\s,;/|).])/i },
  { label: "C", pattern: /(?:^|[\s,;/|(])c(?:$|[\s,;/|).])/i },
  { label: "C#", pattern: /(?:^|[\s,;/|(])c#(?:$|[\s,;/|).])/i },
  { label: "Go", pattern: /\b(golang|go)\b/i },
  { label: "Rust", pattern: /\brust\b/i },
  { label: "PHP", pattern: /\bphp\b/i },
  { label: "Ruby", pattern: /\bruby\b/i },
  { label: "Swift", pattern: /\bswift\b/i },
  { label: "Kotlin", pattern: /\bkotlin\b/i },
  { label: "HTML", pattern: /\bhtml5?\b/i },
  { label: "CSS", pattern: /\bcss3?\b/i },
  { label: "React", pattern: /\breact(\.?js)?\b/i },
  { label: "Next.js", pattern: /\bnext(\.?js)?\b/i },
  { label: "Vue.js", pattern: /\bvue(\.?js)?\b/i },
  { label: "Angular", pattern: /\bangular\b/i },
  { label: "Tailwind CSS", pattern: /\btailwind(\s*css)?\b/i },
  { label: "Redux", pattern: /\bredux\b/i },
  { label: "Node.js", pattern: /\bnode(\.?js)?\b/i },
  { label: "Express.js", pattern: /\bexpress(\.?js)?\b/i },
  { label: "NestJS", pattern: /\bnestjs\b/i },
  { label: "Django", pattern: /\bdjango\b/i },
  { label: "Flask", pattern: /\bflask\b/i },
  { label: "FastAPI", pattern: /\bfastapi\b/i },
  { label: "Spring Boot", pattern: /\bspring\s*boot\b/i },
  { label: "REST API", pattern: /\brest(\s*apis?|\s*ful)?\b/i },
  { label: "GraphQL", pattern: /\bgraphql\b/i },
  { label: "SQL", pattern: /\bsql\b/i },
  { label: "MySQL", pattern: /\bmysql\b/i },
  { label: "PostgreSQL", pattern: /\b(postgresql|postgres)\b/i },
  { label: "MongoDB", pattern: /\bmongodb\b/i },
  { label: "Redis", pattern: /\bredis\b/i },
  { label: "Firebase", pattern: /\bfirebase\b/i },
  { label: "Supabase", pattern: /\bsupabase\b/i },
  { label: "Prisma", pattern: /\bprisma\b/i },
  { label: "Mongoose", pattern: /\bmongoose\b/i },
  { label: "Docker", pattern: /\bdocker\b/i },
  { label: "Kubernetes", pattern: /\bkubernetes\b/i },
  { label: "AWS", pattern: /\b(aws|amazon web services|ec2|s3|lambda)\b/i },
  { label: "Google Cloud", pattern: /\b(gcp|google cloud)\b/i },
  { label: "Azure", pattern: /\bazure\b/i },
  { label: "CI/CD", pattern: /\b(ci\/cd|github actions|jenkins)\b/i },
  { label: "Git", pattern: /\bgit\b/i },
  { label: "GitHub", pattern: /\bgithub\b/i },
  { label: "Linux", pattern: /\blinux\b/i },
  { label: "Nginx", pattern: /\bnginx\b/i },
  { label: "Vercel", pattern: /\bvercel\b/i },
  { label: "Machine Learning", pattern: /\b(machine learning|ml)\b/i },
  { label: "Deep Learning", pattern: /\bdeep learning\b/i },
  { label: "TensorFlow", pattern: /\btensorflow\b/i },
  { label: "PyTorch", pattern: /\bpytorch\b/i },
  { label: "Scikit-learn", pattern: /\bscikit-?learn\b/i },
  { label: "Pandas", pattern: /\bpandas\b/i },
  { label: "NumPy", pattern: /\bnumpy\b/i },
  { label: "NLP", pattern: /\b(nlp|natural language processing)\b/i },
  { label: "OpenCV", pattern: /\bopencv\b/i },
  { label: "Power BI", pattern: /\bpower\s*bi\b/i },
  { label: "Tableau", pattern: /\btableau\b/i },
  { label: "Excel", pattern: /\b(ms\s*)?excel\b/i },
  { label: "Figma", pattern: /\bfigma\b/i },
  { label: "Jest", pattern: /\bjest\b/i },
  { label: "Cypress", pattern: /\bcypress\b/i },
  { label: "Playwright", pattern: /\bplaywright\b/i },
  { label: "React Native", pattern: /\breact native\b/i },
  { label: "Flutter", pattern: /\bflutter\b/i },
  { label: "Data Structures", pattern: /\b(dsa|data structures|algorithms)\b/i },
  { label: "OOP", pattern: /\b(oop|object-oriented)\b/i },
];

const ACTION_VERBS = [
  "architected", "automated", "built", "collaborated", "created", "debugged",
  "delivered", "deployed", "designed", "developed", "engineered", "enhanced",
  "established", "executed", "implemented", "improved", "increased", "integrated",
  "launched", "led", "managed", "migrated", "optimized", "orchestrated",
  "reduced", "refactored", "researched", "scaled", "shipped", "streamlined",
  "tested", "trained",
];

async function inflateBytes(
  data: Uint8Array,
  format: "deflate" | "deflate-raw"
): Promise<Uint8Array | null> {
  if (typeof DecompressionStream === "undefined") return null;
  try {
    const stream = new DecompressionStream(format);
    const writer = stream.writable.getWriter();
    const copy = new Uint8Array(data.byteLength);
    copy.set(data);
    writer.write(copy).catch(() => {});
    writer.close().catch(() => {});
    const buf = await new Response(stream.readable).arrayBuffer();
    return new Uint8Array(buf);
  } catch {
    return null;
  }
}

function bytesToLatin1(bytes: Uint8Array): string {
  const CHUNK = 0x8000;
  let result = "";
  for (let i = 0; i < bytes.length; i += CHUNK) {
    result += String.fromCharCode(...bytes.subarray(i, i + CHUNK));
  }
  return result;
}

function indexOfBytes(haystack: Uint8Array, needle: Uint8Array, start = 0): number {
  outer: for (let i = start; i <= haystack.length - needle.length; i++) {
    for (let j = 0; j < needle.length; j++) {
      if (haystack[i + j] !== needle[j]) continue outer;
    }
    return i;
  }
  return -1;
}

function decodeXmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

function normalizeExtractedText(raw: string): string {
  return raw
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, " ")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

async function extractDocxText(bytes: Uint8Array): Promise<{ text: string; pageCount: number }> {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const sigBytes = new Uint8Array([0x50, 0x4b, 0x03, 0x04]);
  const pkPrefix = new Uint8Array([0x50, 0x4b]);
  const decoder = new TextDecoder("utf-8");
  const xmlParts: string[] = [];

  let pos = 0;
  while (pos < bytes.length - 30) {
    const sig = indexOfBytes(bytes, sigBytes, pos);
    if (sig === -1 || sig + 30 > bytes.length) break;

    const flags = view.getUint16(sig + 6, true);
    const method = view.getUint16(sig + 8, true);
    let compSize = view.getUint32(sig + 18, true);
    const nameLen = view.getUint16(sig + 26, true);
    const extraLen = view.getUint16(sig + 28, true);
    const nameStart = sig + 30;
    const dataStart = nameStart + nameLen + extraLen;

    if (dataStart > bytes.length) break;
    const entryName = decoder.decode(bytes.subarray(nameStart, nameStart + nameLen));

    if ((flags & 0x08) !== 0 && compSize === 0) {
      const nextSig = indexOfBytes(bytes, pkPrefix, dataStart);
      if (nextSig !== -1) compSize = nextSig - dataStart;
    }

    const dataEnd = Math.min(bytes.length, dataStart + compSize);
    if (/^word\/(document|header\d*|footer\d*)\.xml$/i.test(entryName) && compSize > 0) {
      const slice = bytes.subarray(dataStart, dataEnd);
      const xmlBytes =
        method === 0 ? slice : method === 8 ? await inflateBytes(slice, "deflate-raw") : null;
      if (xmlBytes) {
        xmlParts.push(decoder.decode(xmlBytes));
      }
    }

    pos = Math.max(dataEnd, sig + 4);
  }

  const rawText = xmlParts
    .map((xml) =>
      decodeXmlEntities(
        xml
          .replace(/<\/w:p>/g, "\n")
          .replace(/<w:br[^>]*\/>/g, "\n")
          .replace(/<w:tab[^>]*\/>/g, " ")
          .replace(/<[^>]+>/g, "")
      )
    )
    .join("\n");

  const cleaned = normalizeExtractedText(rawText);
  const estPages = Math.max(1, Math.ceil(cleaned.split(/\s+/).filter(Boolean).length / 450));
  return { text: cleaned, pageCount: estPages };
}

function hexToUnicode(hex: string): string {
  if (hex.length % 4 === 0 && hex.length >= 4) {
    let out = "";
    for (let i = 0; i < hex.length; i += 4) {
      const code = parseInt(hex.slice(i, i + 4), 16);
      if (code > 0) out += String.fromCharCode(code);
    }
    return out;
  }
  const code = parseInt(hex, 16);
  return code > 0 ? String.fromCodePoint(code) : "";
}

function parseToUnicodeCMap(cmapText: string): Map<string, string> {
  const map = new Map<string, string>();
  const bfCharRegex = /beginbfchar([\s\S]*?)endbfchar/g;
  let block: RegExpExecArray | null;
  while ((block = bfCharRegex.exec(cmapText)) !== null) {
    const pairRegex = /<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>/g;
    let pair: RegExpExecArray | null;
    while ((pair = pairRegex.exec(block[1])) !== null) {
      const dst = hexToUnicode(pair[2]);
      if (dst) map.set(pair[1].toLowerCase(), dst);
    }
  }

  const bfRangeRegex = /beginbfrange([\s\S]*?)endbfrange/g;
  while ((block = bfRangeRegex.exec(cmapText)) !== null) {
    const rangeRegex = /<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>/g;
    let entry: RegExpExecArray | null;
    while ((entry = rangeRegex.exec(block[1])) !== null) {
      const start = parseInt(entry[1], 16);
      const end = parseInt(entry[2], 16);
      let dstStart = parseInt(entry[3], 16);
      const keyLen = entry[1].length;
      if (end - start <= 512) {
        for (let code = start; code <= end; code++) {
          map.set(code.toString(16).padStart(keyLen, "0").toLowerCase(), String.fromCodePoint(dstStart));
          dstStart++;
        }
      }
    }
  }

  return map;
}

function decodePdfLiteral(raw: string): string {
  let out = "";
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch !== "\\") {
      out += ch;
      continue;
    }
    const next = raw[i + 1];
    if (next === undefined) break;
    i++;
    if (next === "n") out += "\n";
    else if (next === "r") out += "\r";
    else if (next === "t") out += "\t";
    else if (next === "b") out += "\b";
    else if (next === "f") out += "\f";
    else if (next === "(" || next === ")" || next === "\\") out += next;
    else if (/[0-7]/.test(next)) {
      const oct =
        (next + (raw[i + 1] ?? "") + (raw[i + 2] ?? "")).match(/^[0-7]{1,3}/)?.[0] ?? next;
      i += oct.length - 1;
      out += String.fromCharCode(parseInt(oct, 8));
    } else if (next === "\r" && raw[i + 1] === "\n") {
      i++;
    } else if (next !== "\n") {
      out += next;
    }
  }
  return out;
}

function decodePdfHex(hexRaw: string, cmap: Map<string, string>): string {
  const hex = hexRaw.replace(/\s+/g, "").toLowerCase();
  if (!hex) return "";

  if (cmap.size > 0) {
    for (const step of [4, 2]) {
      if (hex.length % step === 0) {
        let mapped = "";
        let hits = 0;
        const total = hex.length / step;
        for (let i = 0; i < hex.length; i += step) {
          const val = cmap.get(hex.slice(i, i + step));
          if (val !== undefined) {
            mapped += val;
            hits++;
          }
        }
        if (hits > 0 && hits >= total * 0.5) return mapped;
      }
    }
  }

  if (hex.startsWith("feff") && hex.length % 4 === 0) {
    return hexToUnicode(hex.slice(4));
  }

  let ascii = "";
  for (let i = 0; i + 1 < hex.length; i += 2) {
    const code = parseInt(hex.slice(i, i + 2), 16);
    if ((code >= 32 && code <= 126) || code === 9 || code === 10) {
      ascii += String.fromCharCode(code);
    }
  }
  return ascii;
}

function extractTextFromContentStream(stream: string, cmap: Map<string, string>): string {
  const chunks: string[] = [];
  const btRegex = /BT([\s\S]*?)ET/g;
  let btMatch: RegExpExecArray | null;

  while ((btMatch = btRegex.exec(stream)) !== null) {
    const block = btMatch[1];
    const tokenRegex = /\((?:\\.|[^\\)])*\)|<[0-9a-fA-F\s]+>|-?\d+(?:\.\d+)?|\b(?:Tj|TJ|Td|TD|T\*|Tm)\b|['"]/g;
    let tok: RegExpExecArray | null;
    const lineParts: string[] = [];
    let pendingItems: string[] = [];

    while ((tok = tokenRegex.exec(block)) !== null) {
      const val = tok[0];
      if (val.startsWith("(") && val.endsWith(")")) {
        pendingItems.push(decodePdfLiteral(val.slice(1, -1)));
      } else if (val.startsWith("<") && val.endsWith(">")) {
        pendingItems.push(decodePdfHex(val.slice(1, -1), cmap));
      } else if (/^-?\d/.test(val)) {
        if (Number(val) <= -150 && pendingItems.length > 0) pendingItems.push(" ");
      } else if (val === "Tj" || val === "TJ" || val === "'" || val === '"') {
        if (pendingItems.length > 0) {
          lineParts.push(pendingItems.join(""));
          pendingItems = [];
        }
        if (val === "'" || val === '"') lineParts.push("\n");
      } else if (val === "Td" || val === "TD" || val === "T*" || val === "Tm") {
        if (pendingItems.length > 0) {
          lineParts.push(pendingItems.join(""));
          pendingItems = [];
        }
        lineParts.push(val === "T*" ? "\n" : " ");
      }
    }

    if (lineParts.length > 0) chunks.push(lineParts.join(""));
  }

  return chunks.join("\n");
}

async function extractPdfText(bytes: Uint8Array): Promise<{ text: string; pageCount: number }> {
  const latin1 = bytesToLatin1(bytes);
  const pageMatches = latin1.match(/\/Type\s*\/Page\b(?!s)/g);
  const pageCount = Math.max(1, pageMatches ? pageMatches.length : 1);

  const encoder = new TextEncoder();
  const streamTag = encoder.encode("stream");
  const endStreamTag = encoder.encode("endstream");

  const inflatedStreams: string[] = [];
  const combinedCMap = new Map<string, string>();
  let pos = 0;

  while (pos < bytes.length) {
    const idx = indexOfBytes(bytes, streamTag, pos);
    if (idx === -1) break;

    let dataStart = idx + streamTag.length;
    if (bytes[dataStart] === 0x0d && bytes[dataStart + 1] === 0x0a) dataStart += 2;
    else if (bytes[dataStart] === 0x0a || bytes[dataStart] === 0x0d) dataStart += 1;
    else {
      pos = idx + 6;
      continue;
    }

    const endIdx = indexOfBytes(bytes, endStreamTag, dataStart);
    if (endIdx === -1) break;

    let dataEnd = endIdx;
    while (dataEnd > dataStart && (bytes[dataEnd - 1] === 0x0a || bytes[dataEnd - 1] === 0x0d)) {
      dataEnd--;
    }

    const rawStream = bytes.subarray(dataStart, dataEnd);
    const inflated =
      (await inflateBytes(rawStream, "deflate")) ??
      (await inflateBytes(rawStream, "deflate-raw"));
    const decoded = inflated ? bytesToLatin1(inflated) : bytesToLatin1(rawStream);

    if (decoded.includes("beginbfchar") || decoded.includes("beginbfrange")) {
      const cmap = parseToUnicodeCMap(decoded);
      cmap.forEach((v, k) => combinedCMap.set(k, v));
    } else if (decoded.includes("BT") && decoded.includes("ET")) {
      inflatedStreams.push(decoded);
    }

    pos = endIdx + endStreamTag.length;
  }

  const extracted = inflatedStreams
    .map((s) => extractTextFromContentStream(s, combinedCMap))
    .filter(Boolean)
    .join("\n");

  return { text: normalizeExtractedText(extracted), pageCount };
}

function extractSectionLines(lines: string[], headingPattern: RegExp): string[] {
  const idx = lines.findIndex((line) => line.length <= 45 && headingPattern.test(line));
  if (idx === -1) return [];

  const nextHeading =
    /^(summary|objective|profile|education|academic|experience|work\s*history|internship|projects?|skills?|technical\s*skills?|certifications?|achievements?|awards?|publications?|languages?)\b/i;
  const result: string[] = [];
  for (let i = idx + 1; i < lines.length && result.length < 4; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    if (line.length <= 40 && nextHeading.test(line)) break;
    result.push(line);
  }
  return result;
}

export function analyzeResumeText(
  text: string,
  meta: { fileName: string; fileSize: number; pageCount: number; format: "pdf" | "docx" }
): ResumeAnalysisResult {
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  const words = text.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const readableText = wordCount >= 15;

  const email = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/)?.[0] ?? null;
  const phone =
    text.match(/(?:\+?\d{1,3}[\s-]?)?(?:\(?\d{3,5}\)?[\s-]?)?\d{3,5}[\s-]?\d{4,5}/)?.[0]?.trim() ??
    null;
  const linkedin =
    text.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[a-zA-Z0-9_-]+/i)?.[0] ?? null;
  const github =
    text.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[a-zA-Z0-9_-]+/i)?.[0] ?? null;
  const portfolio =
    text.match(
      /https?:\/\/(?!(?:www\.)?(?:linkedin|github)\.com)[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(?:\/\S*)?/i
    )?.[0] ?? null;

  const sections: ResumeSectionFlags = {
    summary: /\b(summary|objective|profile|about me)\b/i.test(text),
    education: /\b(education|academic|b\.?tech|b\.?e\.?|bachelor|master|university|institute|college|cgpa|gpa)\b/i.test(
      text
    ),
    experience: /\b(experience|internship|employment|work history|trainee)\b/i.test(text),
    projects: /\b(projects?|personal projects?|academic projects?)\b/i.test(text),
    skills: /\b(skills|technical skills|technologies|tech stack|competencies)\b/i.test(text),
    certifications: /\b(certifications?|certificates?|courses?|achievements?|awards?)\b/i.test(text),
  };

  const detectedSkills = SKILL_CATALOG.filter((item) => item.pattern.test(text)).map(
    (item) => item.label
  );
  const bulletCount = lines.filter((l) => /^[•●▪◦\-*]\s+/.test(l)).length;
  const lowerWords = new Set(words.map((w) => w.toLowerCase().replace(/[^a-z]/g, "")));
  const actionVerbsCount = ACTION_VERBS.filter((verb) => lowerWords.has(verb)).length;

  const metricMatches = text.match(
    /(?:\b\d+(?:\.\d+)?%|\b\d+(?:,\d{3})+\+?|\b\d+(?:\.\d+)?[xX]\b|\$\d+[kKmMbB]?|\b\d+\+\s*(?:users|clients|projects|students|requests|apis?))/g
  );
  const metricsFound = Array.from(new Set(metricMatches ?? [])).slice(0, 8);

  const educationLines = extractSectionLines(lines, /^(education|academic)/i);
  const experienceLines = extractSectionLines(
    lines,
    /^(experience|work\s*history|internships?|projects?)/i
  );

  if (!readableText) {
    return {
      readableText: false,
      format: meta.format,
      fileName: meta.fileName,
      fileSize: meta.fileSize,
      pageCount: meta.pageCount,
      wordCount,
      lineCount: lines.length,
      bulletCount: 0,
      actionVerbsCount: 0,
      metricsFound: [],
      contact: { email: null, phone: null, linkedin: null, github: null, portfolio: null },
      sections: {
        summary: false,
        education: false,
        experience: false,
        projects: false,
        skills: false,
        certifications: false,
      },
      detectedSkills: [],
      educationLines: [],
      experienceLines: [],
      textPreview: "",
      overallScore: 0,
      ratingLabel: "Unreadable",
      breakdown: {
        contactAndLinks: 0,
        structureAndSections: 0,
        skillsAndKeywords: 0,
        impactAndReadability: 0,
      },
      recommendations: [
        {
          priority: "High",
          text: "No selectable text was found in this file. Export your resume as a text-based PDF or DOCX (not a scanned image) so ATS systems can read it.",
        },
      ],
      analyzedAt: new Date().toISOString(),
    };
  }

  const contactAndLinks =
    (email ? 35 : 0) +
    (phone ? 25 : 0) +
    (linkedin ? 20 : 0) +
    (github || portfolio ? 20 : 0);

  const structureAndSections =
    (sections.education ? 25 : 0) +
    (sections.skills ? 25 : 0) +
    (sections.experience || sections.projects ? 30 : 0) +
    (sections.summary || sections.certifications ? 20 : 0);

  const skillsAndKeywords = Math.min(100, Math.round((detectedSkills.length / 10) * 100));

  const lengthScore = wordCount >= 200 && wordCount <= 900 ? 30 : wordCount >= 120 ? 18 : 8;
  const bulletScore = Math.min(25, bulletCount * 4);
  const verbScore = Math.min(25, actionVerbsCount * 4);
  const metricScore = Math.min(20, metricsFound.length * 7);
  const impactAndReadability = Math.min(100, lengthScore + bulletScore + verbScore + metricScore);

  const overallScore = Math.round(
    contactAndLinks * 0.2 +
      structureAndSections * 0.25 +
      skillsAndKeywords * 0.3 +
      impactAndReadability * 0.25
  );

  const ratingLabel: ResumeAnalysisResult["ratingLabel"] =
    overallScore >= 80 ? "Strong Match" : overallScore >= 60 ? "Good Match" : "Needs Improvement";

  const recommendations: ResumeRecommendation[] = [];
  if (!email || !phone) {
    recommendations.push({
      priority: "High",
      text: "Include both a clear email address and phone number in the header.",
    });
  }
  if (!linkedin) {
    recommendations.push({
      priority: "High",
      text: "Add your LinkedIn profile URL (linkedin.com/in/...) so recruiters can verify your background.",
    });
  }
  if (!github && !portfolio) {
    recommendations.push({
      priority: "Medium",
      text: "Include a GitHub or portfolio URL to showcase live code and projects.",
    });
  }
  if (!sections.experience && !sections.projects) {
    recommendations.push({
      priority: "High",
      text: "Add a clearly labeled Experience or Projects section.",
    });
  }
  if (detectedSkills.length < 5) {
    recommendations.push({
      priority: "High",
      text: `Only ${detectedSkills.length} technical skill keyword(s) were detected. Add a dedicated Technical Skills section.`,
    });
  }
  if (metricsFound.length === 0) {
    recommendations.push({
      priority: "High",
      text: "No quantifiable metrics (%, latency, users, scale) were found. Add measurable outcomes to your bullet points.",
    });
  }
  if (actionVerbsCount < 4) {
    recommendations.push({
      priority: "Medium",
      text: "Start bullet points with strong action verbs (e.g., Built, Designed, Optimized, Deployed).",
    });
  }
  if (wordCount < 180) {
    recommendations.push({
      priority: "Medium",
      text: `Only ${wordCount} words detected. Consider expanding project descriptions with tech stack and impact.`,
    });
  } else if (wordCount > 1000) {
    recommendations.push({
      priority: "Medium",
      text: `Resume is ${wordCount} words long. Keep internship resumes concise (1 page / 300–650 words).`,
    });
  }

  return {
    readableText: true,
    format: meta.format,
    fileName: meta.fileName,
    fileSize: meta.fileSize,
    pageCount: meta.pageCount,
    wordCount,
    lineCount: lines.length,
    bulletCount,
    actionVerbsCount,
    metricsFound,
    contact: { email, phone, linkedin, github, portfolio },
    sections,
    detectedSkills,
    educationLines,
    experienceLines,
    textPreview: text.slice(0, 700),
    overallScore,
    ratingLabel,
    breakdown: {
      contactAndLinks,
      structureAndSections,
      skillsAndKeywords,
      impactAndReadability,
    },
    recommendations,
    analyzedAt: new Date().toISOString(),
  };
}

export async function parseResumeBuffer(
  buffer: ArrayBuffer,
  fileName: string,
  mimeType = ""
): Promise<ResumeAnalysisResult> {
  const bytes = new Uint8Array(buffer);
  const lower = fileName.toLowerCase();
  const isDocx =
    lower.endsWith(".docx") ||
    mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

  const { text, pageCount } = isDocx
    ? await extractDocxText(bytes)
    : await extractPdfText(bytes);

  return analyzeResumeText(text, {
    fileName,
    fileSize: bytes.byteLength,
    pageCount,
    format: isDocx ? "docx" : "pdf",
  });
}

export async function parseResumeFile(file: File): Promise<ResumeAnalysisResult> {
  const buffer = await file.arrayBuffer();
  return parseResumeBuffer(buffer, file.name, file.type);
}
