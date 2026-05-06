const SBOX = [
    0x63, 0x7c, 0x77, 0x7b, 0xf2, 0x6b, 0x6f, 0xc5, 0x30, 0x01, 0x67, 0x2b, 0xfe, 0xd7, 0xab, 0x76,
    0xca, 0x82, 0xc9, 0x7d, 0xfa, 0x59, 0x47, 0xf0, 0xad, 0xd4, 0xa2, 0xaf, 0x9c, 0xa4, 0x72, 0xc0,
    0xb7, 0xfd, 0x93, 0x26, 0x36, 0x3f, 0xf7, 0xcc, 0x34, 0xa5, 0xe5, 0xf1, 0x71, 0xd8, 0x31, 0x15,
    0x04, 0xc7, 0x23, 0xc3, 0x18, 0x96, 0x05, 0x9a, 0x07, 0x12, 0x80, 0xe2, 0xeb, 0x27, 0xb2, 0x75,
    0x09, 0x83, 0x2c, 0x1a, 0x1b, 0x6e, 0x5a, 0xa0, 0x52, 0x3b, 0xd6, 0xb3, 0x29, 0xe3, 0x2f, 0x84,
    0x53, 0xd1, 0x00, 0xed, 0x20, 0xfc, 0xb1, 0x5b, 0x6a, 0xcb, 0xbe, 0x39, 0x4a, 0x4c, 0x58, 0xcf,
    0xd0, 0xef, 0xaa, 0xfb, 0x43, 0x4d, 0x33, 0x85, 0x45, 0xf9, 0x02, 0x7f, 0x50, 0x3c, 0x9f, 0xa8,
    0x51, 0xa3, 0x40, 0x8f, 0x92, 0x9d, 0x38, 0xf5, 0xbc, 0xb6, 0xda, 0x21, 0x10, 0xff, 0xf3, 0xd2,
    0xcd, 0x0c, 0x13, 0xec, 0x5f, 0x97, 0x44, 0x17, 0xc4, 0xa7, 0x7e, 0x3d, 0x64, 0x5d, 0x19, 0x73,
    0x60, 0x81, 0x4f, 0xdc, 0x22, 0x2a, 0x90, 0x88, 0x46, 0xee, 0xb8, 0x14, 0xde, 0x5e, 0x0b, 0xdb,
    0xe0, 0x32, 0x3a, 0x0a, 0x49, 0x06, 0x24, 0x5c, 0xc2, 0xd3, 0xac, 0x62, 0x91, 0x95, 0xe4, 0x79,
    0xe7, 0xc8, 0x37, 0x6d, 0x8d, 0xd5, 0x4e, 0xa9, 0x6c, 0x56, 0xf4, 0xea, 0x65, 0x7a, 0xae, 0x08,
    0xba, 0x78, 0x25, 0x2e, 0x1c, 0xa6, 0xb4, 0xc6, 0xe8, 0xdd, 0x74, 0x1f, 0x4b, 0xbd, 0x8b, 0x8a,
    0x70, 0x3e, 0xb5, 0x66, 0x48, 0x03, 0xf6, 0x0e, 0x61, 0x35, 0x57, 0xb9, 0x86, 0xc1, 0x1d, 0x9e,
    0xe1, 0xf8, 0x98, 0x11, 0x69, 0xd9, 0x8e, 0x94, 0x9b, 0x1e, 0x87, 0xe9, 0xce, 0x55, 0x28, 0xdf,
    0x8c, 0xa1, 0x89, 0x0d, 0xbf, 0xe6, 0x42, 0x68, 0x41, 0x99, 0x2d, 0x0f, 0xb0, 0x54, 0xbb, 0x16
];

