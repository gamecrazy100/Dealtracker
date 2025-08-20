import fetch from "node-fetch";

export async function handler(event, context) {
  try {
    // Humble Bundle API
    const humbleRes = await fetch("https://www.humblebundle.com/api/v1/bundle/list");
    const humbleData = await humbleRes.json();

    // Fanatical API
    const fanaticalRes = await fetch("https://www.fanatical.com/api/v1/products/bundle?category=game_bundles");
    const fanaticalData = await fanaticalRes.json();

    const deals = [];

    if (humbleData?.results) {
      for (const bundle of humbleData.results) {
        deals.push({
          source: "HumbleBundle",
          title: bundle.human_name || bundle.name,
          description: bundle.short_description || "",
          image: bundle.tile_image || null,
          link: `https://www.humblebundle.com/bundles/${bundle.slug}`,
          expires: bundle.end_date,
          prices: bundle?.tier_price || [],
        });
      }
    }

    if (fanaticalData?.products) {
      for (const bundle of fanaticalData.products) {
        deals.push({
          source: "Fanatical",
          title: bundle.title,
          description: bundle.short_description || "",
          image: bundle.hero_image_url || null,
          link: `https://www.fanatical.com/en/bundle/${bundle.slug}`,
          expires: bundle.end_date,
          prices: bundle.price_summary ? [bundle.price_summary] : [],
        });
      }
    }

    return {
      statusCode: 200,
      body: JSON.stringify(deals),
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message }),
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    };
  }
}
