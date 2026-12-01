exports.handler = async () => {
  const clave = process.env.OPENAQ_API_KEY;

 const respuesta = await fetch("https://api.openaq.org/v3/countries?limit=200", {
    headers: { "X-API-Key": clave }
  });

  const datos = await respuesta.json();

  return {
    statusCode: respuesta.status,
    body: JSON.stringify(datos)
  };
};
