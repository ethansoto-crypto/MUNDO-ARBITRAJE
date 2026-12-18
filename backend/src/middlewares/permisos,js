export function soloAutorOAdmin(Modelo, nombre) {
  return async (req, res, next) => {
    const recurso = await Modelo.findByPk(req.params.id);
    if (!recurso) {
      return res.status(404).json({ error: `No encontramos ${nombre}: no existe o ya se eliminó.` });
    }

    const esAutor = recurso.autorId === req.usuario.id;
    const esAdmin = req.usuario.rol === 'admin';
    if (!esAutor && !esAdmin) {
      return res.status(403).json({
        error: `Solo quien publicó ${nombre} o un administrador puede hacer este cambio.`,
      });
    }

    req.recurso = recurso;
    next();
  };
}

export function soloRol(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.usuario.rol)) {
      return res.status(403).json({ error: 'No tienes permiso para acceder a esta sección.' });
    }
    next();
  };
}