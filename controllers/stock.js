'use strict';

const Stock = require('../models/Stock');

async function listar(req, res) {
    try {
        const filtro = {};
        if (req.query.preparacion) filtro.preparacion = req.query.preparacion;
        const registros = await Stock.find(filtro)
            .populate('preparacion')
            .populate('creadoPor', 'nombre apellido correo')
            .sort({ fecha: -1 });
        return res.status(200).send({ ok: true, data: registros });
    } catch (err) {
        return res.status(500).send({ ok: false, mensaje: 'Error al listar stock', error: err.message });
    }
}

async function detalle(req, res) {
    try {
        const reg = await Stock.findById(req.params.id)
            .populate('preparacion')
            .populate('creadoPor', 'nombre apellido correo');
        if (!reg) return res.status(404).send({ ok: false, mensaje: 'Registro no encontrado' });
        return res.status(200).send({ ok: true, data: reg });
    } catch (err) {
        return res.status(500).send({ ok: false, mensaje: 'Error al obtener registro', error: err.message });
    }
}

async function crear(req, res) {
    try {
        const { fecha, preparacion, unidades_creadas, observaciones } = req.body;
        if (!fecha || !preparacion || unidades_creadas === undefined) {
            return res.status(400).send({ ok: false, mensaje: 'fecha, preparacion y unidades_creadas son obligatorios' });
        }
        const dia = new Date(fecha);
        dia.setUTCHours(0, 0, 0, 0);
        const reg = new Stock({
            fecha: dia,
            preparacion,
            unidades_creadas,
            observaciones,
            creadoPor: req.usuario.id
        });
        await reg.save();
        return res.status(201).send({ ok: true, data: reg });
    } catch (err) {
        return res.status(500).send({ ok: false, mensaje: 'Error al crear registro', error: err.message });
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
        const reg = await Stock.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
        if (!reg) return res.status(404).send({ ok: false, mensaje: 'Registro no encontrado' });
        return res.status(200).send({ ok: true, data: reg });
    } catch (err) {
        return res.status(500).send({ ok: false, mensaje: 'Error al editar registro', error: err.message });
    }
}

async function eliminar(req, res) {
    try {
        const reg = await Stock.findByIdAndDelete(req.params.id);
        if (!reg) return res.status(404).send({ ok: false, mensaje: 'Registro no encontrado' });
        return res.status(200).send({ ok: true, data: reg });
    } catch (err) {
        return res.status(500).send({ ok: false, mensaje: 'Error al eliminar registro', error: err.message });
    }
}

module.exports = { listar, detalle, crear, editar, eliminar };
