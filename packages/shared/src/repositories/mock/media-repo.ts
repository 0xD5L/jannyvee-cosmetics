import { generateId } from "../../formatters/slug";
import { RepositoryError } from "../../types/common";
import type { ProductImage } from "../../types/product";
import { validateImageFile } from "../../validation/schemas";
import type { MediaRepository } from "../interfaces";

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new RepositoryError("UNKNOWN", "Unable to read image preview."));
      }
    };
    reader.onerror = () => {
      reject(new RepositoryError("UNKNOWN", "Unable to read image preview."));
    };
    reader.readAsDataURL(file);
  });
}

export function createMockMediaRepository(): MediaRepository {
  return {
    async uploadProductImage(file: File, _productId: string): Promise<ProductImage> {
      validateImageFile(file);
      const dataUrl = await fileToDataUrl(file);
      return {
        id: generateId("img"),
        url: dataUrl,
        alt: file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "),
      };
    },

    async deleteProductImage(_image: ProductImage): Promise<void> {
      // Mock mode stores inline data URLs inside the product document; no remote object to delete.
    },
  };
}
