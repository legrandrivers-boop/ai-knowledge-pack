import type { MarkdownExportFile } from "./markdown";

type EncodedZipFile = {
  content: Uint8Array;
  crc: number;
  name: Uint8Array;
  offset: number;
};

const textEncoder = new TextEncoder();
let crcTable: number[] | null = null;

export function createMarkdownZip(files: MarkdownExportFile[]) {
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let offset = 0;

  for (const file of files) {
    const encoded: EncodedZipFile = {
      content: textEncoder.encode(file.content),
      crc: 0,
      name: textEncoder.encode(safeZipPath(file.path)),
      offset,
    };
    encoded.crc = crc32(encoded.content);

    const localHeader = localFileHeader(encoded);
    localParts.push(localHeader, encoded.content);
    offset += localHeader.byteLength + encoded.content.byteLength;

    centralParts.push(centralDirectoryHeader(encoded));
  }

  const centralDirectory = concatBytes(centralParts);
  const endRecord = endOfCentralDirectory(files.length, centralDirectory.byteLength, offset);
  const zipBytes = concatBytes([...localParts, centralDirectory, endRecord]);
  const zipBuffer = zipBytes.buffer.slice(
    zipBytes.byteOffset,
    zipBytes.byteOffset + zipBytes.byteLength,
  );

  return new Blob([zipBuffer], {
    type: "application/zip",
  });
}

function localFileHeader(file: EncodedZipFile) {
  const header = new Uint8Array(30 + file.name.byteLength);
  const view = new DataView(header.buffer);

  view.setUint32(0, 0x04034b50, true);
  view.setUint16(4, 20, true);
  view.setUint16(6, 0x0800, true);
  view.setUint16(8, 0, true);
  view.setUint16(10, 0, true);
  view.setUint16(12, 0, true);
  view.setUint32(14, file.crc, true);
  view.setUint32(18, file.content.byteLength, true);
  view.setUint32(22, file.content.byteLength, true);
  view.setUint16(26, file.name.byteLength, true);
  view.setUint16(28, 0, true);
  header.set(file.name, 30);

  return header;
}

function centralDirectoryHeader(file: EncodedZipFile) {
  const header = new Uint8Array(46 + file.name.byteLength);
  const view = new DataView(header.buffer);

  view.setUint32(0, 0x02014b50, true);
  view.setUint16(4, 20, true);
  view.setUint16(6, 20, true);
  view.setUint16(8, 0x0800, true);
  view.setUint16(10, 0, true);
  view.setUint16(12, 0, true);
  view.setUint16(14, 0, true);
  view.setUint32(16, file.crc, true);
  view.setUint32(20, file.content.byteLength, true);
  view.setUint32(24, file.content.byteLength, true);
  view.setUint16(28, file.name.byteLength, true);
  view.setUint16(30, 0, true);
  view.setUint16(32, 0, true);
  view.setUint16(34, 0, true);
  view.setUint16(36, 0, true);
  view.setUint32(38, 0, true);
  view.setUint32(42, file.offset, true);
  header.set(file.name, 46);

  return header;
}

function endOfCentralDirectory(entryCount: number, directorySize: number, offset: number) {
  const header = new Uint8Array(22);
  const view = new DataView(header.buffer);

  view.setUint32(0, 0x06054b50, true);
  view.setUint16(4, 0, true);
  view.setUint16(6, 0, true);
  view.setUint16(8, entryCount, true);
  view.setUint16(10, entryCount, true);
  view.setUint32(12, directorySize, true);
  view.setUint32(16, offset, true);
  view.setUint16(20, 0, true);

  return header;
}

function concatBytes(parts: Uint8Array[]) {
  const size = parts.reduce((total, part) => total + part.byteLength, 0);
  const output = new Uint8Array(size);
  let offset = 0;

  for (const part of parts) {
    output.set(part, offset);
    offset += part.byteLength;
  }

  return output;
}

function crc32(bytes: Uint8Array) {
  const table = getCrcTable();
  let crc = 0xffffffff;

  for (const byte of bytes) {
    crc = (crc >>> 8) ^ table[(crc ^ byte) & 0xff];
  }

  return (crc ^ 0xffffffff) >>> 0;
}

function getCrcTable() {
  if (crcTable) {
    return crcTable;
  }

  crcTable = Array.from({ length: 256 }, (_, index) => {
    let value = index;

    for (let bit = 0; bit < 8; bit += 1) {
      value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
    }

    return value >>> 0;
  });

  return crcTable;
}

function safeZipPath(path: string) {
  return path
    .replace(/^\/+/, "")
    .replace(/\.\.+/g, "")
    .replace(/[\\:*?"<>|]/g, "-")
    .trim();
}
