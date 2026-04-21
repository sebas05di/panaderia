'use strict';

function ampliarRespuesta(res) {
    res.status = function (codigo) {
        this.statusCode = codigo;
        return this;
    };

    res.send = function (cuerpo) {
        if (cuerpo === null || cuerpo === undefined) {
            this.end();
            return this;
        }
        if (typeof cuerpo === 'object' && !Buffer.isBuffer(cuerpo)) {
            if (!this.getHeader('Content-Type')) {
                this.setHeader('Content-Type', 'application/json; charset=utf-8');
            }
            this.end(JSON.stringify(cuerpo));
            return this;
        }
        if (Buffer.isBuffer(cuerpo)) {
            this.end(cuerpo);
            return this;
        }
        if (!this.getHeader('Content-Type')) {
            this.setHeader('Content-Type', 'text/plain; charset=utf-8');
        }
        this.end(String(cuerpo));
        return this;
    };

    res.json = function (cuerpo) {
        this.setHeader('Content-Type', 'application/json; charset=utf-8');
        this.end(JSON.stringify(cuerpo));
        return this;
    };

    return res;
}

module.exports = { ampliarRespuesta };
