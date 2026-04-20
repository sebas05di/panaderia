'use strict';

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const IngredienteSchema = new Schema({
    nombre: { type: String, required: true },
    cantidad: { type: Number, required: true },
    unidad: { type: String, required: true }
}, { _id: false });

const PreparacionSchema = new Schema({
    nombre: { type: String, required: true, unique: true, trim: true },
    ingredientes: { type: [IngredienteSchema], default: [] },
    utensilios: { type: [String], default: [] },
    tiempo_preparacion: { type: Number, required: true },
    precio_unidad: { type: Number, required: true, min: 0 },
    unidades_por_preparacion: { type: Number, required: true, min: 1 },
    activo: { type: Boolean, default: true },
    creadoEn: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Preparacion', PreparacionSchema);
