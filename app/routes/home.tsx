import { useMetaplex } from "~/hooks/use-metaplex";
import type { Route } from "./+types/home";
import { MainLayout } from "~/components/layout/main-layout";
import { useNotification } from "~/providers/notification-provider";
import React, { useCallback, useRef, useState } from "react";
import { formatFileSize } from "~/lib/utils/format";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Metaplex Uploader" },
    {
      name: "description",
      content: "Upload your file as on-chain data on solana",
    },
  ];
}

export default function Home() {
  const notify = useNotification();
  const { isLoading, uploadFile } = useMetaplex();

  const [file, setFile] = useState<File | null>(null);
  const [uploadResult, setUploadResult] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [copied, setCopied] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFile = e.target.files?.[0];
      if (selectedFile) {
        setFile(selectedFile);
        setUploadResult(null);
        notify.showInfo(`File selected: ${selectedFile.name}`);
      }
    },
    [notify]
  );

  const handleDragOver = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      if (!isLoading) {
        setIsDragOver(true);
      }
    },
    [isLoading]
  );

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragOver(false);

      if (isLoading) return;

      const droppedFile = e.dataTransfer.files?.[0];
      if (droppedFile) {
        setFile(droppedFile);
        setUploadResult(null);
        notify.showInfo(`File dropped: ${droppedFile.name}`);
      }
    },
    [isLoading, notify]
  );

  const handleAreaClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      console.log("Area clicked");
      e.preventDefault();
      e.stopPropagation();
      if (!isLoading && fileInputRef.current) {
        fileInputRef.current.click();
      }
    },
    [isLoading]
  );

  const handleBrowseClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      console.log("Browse button clicked");
      e.preventDefault();
      e.stopPropagation();
      if (!isLoading && fileInputRef.current) {
        fileInputRef.current.click();
      }
    },
    [isLoading]
  );

  const handleFileRemove = useCallback(() => {
    setFile(null);
    setUploadResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, []);

  const handleSubmit = async () => {
    if (!file || isLoading) return;

    try {
      const result = await uploadFile(file!);

      if (result) {
        setUploadResult(result);
      }
    } catch (_) {}
  };

  const handleCopyUrl = async () => {
    if (!uploadResult) return;

    try {
      await navigator.clipboard.writeText(uploadResult);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      notify.showError("Failed to copy");
    }
  };

  const handleNewUpload = useCallback(() => {
    setFile(null);
    setUploadResult(null);
    setCopied(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, []);

  return (
    <MainLayout>
      <div className="min-h-[calc(100vh-200px)] bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 p-5">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <header className="text-center mb-10 text-white">
            <h1 className="text-4xl font-bold mb-2 drop-shadow-lg">
              🚀 Metaplex Uploader
            </h1>
            <p className="text-lg opacity-90">
              Upload file Anda ke jaringan Solana dengan mudah
            </p>
          </header>

          {/* Main Content */}
          <main className="flex flex-col gap-5">
            {/* Upload Success Result */}
            {uploadResult && (
              <div className="bg-white rounded-3xl p-10 shadow-2xl text-center">
                <div className="flex flex-col items-center gap-5">
                  <div className="text-6xl mb-2">✅</div>
                  <h3 className="text-3xl font-bold text-green-500 mb-5">
                    Upload Berhasil!
                  </h3>

                  <div className="w-full max-w-lg text-left">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center py-2 border-b border-gray-200">
                        <label className="font-semibold text-gray-800 min-w-[120px]">
                          File:
                        </label>
                        <span className="text-gray-700 break-all">
                          {file?.name}
                        </span>
                      </div>

                      <div className="flex justify-between items-center py-2 border-b border-gray-200">
                        <label className="font-semibold text-gray-800 min-w-[120px]">
                          URI:
                        </label>
                        <a
                          href={uploadResult}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-500 hover:underline break-all text-sm"
                        >
                          {uploadResult}
                        </a>
                      </div>

                      <div className="flex justify-between items-center py-2">
                        <label className="font-semibold text-gray-800 min-w-[120px]">
                          Ukuran File:
                        </label>
                        <span className="text-gray-700">
                          {file ? formatFileSize(file.size) : ""}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 mt-6">
                    <button
                      onClick={handleCopyUrl}
                      className="px-8 py-3 bg-blue-500 text-white rounded-3xl font-semibold
                               hover:bg-blue-600 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/40
                               transition-all duration-300"
                    >
                      {copied ? "✅ Copied!" : "📋 Copy URI"}
                    </button>

                    <button
                      onClick={handleNewUpload}
                      className="px-8 py-3 bg-green-500 text-white rounded-3xl font-semibold
                               hover:bg-green-600 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-green-500/40
                               transition-all duration-300"
                    >
                      🔄 Upload Baru
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Upload Form */}
            {!uploadResult && (
              <div className="bg-white rounded-3xl p-10 shadow-2xl text-center">
                {/* Upload Area */}
                <div
                  onClick={handleAreaClick}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`
                    border-3 border-dashed rounded-2xl p-16 transition-all duration-300 cursor-pointer
                    ${
                      isDragOver
                        ? "border-blue-500 bg-blue-50 scale-105"
                        : isLoading
                          ? "border-gray-300 bg-gray-50 cursor-not-allowed"
                          : "border-gray-300 bg-gray-50 hover:border-blue-500 hover:bg-blue-50"
                    }
                  `}
                >
                  <div className="flex flex-col items-center gap-4">
                    <div className="text-6xl mb-2">📁</div>
                    <h3 className="text-2xl font-medium text-gray-800 mb-1">
                      Drag & Drop file di sini
                    </h3>
                    <p className="text-gray-600 mb-4">atau</p>
                    <button
                      type="button"
                      onClick={handleBrowseClick}
                      disabled={isLoading}
                      className={`
                        px-8 py-3 rounded-3xl text-base font-semibold transition-all duration-300
                        ${
                          isLoading
                            ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                            : "bg-blue-500 text-white hover:bg-blue-600 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/40"
                        }
                      `}
                    >
                      Pilih File
                    </button>
                  </div>
                </div>

                {/* Hidden File Input */}
                <input
                  ref={fileInputRef}
                  type="file"
                  onChange={handleFileChange}
                  className="hidden"
                  disabled={isLoading}
                  accept="*/*"
                />

                {/* Debug Info */}
                <div className="mt-4 text-xs text-gray-500">
                  Debug: {file ? `Selected: ${file.name}` : "No file selected"}{" "}
                  | Loading: {isLoading ? "Yes" : "No"}
                </div>

                {/* File Info */}
                {file && (
                  <div className="bg-gray-50 rounded-xl p-4 mt-5 flex justify-between items-center border border-gray-200">
                    <div className="flex flex-col gap-1 text-left">
                      <span className="font-semibold text-gray-800">
                        {file.name}
                      </span>
                      <span className="text-gray-600 text-sm">
                        {formatFileSize(file.size)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleFileRemove}
                      disabled={isLoading}
                      className={`
                        w-8 h-8 rounded-full flex items-center justify-center text-white font-bold
                        transition-all duration-300
                        ${
                          isLoading
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-red-500 hover:bg-red-600 hover:scale-110"
                        }
                      `}
                    >
                      ✕
                    </button>
                  </div>
                )}

                {/* Upload Button */}
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={!file || isLoading}
                    className={`
                      min-w-[200px] px-10 py-4 rounded-3xl text-lg font-semibold
                      transition-all duration-300 ease-in-out
                      ${
                        !file || isLoading
                          ? "bg-gray-400 cursor-not-allowed text-gray-600"
                          : "bg-green-500 hover:bg-green-600 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-green-500/40 text-white"
                      }
                    `}
                  >
                    {isLoading ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="animate-spin">⏳</span> Uploading...
                      </span>
                    ) : (
                      "Upload ke Solana"
                    )}
                  </button>
                </div>
              </div>
            )}
          </main>

          {/* Footer */}
          <footer className="text-center mt-10 text-white opacity-80">
            <p>
              Powered by{" "}
              <a
                href="https://developers.metaplex.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:underline"
              >
                Metaplex
              </a>
              {" & "}
              <a
                href="https://irys.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:underline"
              >
                Irys
              </a>
            </p>
          </footer>
        </div>
      </div>
    </MainLayout>
  );
}
