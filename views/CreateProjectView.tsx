import React, { useState } from "react";

interface CreateProjectViewProps {
  onBack: () => void;
  onDeploy: () => void;
  mode?: "new" | "import";
}

const CreateProjectView: React.FC<CreateProjectViewProps> = ({
  onBack,
  onDeploy,
  mode: initialMode = "new",
}) => {
  const [activeTab, setActiveTab] = useState<"new" | "import">(initialMode);

  // Update tab when mode prop changes
  React.useEffect(() => {
    setActiveTab(initialMode);
  }, [initialMode]);
  const [selectedRepo, setSelectedRepo] = useState("walrus-dapp-starter");
  const [importUrl, setImportUrl] = useState("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const repos = [
    {
      id: "walrus-dapp-starter",
      name: "walrus-dapp-starter",
      description:
        "Official Sui/Walrus starter template with pre-configured Move contracts and React frontend.",
      lang: "TypeScript",
      langIcon: "code",
      langColor: "text-blue-400",
      updated: "2h ago",
    },
    {
      id: "sui-nft-marketplace",
      name: "sui-nft-marketplace",
      description:
        "A high-performance NFT exchange built on Sui using Walrus for decentralized asset storage.",
      lang: "Next.js",
      langIcon: "javascript",
      langColor: "text-orange-400",
      updated: "1d ago",
    },
    {
      id: "walrus-docs",
      name: "walrus-docs",
      description:
        "The technical documentation and guides for the Walrus storage network.",
      lang: "Markdown",
      langIcon: "article",
      langColor: "text-green-400",
      updated: "3d ago",
    },
    {
      id: "sui-move-contracts",
      name: "sui-move-contracts",
      description:
        "Collection of audited Move smart contracts for DeFi protocols on Sui.",
      lang: "Move",
      langIcon: "settings_ethernet",
      langColor: "text-purple-400",
      updated: "5d ago",
    },
  ];

  return (
    <div className="max-w-[1280px] mx-auto w-full animate-in fade-in duration-500">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 mb-6">
        <button
          onClick={onBack}
          className="text-slate-500 dark:text-[#7A7F85] hover:text-primary text-sm font-medium transition-colors"
        >
          Projects
        </button>
        <span className="material-symbols-outlined text-slate-400 text-sm font-bold">
          chevron_right
        </span>
        <span className="text-slate-900 dark:text-white text-sm font-semibold">
          Create Project
        </span>
      </div>

      {/* Page Heading - Project Creation Wizard - Tour Target */}
      <div
        id="project-creation-wizard"
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6"
      >
        <div className="max-w-2xl">
          <h1 className="text-slate-900 dark:text-white text-4xl font-black leading-tight tracking-tight mb-3">
            Connect Your Repository
          </h1>
          <p className="text-slate-600 dark:text-[#7A7F85] text-lg font-normal leading-relaxed">
            Create a new project or import an existing one. Deploy to Walrus
            network with AI-powered configuration detection.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-slate-100 dark:bg-[#25282c] p-2 rounded-xl border border-slate-200 dark:border-[#32363b]">
          <div className="size-8 bg-slate-900 rounded-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-xl">
              account_tree
            </span>
          </div>
          <select className="bg-transparent border-none text-sm font-bold focus:ring-0 cursor-pointer pr-10 text-white">
            <option className="bg-background-dark">sui-foundation</option>
            <option className="bg-background-dark">personal-projects</option>
          </select>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 border-b border-slate-200 dark:border-[#32363b]">
        <button
          onClick={() => setActiveTab("new")}
          className={`px-6 py-3 font-bold text-sm transition-all relative ${
            activeTab === "new"
              ? "text-primary border-b-2 border-primary"
              : "text-slate-500 dark:text-[#7A7F85] hover:text-slate-300"
          }`}
        >
          <span className="flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">add</span>
            New Project
          </span>
        </button>
        <button
          onClick={() => setActiveTab("import")}
          className={`px-6 py-3 font-bold text-sm transition-all relative ${
            activeTab === "import"
              ? "text-primary border-b-2 border-primary"
              : "text-slate-500 dark:text-[#7A7F85] hover:text-slate-300"
          }`}
        >
          <span className="flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">upload</span>
            Import Project
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Repository List Column (Left) */}
        <div className="lg:col-span-7 space-y-4">
          {activeTab === "import" ? (
            /* Import Mode - Simple URL Input */
            <div className="space-y-6">
              <div className="bg-white dark:bg-[#25282c] border border-slate-200 dark:border-[#32363b] rounded-xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="size-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-2xl">
                      upload
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      Import from GitHub
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-[#7A7F85]">
                      Paste a repository URL to import
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#7A7F85] mb-2">
                      Repository URL
                    </label>
                    <div className="flex gap-3">
                      {/* Project Name Input - Tour Target */}
                      <input
                        id="project-name-input"
                        className="flex-1 bg-slate-100 dark:bg-[#1c1e22] border border-slate-200 dark:border-[#32363b] rounded-lg py-4 px-4 text-base font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-slate-400"
                        placeholder="https://github.com/username/repository"
                        type="text"
                        value={importUrl}
                        onChange={(e) => setImportUrl(e.target.value)}
                      />
                      <button
                        onClick={() => {
                          if (importUrl) {
                            // Handle import logic here
                            console.log("Importing:", importUrl);
                            setSelectedRepo("imported-repo");
                          }
                        }}
                        className="bg-primary text-white px-8 py-4 rounded-lg font-bold hover:opacity-90 transition-all flex items-center gap-2"
                      >
                        <span className="material-symbols-outlined">check</span>
                        Import
                      </button>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-[#32363b]">
                    <p className="text-xs text-slate-500 dark:text-[#7A7F85] mb-3">
                      Supported formats:
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="material-symbols-outlined text-sm text-primary">
                          check_circle
                        </span>
                        <code className="bg-slate-100 dark:bg-[#1c1e22] px-2 py-1 rounded">
                          github.com/owner/repo
                        </code>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="material-symbols-outlined text-sm text-primary">
                          check_circle
                        </span>
                        <code className="bg-slate-100 dark:bg-[#1c1e22] px-2 py-1 rounded">
                          github.com/owner/repo/tree/branch
                        </code>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-[#25282c] border border-slate-200 dark:border-[#32363b] rounded-xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="size-12 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                    <span className="material-symbols-outlined text-2xl">
                      folder_zip
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      Upload ZIP File
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-[#7A7F85]">
                      Upload a project archive (ZIP format)
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#7A7F85] mb-2">
                      Project Archive
                    </label>
                    <div className="relative">
                      <input
                        type="file"
                        accept=".zip"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            if (
                              file.type === "application/zip" ||
                              file.name.endsWith(".zip")
                            ) {
                              setUploadedFile(file);
                            } else {
                              alert("Please upload a ZIP file");
                            }
                          }
                        }}
                        className="hidden"
                        id="zip-upload"
                      />
                      <label
                        htmlFor="zip-upload"
                        className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-300 dark:border-[#32363b] rounded-lg cursor-pointer hover:border-primary hover:bg-primary/5 transition-all"
                      >
                        {uploadedFile ? (
                          <div className="flex flex-col items-center gap-2">
                            <span className="material-symbols-outlined text-primary text-4xl">
                              check_circle
                            </span>
                            <span className="text-sm font-semibold text-slate-900 dark:text-white">
                              {uploadedFile.name}
                            </span>
                            <span className="text-xs text-slate-500">
                              {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                            </span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setUploadedFile(null);
                                const input = document.getElementById(
                                  "zip-upload",
                                ) as HTMLInputElement;
                                if (input) input.value = "";
                              }}
                              className="text-xs text-red-500 hover:text-red-600 mt-2"
                            >
                              Remove
                            </button>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center gap-2">
                            <span className="material-symbols-outlined text-slate-400 text-4xl">
                              cloud_upload
                            </span>
                            <span className="text-sm font-semibold text-slate-600 dark:text-[#7A7F85]">
                              Click to upload ZIP file
                            </span>
                            <span className="text-xs text-slate-500">
                              or drag and drop
                            </span>
                          </div>
                        )}
                      </label>
                    </div>
                    {uploadedFile && (
                      <button
                        onClick={async () => {
                          if (!uploadedFile) return;

                          setIsUploading(true);
                          try {
                            const formData = new FormData();
                            formData.append("file", uploadedFile);

                            // Get auth token from localStorage
                            const token = localStorage.getItem("accessToken");
                            if (!token) {
                              alert("Please login first");
                              setIsUploading(false);
                              return;
                            }

                            // Get API URL from env or use default
                            const apiUrl =
                              (import.meta as any).env?.VITE_API_URL ||
                              "http://localhost:3001/api";

                            const response = await fetch(
                              `${apiUrl}/projects/upload-zip`,
                              {
                                method: "POST",
                                body: formData,
                                headers: {
                                  Authorization: `Bearer ${token}`,
                                },
                              },
                            );

                            if (!response.ok) {
                              const error = await response.json();
                              throw new Error(error.message || "Upload failed");
                            }

                            const project = await response.json();
                            console.log("Project created:", project);

                            // Navigate to success page
                            onDeploy();
                          } catch (error: any) {
                            console.error("Upload error:", error);
                            alert(`Upload failed: ${error.message}`);
                          } finally {
                            setIsUploading(false);
                          }
                        }}
                        disabled={isUploading}
                        className="mt-4 w-full bg-primary text-white px-6 py-3 rounded-lg font-bold hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isUploading ? (
                          <>
                            <span className="material-symbols-outlined animate-spin">
                              sync
                            </span>
                            Uploading...
                          </>
                        ) : (
                          <>
                            <span className="material-symbols-outlined">
                              upload
                            </span>
                            Upload & Extract
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-[#32363b]">
                    <p className="text-xs text-slate-500 dark:text-[#7A7F85] mb-2">
                      Supported formats:
                    </p>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="material-symbols-outlined text-sm text-primary">
                        check_circle
                      </span>
                      <code className="bg-slate-100 dark:bg-[#1c1e22] px-2 py-1 rounded">
                        .zip
                      </code>
                      <span className="text-slate-500">Max size: 100MB</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 dark:bg-[#1c1e22] border border-slate-200 dark:border-[#32363b] rounded-xl p-6">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-xl">
                    info
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                      Import existing project
                    </p>
                    <p className="text-xs text-slate-500 dark:text-[#7A7F85] leading-relaxed">
                      Import from GitHub URL or upload a ZIP archive. The
                      project will be connected to your ClickWal account and
                      ready to deploy.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* New Project Mode - Repository List */
            <>
              <div className="sticky top-20 z-10 bg-background-dark/80 backdrop-blur-md pb-4">
                <div className="flex w-full items-center rounded-xl bg-white dark:bg-[#25282c] border border-slate-200 dark:border-[#32363b] focus-within:border-primary transition-all shadow-sm">
                  <div className="text-slate-400 dark:text-[#7A7F85] flex items-center justify-center pl-4">
                    <span className="material-symbols-outlined">search</span>
                  </div>
                  <input
                    className="w-full border-none bg-transparent focus:ring-0 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#7A7F85] py-4 px-4 text-base font-medium"
                    placeholder="Search repositories..."
                  />
                  <div className="pr-4 hidden sm:block">
                    <kbd className="bg-slate-100 dark:bg-[#32363b] text-slate-500 px-2 py-1 rounded text-[10px] font-bold">
                      CMD + K
                    </kbd>
                  </div>
                </div>
              </div>

              <div className="space-y-3 custom-scrollbar overflow-y-auto max-h-[600px] pr-2">
                {repos.map((repo) => (
                  <div
                    key={repo.id}
                    onClick={() => setSelectedRepo(repo.id)}
                    className={`group relative bg-white dark:bg-[#25282c] border-2 rounded-xl p-5 transition-all cursor-pointer ${selectedRepo === repo.id ? "border-primary shadow-lg shadow-primary/5" : "border-slate-200 dark:border-[#32363b] hover:border-slate-400 dark:hover:border-slate-600"}`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-3">
                        <span
                          className={`material-symbols-outlined ${selectedRepo === repo.id ? "text-primary" : "text-slate-400 group-hover:text-primary"} transition-colors`}
                        >
                          {repo.id === "walrus-dapp-starter"
                            ? "terminal"
                            : repo.langIcon}
                        </span>
                        <h3 className="text-slate-900 dark:text-white font-bold text-lg">
                          {repo.name}
                        </h3>
                      </div>
                      {selectedRepo === repo.id && (
                        <span className="bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded">
                          Selected
                        </span>
                      )}
                    </div>
                    <p className="text-slate-600 dark:text-[#7A7F85] text-sm mb-4 line-clamp-1">
                      {repo.description}
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-[#32363b] px-3 py-1.5 rounded-lg">
                        <span
                          className={`material-symbols-outlined text-sm ${repo.langColor}`}
                        >
                          {repo.langIcon}
                        </span>
                        <span className="text-xs font-bold text-slate-300">
                          {repo.lang}
                        </span>
                      </div>
                      <span className="text-slate-400 text-xs font-medium">
                        Updated {repo.updated}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full py-4 border-2 border-dashed border-slate-200 dark:border-[#32363b] rounded-xl text-slate-400 dark:text-[#7A7F85] font-bold text-sm hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">sync</span>
                Refresh Repositories
              </button>
            </>
          )}
        </div>

        {/* Build Configuration Column (Right) - AI Assistant Panel - Tour Target */}
        <div id="ai-assistant-panel" className="lg:col-span-5 sticky top-24">
          <div className="bg-white dark:bg-[#25282c] border border-slate-200 dark:border-[#32363b] rounded-xl shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-200 dark:border-[#32363b] bg-slate-50 dark:bg-slate-800/20">
              <div className="flex items-center gap-2 mb-1">
                <span className="material-symbols-outlined text-primary text-xl">
                  auto_awesome
                </span>
                <h2 className="text-slate-900 dark:text-white font-black text-xl">
                  Build Configuration
                </h2>
              </div>
              <p className="text-slate-500 dark:text-[#7A7F85] text-xs">
                AI has detected your project settings.
              </p>
            </div>
            <div className="p-6 space-y-6">
              {/* Framework Selector - Tour Target */}
              <div id="framework-selector" className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#7A7F85]">
                  Framework Preset
                </label>
                <div className="relative">
                  <select className="w-full bg-slate-100 dark:bg-[#1c1e22] border border-slate-200 dark:border-[#32363b] rounded-lg py-3 px-4 text-sm font-semibold text-slate-900 dark:text-white appearance-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all">
                    <option>Next.js</option>
                    <option>React</option>
                    <option>Vite</option>
                    <option>SvelteKit</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-3 text-slate-400 pointer-events-none">
                    unfold_more
                  </span>
                </div>
              </div>
              {/* Deployment Settings - Tour Target */}
              <div id="deployment-settings" className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#7A7F85]">
                    Build Command
                  </label>
                  <span className="text-[10px] text-primary bg-primary/10 px-1.5 py-0.5 rounded font-black">
                    AUTO-DETECTED
                  </span>
                </div>
                <div className="relative">
                  <input
                    className="w-full bg-slate-100 dark:bg-[#1c1e22] border border-slate-200 dark:border-[#32363b] rounded-lg py-3 px-10 text-sm font-mono text-primary focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    type="text"
                    defaultValue="npm run build"
                  />
                  <span className="material-symbols-outlined absolute left-3 top-3 text-slate-400 text-lg">
                    terminal
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#7A7F85]">
                  Output Directory
                </label>
                <div className="relative">
                  <input
                    className="w-full bg-slate-100 dark:bg-[#1c1e22] border border-slate-200 dark:border-[#32363b] rounded-lg py-3 px-10 text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    placeholder=".next"
                    type="text"
                    defaultValue=".next"
                  />
                  <span className="material-symbols-outlined absolute left-3 top-3 text-slate-400 text-lg">
                    folder_open
                  </span>
                </div>
              </div>
              <button className="flex items-center gap-2 text-xs font-bold text-slate-400 dark:text-[#7A7F85] hover:text-white transition-colors">
                <span className="material-symbols-outlined text-sm">
                  settings
                </span>
                ADVANCED SETTINGS
                <span className="material-symbols-outlined text-sm">
                  expand_more
                </span>
              </button>
              <div className="pt-4 border-t border-slate-200 dark:border-[#32363b]">
                <button
                  onClick={onDeploy}
                  className="w-full bg-primary hover:bg-blue-600 text-white font-black py-4 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-3"
                >
                  <span>Deploy to Walrus</span>
                  <span className="material-symbols-outlined">
                    arrow_forward
                  </span>
                </button>
                <p className="text-center text-[10px] text-slate-500 dark:text-[#7A7F85] mt-4">
                  By deploying, you agree to our Terms of Service and Walrus
                  Protocol usage guidelines.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between px-4 py-3 bg-slate-100 dark:bg-[#25282c]/50 rounded-xl border border-slate-200 dark:border-[#32363b]">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-green-500 text-sm">
                check_circle
              </span>
              <span className="text-xs text-slate-600 dark:text-[#DCE0E2]">
                Logged in as <strong className="text-primary">@dev-user</strong>
              </span>
            </div>
            <button className="text-[10px] font-bold uppercase text-slate-400 dark:text-[#7A7F85] hover:text-white">
              Switch Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateProjectView;
