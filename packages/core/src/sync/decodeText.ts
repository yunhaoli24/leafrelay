// Keep the BOM as U+FEFF so re-encoding the text preserves the bytes used for checkpoint hashes.
const textDecoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });

export function decodeText(content: Uint8Array): string | undefined {
    if (content.includes(0)) {
        return undefined;
    }
    try {
        return textDecoder.decode(content);
    } catch {
        return undefined;
    }
}
