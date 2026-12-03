export async function onRequest(context) {

  if (context.request.method !== "GET") {
    return new Response("Método no permitido", {
      status: 405
    });
  }

  const SUPABASE_URL =
    "https://xrzieypcxrjmcecpudik.supabase.co";

  const SUPABASE_KEY =
    "sb_publishable_zLdp9mnVh_UaIY1QKl6HLw_UbFLL6zV";

  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/rpc/get_recent_pulses`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": SUPABASE_KEY,
          "Authorization": `Bearer ${SUPABASE_KEY}`
        },
        body: "{}"
      }
    );

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const pulses = await response.json();

    return Response.json({
      success: true,
      pulses
    });

  } catch (error) {
    console.error("Error leyendo historial:", error);

    return Response.json({
      success: false,
      message: String(error.message || error)
    }, {
      status: 500
    });
  }
}
