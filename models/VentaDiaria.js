'use strict';

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const VentaDiariaSchema = new Schema({
    fecha: { type: Date, required: true },
    valor: { type: Number, required: true, min: 0 },
    descripcion: { type: String },
    creadoPor: { type: Schema.Types.ObjectId, ref: 'Usuario', required: true },
    creadoEn: { type: Date, default: Date.now }
});

module.exports = mongoose.model('VentaDiaria', VentaDiariaSchema);
