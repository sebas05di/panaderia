'use strict';

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const StockSchema = new Schema({
    fecha: { type: Date, required: true },
    preparacion: { type: Schema.Types.ObjectId, ref: 'Preparacion', required: true },
    unidades_creadas: { type: Number, required: true, min: 0 },
    observaciones: { type: String },
    creadoPor: { type: Schema.Types.ObjectId, ref: 'Usuario', required: true },
    creadoEn: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Stock', StockSchema);