const RSBOX = [
    0x52, 0x09, 0x6a, 0xd5, 0x30, 0x36, 0xa5, 0x38, 0xbf, 0x40, 0xa3, 0x9e, 0x81, 0xf3, 0xd7, 0xfb,
    0x7c, 0xe3, 0x39, 0x82, 0x9b, 0x2f, 0xff, 0x87, 0x34, 0x8e, 0x43, 0x44, 0xc4, 0xde, 0xe9, 0xcb,
    0x54, 0x7b, 0x94, 0x32, 0xa6, 0xc2, 0x23, 0x3d, 0xee, 0x4c, 0x95, 0x0b, 0x42, 0xfa, 0xc3, 0x4e,
    0x08, 0x2e, 0xa1, 0x66, 0x28, 0xd9, 0x24, 0xb2, 0x76, 0x5b, 0xa2, 0x49, 0x6d, 0x8b, 0xd1, 0x25,
    0x72, 0xf8, 0xf6, 0x64, 0x86, 0x68, 0x98, 0x16, 0xd4, 0xa4, 0x5c, 0xcc, 0x5d, 0x65, 0xb6, 0x92,
    0x6c, 0x70, 0x48, 0x50, 0xfd, 0xed, 0xb9, 0xda, 0x5e, 0x15, 0x46, 0x57, 0xa7, 0x8d, 0x9d, 0x84,
    0x90, 0xd8, 0xab, 0x00, 0x8c, 0xbc, 0xd3, 0x0a, 0xf7, 0xe4, 0x58, 0x05, 0xb8, 0xb3, 0x45, 0x06,
    0xd0, 0x2c, 0x1e, 0x8f, 0xca, 0x3f, 0x0f, 0x02, 0xc1, 0xaf, 0xbd, 0x03, 0x01, 0x13, 0x8a, 0x6b,
    0x3a, 0x91, 0x11, 0x41, 0x4f, 0x67, 0xdc, 0xea, 0x97, 0xf2, 0xcf, 0xce, 0xf0, 0xb4, 0xe6, 0x73,
    0x96, 0xac, 0x74, 0x22, 0xe7, 0xad, 0x35, 0x85, 0xe2, 0xf9, 0x37, 0xe8, 0x1c, 0x75, 0xdf, 0x6e,
    0x47, 0xf1, 0x1a, 0x71, 0x1d, 0x29, 0xc5, 0x89, 0x6f, 0xb7, 0x62, 0x0e, 0xaa, 0x18, 0xbe, 0x1b,
    0xfc, 0x56, 0x3e, 0x4b, 0xc6, 0xd2, 0x79, 0x20, 0x9a, 0xdb, 0xc0, 0xfe, 0x78, 0xcd, 0x5a, 0xf4,
    0x1f, 0xdd, 0xa8, 0x33, 0x88, 0x07, 0xc7, 0x31, 0xb1, 0x12, 0x10, 0x59, 0x27, 0x80, 0xec, 0x5f,
    0x60, 0x51, 0x7f, 0xa9, 0x19, 0xb5, 0x4a, 0x0d, 0x2d, 0xe5, 0x7a, 0x9f, 0x93, 0xc9, 0x9c, 0xef,
    0xa0, 0xe0, 0x3b, 0x4d, 0xae, 0x2a, 0xf5, 0xb0, 0xc8, 0xeb, 0xbb, 0x3c, 0x83, 0x53, 0x99, 0x61,
    0x17, 0x2b, 0x04, 0x7e, 0xba, 0x77, 0xd6, 0x26, 0xe1, 0x69, 0x14, 0x63, 0x55, 0x21, 0x0c, 0x7d
];

const RCON = [0x00, 0x01, 0x02, 0x04, 0x08, 0x10, 0x20, 0x40, 0x80, 0x1b, 0x36];

function galoisMultiply(a, b) {
    let p = 0;
    for (let i = 0; i < 8; i++) {
        if ((b & 1) !== 0) p ^= a;
        let hiBitSet = (a & 0x80) !== 0;
        a <<= 1;
        if (hiBitSet) a ^= 0x11b; 
        b >>= 1;
    }
    return p & 0xff;
}

class AES {
    constructor(keyText, keyBits = 128) {
        this.keyBits = parseInt(keyBits);
        this.Nk = this.keyBits / 32; 
        this.Nr = this.Nk + 6;       
        
        let keyBytesLength = this.keyBits / 8;
        this.key = this.textToPadBytes(keyText, keyBytesLength);
        this.roundKeys = this.keyExpansion(this.key);
    }

