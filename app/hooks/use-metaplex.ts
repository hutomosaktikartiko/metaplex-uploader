import { useCallback, useState } from "react";
import { useNotification } from "~/providers/notification-provider";
import { useWallet } from "./use-wallet";
import { logger } from "~/lib/utils/logger";
import { RPC_ENDPOINT } from "~/lib/utils/constants";
import { irysUploader } from "@metaplex-foundation/umi-uploader-irys";
import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import { walletAdapterIdentity } from "@metaplex-foundation/umi-signer-wallet-adapters";
import { toGenericFile } from "~/lib/metaplex/convert";

export function useMetaplex() {
  const [isLoading, setIsLoading] = useState(false);

  const wallet = useWallet();
  const notify = useNotification();

  const uploadFile = useCallback(
    async (file: File): Promise<string | null> => {
      if (!wallet.isConnected) {
        notify.showError("Wallet Not Connected");
        return null;
      }

      setIsLoading((prev) => (prev ? prev : true));

      try {
        // create umi instance
        const umi = createUmi(RPC_ENDPOINT);

        // set signer
        umi.use(walletAdapterIdentity(wallet));
        umi.use(irysUploader());

        // convert file to generic file
        const genericFile = await toGenericFile(file);

        // upload file
        const [uri] = await umi.uploader.upload([genericFile]);

        notify.showInfo("File URI: ", uri);

        return uri;
      } catch (err) {
        logger.error("Failed to upload", err);
        const error = err instanceof Error ? err.message : "Failed to upload";
        notify.showError("Upload Error", error);

        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [wallet.publicKey, notify]
  );

  return {
    isLoading,
    uploadFile,
  };
}
