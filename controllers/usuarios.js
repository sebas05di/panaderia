'use strict';

/**
 * CREAR PRIMER ADMIN MANUALMENTE:
 * Como no hay registro público, el primer administrador se crea directamente en MongoDB.
 * Desde mongosh o MongoDB Compass, sobre la base 'panaderia', en la colección 'usuarios':
 *
 *   1. Generar el hash de la contraseña (ejecutar en Node.js):
 *        node -e "console.log(require('bcryptjs').hashSync('tu_clave', 10))"
 *   2. Insertar el documento:
 *        db.usuarios.insertOne({
 *          nombre: 'Admin',
 *          apellido: 'Principal',
 *          correo: 'admin@panaderia.com',
 *          contraseña: '<hash_generado>',
 *          rol: 'admin',
 *          creadoEn: new Date()
 *        })
 *   3. Hacer login en POST /api/auth/login para obtener el JWT.
 */

const bcrypt = require('bcryptjs');
const Usuario = require('../models/Usuario');
const { firmarToken } = require('../helpers/auth');

async function login(req, res) {
    try {
        const { correo, contraseña } = req.body;
        if (!correo || !contraseña) {
            return res.status(400).send({ ok: false, mensaje: 'Correo y contraseña son requeridos' });
        }
        const usuario = await Usuario.findOne({ correo: correo.toLowerCase() });
        if (!usuario) {
            return res.status(401).send({ ok: false, mensaje: 'Credenciales inválidas' });
        }
        const valido = await bcrypt.compare(contraseña, usuario.contraseña);
        if (!valido) {
            return res.status(401).send({ ok: false, mensaje: 'Credenciales inválidas' });
        }
        const token = firmarToken(usuario);
        return res.status(200).send({ ok: true, data: { token, usuario } });
    } catch (err) {
        return res.status(500).send({ ok: false, mensaje: 'Error en el servidor', error: err.message });
    }
}

async function crear(req, res) {
    try {
        const { nombre, apellido, correo, contraseña, rol } = req.body;
        if (!nombre || !apellido || !correo || !contraseña) {
            return res.status(400).send({ ok: false, mensaje: 'Faltan campos obligatorios' });
        }
        const existe = await Usuario.findOne({ correo: correo.toLowerCase() });
        if (existe) {
            return res.status(409).send({ ok: false, mensaje: 'El correo ya está registrado' });
        }
        const hash = await bcrypt.hash(contraseña, 10);
        const nuevo = new Usuario({
            nombre,
            apellido,
            correo,
            contraseña: hash,
            rol: rol === 'admin' ? 'admin' : 'empleado'
        });
        await nuevo.save();
        return res.status(201).send({ ok: true, data: nuevo });
    } catch (err) {
        return res.status(500).send({ ok: false, mensaje: 'Error al crear usuario', error: err.message });
    }
}

async function listar(req, res) {
    try {
        const usuarios = await Usuario.find().sort({ creadoEn: -1 });
        return res.status(200).send({ ok: true, data: usuarios });
    } catch (err) {
        return res.status(500).send({ ok: false, mensaje: 'Error al listar usuarios', error: err.message });
    }
}

async function editar(req, res) {
    try {
        const { id } = req.params;
        const actualizacion = { ...req.body };
        if (actualizacion.contraseña) {
            actualizacion.contraseña = await bcrypt.hash(actualizacion.contraseña, 10);
        }
        if (actualizacion.rol && !['admin', 'empleado'].includes(actualizacion.rol)) {
            delete actualizacion.rol;
        }
        const actualizado = await Usuario.findByIdAndUpdate(id, actualizacion, { new: true, runValidators: true });
        if (!actualizado) {
            return res.status(404).send({ ok: false, mensaje: 'Usuario no encontrado' });
        }
        return res.status(200).send({ ok: true, data: actualizado });
    } catch (err) {
        return res.status(500).send({ ok: false, mensaje: 'Error al editar usuario', error: err.message });
    }
}

async function eliminar(req, res) {
    try {
        const { id } = req.params;
        const eliminado = await Usuario.findByIdAndDelete(id);
        if (!eliminado) {
            return res.status(404).send({ ok: false, mensaje: 'Usuario no encontrado' });
        }
        return res.status(200).send({ ok: true, data: eliminado });
    } catch (err) {
        return res.status(500).send({ ok: false, mensaje: 'Error al eliminar usuario', error: err.message });
    }
}

async function perfil(req, res) {
    try {
        const usuario = await Usuario.findById(req.usuario.id);
        if (!usuario) {
            return res.status(404).send({ ok: false, mensaje: 'Usuario no encontrado' });
        }
        return res.status(200).send({ ok: true, data: usuario });
    } catch (err) {
        return res.status(500).send({ ok: false, mensaje: 'Error al obtener perfil', error: err.message });
    }
}

module.exports = { login, crear, listar, editar, eliminar, perfil };