    textToPadBytes(text, length) {
        let bytes = [];
        for (let i = 0; i < text.length; i++) bytes.push(text.charCodeAt(i));
        while (bytes.length < length) bytes.push(0);
        return bytes.slice(0, length);
    }

    xorBlocks(blockA, blockB) {
        let res = [];
        for (let i = 0; i < 16; i++) res.push(blockA[i] ^ blockB[i]);
        return res;
    }

    keyExpansion(key) {
        let w = new Array(4 * (this.Nr + 1));
        for (let i = 0; i < this.Nk; i++) {
            w[i] = [key[4*i], key[4*i+1], key[4*i+2], key[4*i+3]];
        }
        for (let i = this.Nk; i < 4 * (this.Nr + 1); i++) {
            let temp = [...w[i-1]];
            if (i % this.Nk === 0) {
                temp = [temp[1], temp[2], temp[3], temp[0]];
                for(let j=0; j<4; j++) temp[j] = SBOX[temp[j]];
                temp[0] ^= RCON[i/this.Nk];
            } else if (this.Nk > 6 && i % this.Nk === 4) {
                for(let j=0; j<4; j++) temp[j] = SBOX[temp[j]];
            }
            w[i] = [w[i-this.Nk][0]^temp[0], w[i-this.Nk][1]^temp[1], w[i-this.Nk][2]^temp[2], w[i-this.Nk][3]^temp[3]];
        }
        return w;
    }

    createState(bytes) {
        let state = [[0,0,0,0], [0,0,0,0], [0,0,0,0], [0,0,0,0]];
        for (let i = 0; i < 16; i++) state[i % 4][Math.floor(i / 4)] = bytes[i];
        return state;
    }

