exports.handler = async (event) => {
  const clave = process.env.OPENAQ_API_KEY;
  const pais = event.queryStringParameters.pais;

  const respuesta = await fetch(
    `https://api.openaq.org/v3/locations?countries_id=${pais}&limit=1000`,
    { headers: { "X-API-Key": clave } }
  );

  const datos = await respuesta.json();

  return {
    statusCode: respuesta.status,
    body: JSON.stringify(datos)
  };
};
