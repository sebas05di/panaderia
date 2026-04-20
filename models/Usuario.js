'use strict';

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UsuarioSchema = new Schema({
    nombre: { type: String, required: true },
    apellido: { type: String, required: true },
    correo: { type: String, required: true, unique: true, lowercase: true, trim: true },
    contraseña: { type: String, required: true },
    rol: { type: String, enum: ['admin', 'empleado'], default: 'empleado' },
    creadoEn: { type: Date, default: Date.now }
});

UsuarioSchema.methods.toJSON = function () {
    const obj = this.toObject();
    delete obj.contraseña;
    return obj;
};

module.exports = mongoose.model('Usuario', UsuarioSchema);
