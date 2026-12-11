// Generates the roller banner's QR code into print/. Run with `npm run qr`.
// It encodes the permanent /go link (see vercel.json), so it never changes:
// repoint /go per event instead of reprinting. Black on white, error
// correction Q (scans off fabric), 4-module quiet zone, PNG 1200px.
import QRCode from 'qrcode';
import { mkdirSync, writeFileSync } from 'node:fs';

const URL = 'https://www.beaconledger.com/go';
const OPTIONS = { errorCorrectionLevel: 'Q', margin: 4, color: { dark: '#000000', light: '#ffffff' } };

mkdirSync('print', { recursive: true });
writeFileSync('print/go-qr.svg', await QRCode.toString(URL, { ...OPTIONS, type: 'svg' }));
writeFileSync('print/go-qr.png', await QRCode.toBuffer(URL, { ...OPTIONS, type: 'png', width: 1200 }));
console.log(`print/go-qr.svg and .png -> ${URL}`);
