'use strict';

async function ejecutarCadena(handlers, req, res) {
    let indice = 0;
    let llamado = false;

    return new Promise((resolve, reject) => {
        const siguiente = async (err) => {
            if (err) return reject(err);
            if (llamado) return;
            const handler = handlers[indice++];
            if (!handler) {
                llamado = true;
                return resolve();
            }
            try {
                await handler(req, res, siguiente);
            } catch (e) {
                reject(e);
            }
        };
        siguiente();
    });
}

module.exports = { ejecutarCadena };
