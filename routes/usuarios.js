const express = require('express');
const router = express.Router();
const Usuario = require('../models/usuario');

// CREATE - Crear nuevo usuario
router.post('/', async (req, res) => {
  try {
    console.log(' CREANDO USUARIO:', req.body);
    const usuario = new Usuario(req.body);
    const resultado = await usuario.save();
    res.status(201).json({
      success: true,
      data: resultado,
      message: 'Usuario creado exitosamente'
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'El email ya existe'
      });
    }
    res.status(400).json({
      success: false,
      message: 'Error creando usuario',
      error: error.message
    });
  }
});

// READ - Obtener todos los usuarios
router.get('/', async (req, res) => {
  try {
    console.log(' EJECUTANDO CONSULTA: Usuario.find()');
    console.log(' Colección: usuarios');
    
    const usuarios = await Usuario.find();
    
    console.log(` Usuarios encontrados: ${usuarios.length}`);
    if (usuarios.length > 0) {
      console.log(' Primer usuario:', {
        nombre: usuarios[0].nombre,
        email: usuarios[0].email,
        edad: usuarios[0].edad
      });
    }
    
    res.json({
      success: true,
      count: usuarios.length,
      data: usuarios
    });
  } catch (error) {
    console.error(' Error en la consulta:', error);
    res.status(500).json({
      success: false,
      message: 'Error obteniendo usuarios',
      error: error.message
    });
  }
});

// READ - Obtener usuario por ID
router.get('/:id', async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.params.id);
    if (!usuario) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }
    res.json({
      success: true,
      data: usuario
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error obteniendo usuario'
    });
  }
});

// UPDATE - Actualizar usuario
router.put('/:id', async (req, res) => {
  try {
    const usuario = await Usuario.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!usuario) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }
    
    res.json({
      success: true,
      data: usuario,
      message: 'Usuario actualizado exitosamente'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error actualizando usuario'
    });
  }
});

// DELETE - Eliminar usuario
router.delete('/:id', async (req, res) => {
  try {
    const usuario = await Usuario.findByIdAndDelete(req.params.id);
    
    if (!usuario) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }
    
    res.json({
      success: true,
      message: 'Usuario eliminado exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error eliminando usuario'
    });
  }
});

module.exports = router;