    addRoundKey(state, round) {
        for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) state[r][c] ^= this.roundKeys[round * 4 + c][r];
    }

    subBytes(state) {
        for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) state[r][c] = SBOX[state[r][c]];
    }
    shiftRows(state) {
        let temp = [[0,0,0,0], [0,0,0,0], [0,0,0,0], [0,0,0,0]];
        for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) temp[r][c] = state[r][(c + r) % 4];
        for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) state[r][c] = temp[r][c];
    }
    mixColumns(state) {
        let temp = [[0,0,0,0], [0,0,0,0], [0,0,0,0], [0,0,0,0]];
        for (let c = 0; c < 4; c++) {
            temp[0][c] = galoisMultiply(0x02, state[0][c]) ^ galoisMultiply(0x03, state[1][c]) ^ state[2][c] ^ state[3][c];
            temp[1][c] = state[0][c] ^ galoisMultiply(0x02, state[1][c]) ^ galoisMultiply(0x03, state[2][c]) ^ state[3][c];
            temp[2][c] = state[0][c] ^ state[1][c] ^ galoisMultiply(0x02, state[2][c]) ^ galoisMultiply(0x03, state[3][c]);
            temp[3][c] = galoisMultiply(0x03, state[0][c]) ^ state[1][c] ^ state[2][c] ^ galoisMultiply(0x02, state[3][c]);
        }
        for(let r=0; r<4; r++) for(let c=0; c<4; c++) state[r][c] = temp[r][c];
    }

    invSubBytes(state) {
        for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) state[r][c] = RSBOX[state[r][c]];
    }
    invShiftRows(state) {
        let temp = [[0,0,0,0], [0,0,0,0], [0,0,0,0], [0,0,0,0]];
        for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) temp[r][(c + r) % 4] = state[r][c];
        for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) state[r][c] = temp[r][c];
    }
    invMixColumns(state) {
        let temp = [[0,0,0,0], [0,0,0,0], [0,0,0,0], [0,0,0,0]];
        for (let c = 0; c < 4; c++) {
            temp[0][c] = galoisMultiply(0x0e, state[0][c]) ^ galoisMultiply(0x0b, state[1][c]) ^ galoisMultiply(0x0d, state[2][c]) ^ galoisMultiply(0x09, state[3][c]);
            temp[1][c] = galoisMultiply(0x09, state[0][c]) ^ galoisMultiply(0x0e, state[1][c]) ^ galoisMultiply(0x0b, state[2][c]) ^ galoisMultiply(0x0d, state[3][c]);
            temp[2][c] = galoisMultiply(0x0d, state[0][c]) ^ galoisMultiply(0x09, state[1][c]) ^ galoisMultiply(0x0e, state[2][c]) ^ galoisMultiply(0x0b, state[3][c]);
            temp[3][c] = galoisMultiply(0x0b, state[0][c]) ^ galoisMultiply(0x0d, state[1][c]) ^ galoisMultiply(0x09, state[2][c]) ^ galoisMultiply(0x0e, state[3][c]);
        }
        for(let r=0; r<4; r++) for(let c=0; c<4; c++) state[r][c] = temp[r][c];
    }

    encrypt(text, mode = 'ECB', ivText = '') {
        let bytes = [];
        for (let i = 0; i < text.length; i++) bytes.push(text.charCodeAt(i));
        
        let padValue = 16 - (bytes.length % 16);
        for (let i = 0; i < padValue; i++) bytes.push(padValue); 

        let ivBytes = this.textToPadBytes(ivText, 16);
        let prevBlock = ivBytes;
        let cipherHex = "";

        for (let i = 0; i < bytes.length; i += 16) {
            let currentBlock = bytes.slice(i, i + 16);
            
            // Lógica CBC: XOR con el bloque anterior ANTES de cifrar
            if (mode === 'CBC') {
                currentBlock = this.xorBlocks(currentBlock, prevBlock);
            }

            let state = this.createState(currentBlock);
            
            this.addRoundKey(state, 0);
            for (let round = 1; round < this.Nr; round++) {
                this.subBytes(state);
                this.shiftRows(state);
                this.mixColumns(state);
                this.addRoundKey(state, round);
            }
            this.subBytes(state);
            this.shiftRows(state);
            this.addRoundKey(state, this.Nr);

            // Extraer bloque cifrado
            let cipherBlock = [];
            for (let c = 0; c < 4; c++) {
                for (let r = 0; r < 4; r++) {
                    cipherBlock.push(state[r][c]);
                }
            }

            if (mode === 'CBC') {
                prevBlock = cipherBlock; // Guardar para el siguiente bloque
            }

            for (let j = 0; j < 16; j++) {
                cipherHex += cipherBlock[j].toString(16).padStart(2, '0') + " ";
            }
        }
        return cipherHex.trim();
    }

    decrypt(hexString, mode = 'ECB', ivText = '') {
        let hex = hexString.replace(/\s+/g, '');
        let bytes = [];
        for (let i = 0; i < hex.length; i += 2) bytes.push(parseInt(hex.substr(i, 2), 16));

        let ivBytes = this.textToPadBytes(ivText, 16);
        let prevBlock = ivBytes;
        let plainBytes = [];

        for (let i = 0; i < bytes.length; i += 16) {
            let currentCipherBlock = bytes.slice(i, i + 16);
            let state = this.createState(currentCipherBlock);
            
            this.addRoundKey(state, this.Nr);
            for (let round = this.Nr - 1; round >= 1; round--) {
                this.invShiftRows(state);
                this.invSubBytes(state);
                this.addRoundKey(state, round);
                this.invMixColumns(state);
            }
            this.invShiftRows(state);
            this.invSubBytes(state);
            this.addRoundKey(state, 0);

            // Extraer bloque descifrado de la matriz
            let decryptedBlock = [];
            for (let c = 0; c < 4; c++) {
                for (let r = 0; r < 4; r++) {
                    decryptedBlock.push(state[r][c]);
                }
            }

            // Lógica CBC: XOR con el bloque cifrado anterior DESPUÉS de descifrar
            if (mode === 'CBC') {
                decryptedBlock = this.xorBlocks(decryptedBlock, prevBlock);
                prevBlock = currentCipherBlock; // Actualizar para el próximo ciclo
            }

            for (let j = 0; j < 16; j++) plainBytes.push(decryptedBlock[j]);
        }

        let padValue = plainBytes[plainBytes.length - 1];
        plainBytes = plainBytes.slice(0, plainBytes.length - padValue);

        let plainText = "";
        for (let i = 0; i < plainBytes.length; i++) plainText += String.fromCharCode(plainBytes[i]);
        
        return plainText;
    }
}