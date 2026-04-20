'use strict';

const Preparacion = require('../models/Preparacion');

async function listar(req, res) {
    try {
        const preparaciones = await Preparacion.find({ activo: true }).sort({ nombre: 1 });
        return res.status(200).send({ ok: true, data: preparaciones });
    } catch (err) {
        return res.status(500).send({ ok: false, mensaje: 'Error al listar preparaciones', error: err.message });
    }
}

async function detalle(req, res) {
    try {
        const prep = await Preparacion.findById(req.params.id);
        if (!prep) return res.status(404).send({ ok: false, mensaje: 'Preparación no encontrada' });
        return res.status(200).send({ ok: true, data: prep });
    } catch (err) {
        return res.status(500).send({ ok: false, mensaje: 'Error al obtener preparación', error: err.message });
    }
}

async function crear(req, res) {
    try {
        const prep = new Preparacion(req.body);
        await prep.save();
        return res.status(201).send({ ok: true, data: prep });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).send({ ok: false, mensaje: 'Ya existe una preparación con ese nombre' });
        }
        return res.status(500).send({ ok: false, mensaje: 'Error al crear preparación', error: err.message });
    }
}

async function editar(req, res) {
    try {
        const prep = await Preparacion.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!prep) return res.status(404).send({ ok: false, mensaje: 'Preparación no encontrada' });
        return res.status(200).send({ ok: true, data: prep });
    } catch (err) {
        return res.status(500).send({ ok: false, mensaje: 'Error al editar preparación', error: err.message });
    }
}

async function eliminar(req, res) {
    try {
        const prep = await Preparacion.findByIdAndUpdate(req.params.id, { activo: false }, { new: true });
        if (!prep) return res.status(404).send({ ok: false, mensaje: 'Preparación no encontrada' });
        return res.status(200).send({ ok: true, data: prep });
    } catch (err) {
        return res.status(500).send({ ok: false, mensaje: 'Error al eliminar preparación', error: err.message });
    }
}

module.exports = { listar, detalle, crear, editar, eliminar };
