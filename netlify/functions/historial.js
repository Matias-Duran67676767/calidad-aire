exports.handler = async (event) => {
  const clave = process.env.OPENAQ_API_KEY;
  const sensor = event.queryStringParameters.sensor;
  const hasta = new Date();
  const desde = new Date(hasta.getTime() - 7 * 24 * 60 * 60 * 1000);

  const respuesta = await fetch(
    `https://api.openaq.org/v3/sensors/${sensor}/hours?datetime_from=${desde.toISOString()}&datetime_to=${hasta.toISOString()}&limit=200`,
    { headers: { "X-API-Key": clave } }
  );

  const datos = await respuesta.json();

  return {
    statusCode: respuesta.status,
    body: JSON.stringify(datos)
  };
}; 
