'use strict';

const VentaDiaria = require('../models/VentaDiaria');

function rangoDia(fechaStr) {
    const inicio = new Date(fechaStr);
    if (isNaN(inicio.getTime())) return null;
    inicio.setUTCHours(0, 0, 0, 0);
    const fin = new Date(inicio);
    fin.setUTCDate(fin.getUTCDate() + 1);
    return { $gte: inicio, $lt: fin };
}

async function listar(req, res) {
    try {
        const filtro = {};
        if (req.query.fecha) {
            const rango = rangoDia(req.query.fecha);
            if (!rango) return res.status(400).send({ ok: false, mensaje: 'Fecha inválida' });
            filtro.fecha = rango;
        }
        const ventas = await VentaDiaria.find(filtro).populate('creadoPor', 'nombre apellido correo').sort({ fecha: -1 });
        return res.status(200).send({ ok: true, data: ventas });
    } catch (err) {
        return res.status(500).send({ ok: false, mensaje: 'Error al listar ventas', error: err.message });
    }
}

async function crear(req, res) {
    try {
        const { fecha, valor, descripcion } = req.body;
        if (!fecha || valor === undefined) {
            return res.status(400).send({ ok: false, mensaje: 'Fecha y valor son obligatorios' });
        }
        const dia = new Date(fecha);
        dia.setUTCHours(0, 0, 0, 0);
        const venta = new VentaDiaria({
            fecha: dia,
            valor,
            descripcion,
            creadoPor: req.usuario.id
        });
        await venta.save();
        return res.status(201).send({ ok: true, data: venta });
    } catch (err) {
        return res.status(500).send({ ok: false, mensaje: 'Error al crear venta', error: err.message });
    }
}

async function editar(req, res) {
    try {
        const update = { ...req.body };
        if (update.fecha) {
            const d = new Date(update.fecha);
            d.setUTCHours(0, 0, 0, 0);
            update.fecha = d;
        }
        const venta = await VentaDiaria.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
        if (!venta) return res.status(404).send({ ok: false, mensaje: 'Venta no encontrada' });
        return res.status(200).send({ ok: true, data: venta });
    } catch (err) {
        return res.status(500).send({ ok: false, mensaje: 'Error al editar venta', error: err.message });
    }
}

async function eliminar(req, res) {
    try {
        const venta = await VentaDiaria.findByIdAndDelete(req.params.id);
        if (!venta) return res.status(404).send({ ok: false, mensaje: 'Venta no encontrada' });
        return res.status(200).send({ ok: true, data: venta });
    } catch (err) {
        return res.status(500).send({ ok: false, mensaje: 'Error al eliminar venta', error: err.message });
    }
}

module.exports = { listar, crear, editar, eliminar };
