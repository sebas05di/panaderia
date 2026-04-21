'use strict';

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const env = require('../config/env');
const Usuario = require('../models/Usuario');

const ADMIN = {
    nombre: 'Admin',
    apellido: 'Principal',
    correo: 'admin@panaderia.com',
    contraseña: 'admin1234',
    rol: 'admin'
};

async function seed() {
    await mongoose.connect(env.mongoUri);
    console.log('Conectado a MongoDB');

    const existe = await Usuario.findOne({ correo: ADMIN.correo });
    if (existe) {
        console.log(`El usuario ${ADMIN.correo} ya existe. No se creó ningún duplicado.`);
        await mongoose.disconnect();
        return;
    }

    const hash = await bcrypt.hash(ADMIN.contraseña, 10);
    await Usuario.create({ ...ADMIN, contraseña: hash });

    console.log('Admin creado exitosamente:');
    console.log(`  Correo:     ${ADMIN.correo}`);
    console.log(`  Contraseña: ${ADMIN.contraseña}`);
    console.log('Cambia la contraseña después del primer login.');

    await mongoose.disconnect();
}

seed().catch((err) => {
    console.error('Error en seed:', err.message);
    process.exit(1);
});
