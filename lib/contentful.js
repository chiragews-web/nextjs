import { createClient } from "contentful";

const space = process.env.CONTENTFUL_SPACE_ID || process.env.REACT_APP_CONTENTFUL_SPACE_ID;
const accessToken =
  process.env.CONTENTFUL_ACCESS_TOKEN ||
  process.env.REACT_APP_CONTENTFUL_ACCESS_TOKEN;

const environment = process.env.CONTENTFUL_ENVIRONMENT || "Primary";

if (!space || !accessToken) {
  console.warn(
    "Contentful env vars missing. Set CONTENTFUL_SPACE_ID and CONTENTFUL_ACCESS_TOKEN."
  );
}

const client = createClient({
  space,
  accessToken,
  environment,
});

const toPlain = (data) => JSON.parse(JSON.stringify(data));

export async function getHome() {
  try {
    const entries = await client.getEntries({
      content_type: "homePage",
      include: 2,
    });
    return toPlain(entries);
  } catch (err) {
    console.error("Error fetching Home:", err);
    return [];
  }
}

export async function getAbout() {
  try {
    const entries = await client.getEntries({
      content_type: "aboutPage",
      select: "fields",
    });
    return toPlain(entries);
  } catch (err) {
    console.error("Error fetching About:", err);
    return [];
  }
}

export async function getContact() {
  try {
    const entries = await client.getEntries({
      content_type: "contactPage",
      select: "fields",
    });
    return toPlain(entries);
  } catch (err) {
    console.error("Error fetching Contact:", err);
    return [];
  }
}

export async function getServiceDetail(slug) {
  try {
    const entries = await client.getEntries({
      content_type: "serviceDetail",
      "fields.slug": slug,
      select: "fields",
    });
    return toPlain(entries.items);
  } catch (err) {
    console.error("Error fetching ServiceDetail:", err);
    return [];
  }
}

export async function getIndustriesServe() {
  try {
    const entries = await client.getEntries({
      content_type: "industriesWeServe",
      select: "fields",
    });
    return toPlain(entries);
  } catch (err) {
    console.error("Error fetching IndustriesWeServe:", err);
    return { items: [] };
  }
}
