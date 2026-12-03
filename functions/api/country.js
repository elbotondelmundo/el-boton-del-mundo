
export async function onRequest(context) {

  if (context.request.method !== "POST") {
    return new Response("Método no permitido", {
      status: 405
    });
  }

  const country = context.request.cf?.country || null;

  if (!country || !/^[A-Z]{2}$/.test(country) || country === "XX") {
    return Response.json({
      success: false,
      message: "No se pudo detectar el país"
    });
  }

  const SUPABASE_URL =
    "https://xrzieypcxrjmcecpudik.supabase.co";

  const SUPABASE_KEY =
    "sb_publishable_zLdp9mnVh_UaIY1QKl6HLw_UbFLL6zV";

  try {

    const headers = {
      "Content-Type": "application/json",
      "apikey": SUPABASE_KEY,
      "Authorization": `Bearer ${SUPABASE_KEY}`
    };

    // Actualizar el contador acumulado del país
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/rpc/increment_country`,
      {
        method: "POST",
        headers,
        body: JSON.stringify({
          p_country_code: country
        })
      }
    );

    if (!response.ok) {
      throw new Error(
        "Error actualizando país: " + await response.text()
      );
    }

    const total = await response.json();

    // Guardar esta pulsación en el historial
    const historyResponse = await fetch(
      `${SUPABASE_URL}/rest/v1/rpc/record_pulse`,
      {
        method: "POST",
        headers,
        body: JSON.stringify({
          p_country_code: country
        })
      }
    );

    if (!historyResponse.ok) {
      console.error(
        "Error guardando historial:",
        await historyResponse.text()
      );
    }

    return Response.json({
      success: true,
      country,
      total,
      historySaved: historyResponse.ok
    });

  } catch (error) {

    console.error("Error registrando país:", error);

    return Response.json({
      success: false,
      message: String(error.message || error)
    }, {
      status: 500
    });

  }
}
