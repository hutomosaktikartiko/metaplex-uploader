import { createGenericFile, type GenericFile } from "@metaplex-foundation/umi";

export const toGenericFile = async (file: File): Promise<GenericFile> => {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);

  return createGenericFile(bytes, file.name, { contentType: file.type });
};
