exports.handler = async (event) => {
  const clave = process.env.OPENAQ_API_KEY;
  const estacion = event.queryStringParameters.estacion;

  const respuesta = await fetch(
    `https://api.openaq.org/v3/locations/${estacion}/sensors`,
    { headers: { "X-API-Key": clave } }
  );

  const datos = await respuesta.json();

  return {
    statusCode: respuesta.status,
    body: JSON.stringify(datos)
  };
};
