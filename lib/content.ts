import type { SiteContent } from "../app/data/types";
import { openPortfolioDatabase } from "./mongodb";
import { cleanSiteContent, copyDefaultContent } from "./normalize-site";

type StoredSite = SiteContent & { _id: string };

const siteCollectionName = "site";
const siteDocumentId = "content";

export async function loadSiteContent(): Promise<SiteContent> {
  try {
    const database = await openPortfolioDatabase();
    if (!database) return copyDefaultContent();

    const siteDocuments = database.collection<StoredSite>(siteCollectionName);
    const savedDocument = await siteDocuments.findOne({ _id: siteDocumentId });

    if (!savedDocument) {
      const seededContent = copyDefaultContent();
      await siteDocuments.insertOne({
        _id: siteDocumentId,
        ...seededContent,
      });
      return seededContent;
    }

    return cleanSiteContent(savedDocument);
  } catch (error) {
    console.error("Could not read portfolio content from MongoDB.", error);
    return copyDefaultContent();
  }
}

export async function saveSiteContent(input: SiteContent) {
  const database = await openPortfolioDatabase();
  if (!database) throw new Error("MONGODB_URI is not set.");

  const content = cleanSiteContent(input);
  await database.collection<StoredSite>(siteCollectionName).updateOne(
    { _id: siteDocumentId },
    { $set: content },
    { upsert: true },
  );
  return content;
}
