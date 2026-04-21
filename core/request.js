'use strict';

const LIMITE_BYTES = 1024 * 1024; // 1 MB

function parsearCuerpo(req) {
    return new Promise((resolve, reject) => {
        const metodo = req.method;
        if (metodo === 'GET' || metodo === 'DELETE' || metodo === 'HEAD' || metodo === 'OPTIONS') {
            return resolve({});
        }

        const contentType = (req.headers['content-type'] || '').toLowerCase();
        let bytes = 0;
        const trozos = [];

        req.on('data', (chunk) => {
            bytes += chunk.length;
            if (bytes > LIMITE_BYTES) {
                req.destroy();
                const err = new Error('Payload demasiado grande');
                err.status = 413;
                return reject(err);
            }
            trozos.push(chunk);
        });

        req.on('end', () => {
            const crudo = Buffer.concat(trozos).toString('utf8');
            if (!crudo) return resolve({});

            try {
                if (contentType.includes('application/json')) {
                    return resolve(JSON.parse(crudo));
                }
                if (contentType.includes('application/x-www-form-urlencoded')) {
                    return resolve(Object.fromEntries(new URLSearchParams(crudo)));
                }
                return resolve({});
            } catch (e) {
                const err = new Error('JSON inválido');
                err.status = 400;
                reject(err);
            }
        });

        req.on('error', reject);
    });
}

module.exports = { parsearCuerpo };
