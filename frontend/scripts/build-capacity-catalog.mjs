import { copyFileSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import products from "../src/data/products.js";

const frontendDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDir = path.join(frontendDir, "public", "catalog");
const imageRoot = path.join(frontendDir, "public", "images");
const slugify = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
for (const product of products) {
  for (const capacity of product.capacities) {
    const capacitySlug = slugify(capacity.name);
    const capacityDir = path.join(outputDir, product.slug, capacitySlug);
    const imageDir = path.join(capacityDir, "images");
    mkdirSync(imageDir, { recursive: true });
    for (const staleFile of readdirSync(imageDir)) rmSync(path.join(imageDir, staleFile), { recursive: true, force: true });
    const gallery = (product.gallery || [{ src: product.image, alt: product.title }]).map((image) => {
      const fileName = path.basename(image.src);
      copyFileSync(path.join(imageRoot, product.id, fileName), path.join(imageDir, fileName));
      return { src: `/catalog/${product.slug}/${capacitySlug}/images/${fileName}`, alt: image.alt };
    });
    const model = {
      id: product.id, category: product.category, title: product.title, capacity: capacity.name,
      price: capacity.price || "Request a quotation", shortDescription: product.shortDescription,
      details: product.details,
      specifications: [
        ...product.specifications.map(([key, value]) => [key, key.toLowerCase().includes("capacity") ? capacity.name : value]),
        ...(capacity.specifications || []),
      ],
      dimensionNotice: "Estimated dimensions are illustrative planning values only. Confirm final dimensions and ratings with the manufacturer before ordering or installation.",
      components: product.components, imageNote: product.imageNote || null, gallery,
      specificationDocument: `/catalog/${product.slug}/${capacitySlug}/specification.docx`,
    };
    writeFileSync(path.join(capacityDir, "specifications.json"), `${JSON.stringify(model, null, 2)}\n`);
  }
}
console.log(`Created capacity folders and copied all product gallery images under ${outputDir}`);
