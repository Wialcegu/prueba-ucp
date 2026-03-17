export async function handler(event, context) {
  return {
    statusCode: 200,
    body: JSON.stringify({
      status: "error",
      message: "Prueba: aún no se puede pagar"
    })
  };
}