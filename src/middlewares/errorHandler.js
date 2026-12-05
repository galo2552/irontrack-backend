export function errorHandler(error, req, res, next) {
  console.error(error);

  if (error.code === "P2002") {
    return res.status(409).json({
      message: "Ya existe un registro con ese valor único",
    });
  }

  if (error.code === "P2025") {
    return res.status(404).json({
      message: "Registro no encontrado",
    });
  }

  res.status(error.status || 500).json({
    message: error.message || "Error interno del servidor",
  });
}