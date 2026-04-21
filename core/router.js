'use strict';

function compilarRuta(ruta) {
    const claves = [];
    const patron = ruta
        .replace(/\/+$/g, '')
        .replace(/:([A-Za-z0-9_]+)/g, (_, nombre) => {
            claves.push(nombre);
            return '([^/]+)';
        });
    const regex = new RegExp('^' + (patron || '/') + '/?$');
    return { regex, claves };
}

class Router {
    constructor() {
        this.rutas = [];
    }

    agregar(metodo, ruta, handlers) {
        const { regex, claves } = compilarRuta(ruta);
        this.rutas.push({ metodo, ruta, regex, claves, handlers });
        return this;
    }

    get(ruta, ...handlers) { return this.agregar('GET', ruta, handlers); }
    post(ruta, ...handlers) { return this.agregar('POST', ruta, handlers); }
    put(ruta, ...handlers) { return this.agregar('PUT', ruta, handlers); }
    delete(ruta, ...handlers) { return this.agregar('DELETE', ruta, handlers); }
    patch(ruta, ...handlers) { return this.agregar('PATCH', ruta, handlers); }

    montar(prefijo, subRouter) {
        const limpio = prefijo.replace(/\/+$/g, '');
        for (const r of subRouter.rutas) {
            this.agregar(r.metodo, limpio + r.ruta, r.handlers);
        }
        return this;
    }

    resolver(metodo, pathname) {
        for (const ruta of this.rutas) {
            if (ruta.metodo !== metodo) continue;
            const match = pathname.match(ruta.regex);
            if (!match) continue;
            const params = {};
            ruta.claves.forEach((k, i) => {
                params[k] = decodeURIComponent(match[i + 1]);
            });
            return { handlers: ruta.handlers, params };
        }
        return null;
    }
}

module.exports = Router;
