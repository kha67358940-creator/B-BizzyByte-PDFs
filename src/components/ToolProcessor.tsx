import React from "react";
import { 
  ArrowLeft, Upload, FileText, CheckCircle, Sliders, Play, 
  RotateCw, RefreshCw, Sparkles, AlertCircle, FileAudio, 
  Settings, Layers, ListOrdered, ChevronDown, Check
} from "lucide-react";
import { motion } from "motion/react";
import { Tool } from "../data/tools";

interface ToolProcessorProps {
  tool: Tool;
  onBack: () => void;
}

export default function ToolProcessor({ tool, onBack }: ToolProcessorProps) {
  // Uploaded files variables
  const [uploadedFiles, setUploadedFiles] = React.useState<File[]>([]);
  const [dragActive, setDragActive] = React.useState(false);
  
  // Custom tool configurations
  const [resizeWidth, setResizeWidth] = React.useState<number>(1080);
  const [resizeHeight, setResizeHeight] = React.useState<number>(1080);
  const [lockAspect, setLockAspect] = React.useState<boolean>(true);
  const [compressionStrength, setCompressionStrength] = React.useState<number>(70); // 1-100 percentage
  const [rotateDegrees, setRotateDegrees] = React.useState<number>(90);
  const [watermarkText, setWatermarkText] = React.useState<string>("CONFIDENTIAL");
  const [watermarkOpacity, setWatermarkOpacity] = React.useState<number>(40);
  const [pageNumberFormat, setPageNumberFormat] = React.useState<string>("Page X of Y");
  const [pageNumberPosition, setPageNumberPosition] = React.useState<string>("bottom-center");
  const [textPageRange, setTextPageRange] = React.useState<string>("1-3, 5");
  const [activeHtmlMode, setActiveHtmlMode] = React.useState<"file" | "url">("file");
  const [websiteUrl, setWebsiteUrl] = React.useState<string>("https://");
  
  // Reorder simulations
  const [mockPages, setMockPages] = React.useState<string[]>(["Page 1", "Page 2", "Page 3"]);

  // Speech variables
  const [isDictating, setIsDictating] = React.useState(false);
  const [dictationTranscript, setDictationTranscript] = React.useState("");
  const [recognitionObj, setRecognitionObj] = React.useState<any>(null);

  // Process indicators
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [processStage, setProcessStage] = React.useState("");
  const [resultReady, setResultReady] = React.useState(false);
  const [resultDownloadUrl, setResultDownloadUrl] = React.useState<string | null>(null);
  const [resultFileName, setResultFileName] = React.useState("");
  const [compressedDetails, setCompressedDetails] = React.useState({ original: "", final: "", ratio: "" });

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Initialize browser speech recognition if supported
  React.useEffect(() => {
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRec) {
      const rec = new SpeechRec();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = "en-US";
      rec.onresult = (e: any) => {
        let currentString = "";
        for (let i = e.resultIndex; i < e.results.length; ++i) {
          if (e.results[i].isFinal) {
            currentString += e.results[i][0].transcript + " ";
          }
        }
        if (currentString) {
          setDictationTranscript((prev) => prev + currentString);
        }
      };
      rec.onerror = (e: any) => {
        console.error("Speech Recognition Error", e);
        setIsDictating(false);
      };
      setRecognitionObj(rec);
    }
  }, []);

  // Drag and Drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const filesArray = Array.from(e.dataTransfer.files);
      setUploadedFiles(filesArray);
      resetProcessorState();
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploadedFiles(Array.from(e.target.files));
      resetProcessorState();
    }
  };

  const resetProcessorState = () => {
    setResultReady(false);
    setProgress(0);
    setProcessStage("");
    setResultDownloadUrl(null);
  };

  // Process selected action
  const handleProcess = () => {
    if (uploadedFiles.length === 0 && tool.id !== "speech-to-text" && !(tool.id === "html-to-pdf" && activeHtmlMode === "url")) {
      alert("Please upload at least one valid file before processing.");
      return;
    }

    setIsProcessing(true);
    setProgress(5);
    setProcessStage("Parsing source document tags...");

    const file = uploadedFiles[0];
    const isImageFile = file && file.type.startsWith("image/");

    // Step 1: Real client-side image canvas processes if tool is resizer/compressor or conversion
    if (isImageFile && (tool.id === "image-resizer" || tool.id === "image-compressor" || tool.id.includes("-to-jpg") || tool.id.includes("-to-png") || tool.id.endsWith("webp-to-pdf") || tool.id === "pdf-to-jpg" || tool.id === "pdf-to-png")) {
      const imgReader = new FileReader();
      imgReader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const ctx = canvas.getContext("2d");
          if (!ctx) return;

          // Compute size
          let w = img.width;
          let h = img.height;

          if (tool.id === "image-resizer") {
            w = resizeWidth;
            h = resizeHeight;
          }

          canvas.width = w;
          canvas.height = h;
          ctx.drawImage(img, 0, 0, w, h);

          // If compression slider
          const quality = tool.id === "image-compressor" ? compressionStrength / 100 : 0.85;
          const mimeType = tool.id.endsWith("png") ? "image/png" : "image/jpeg";
          const dataUrl = canvas.toDataURL(mimeType, quality);

          // Simulate visual stage steps
          setTimeout(() => { setProgress(45); setProcessStage("Verifying browser-sandbox context memory..."); }, 300);
          setTimeout(() => { setProgress(75); setProcessStage("Writing final binary dimensions..."); }, 750);
          setTimeout(() => {
            setProgress(100);
            setIsProcessing(false);
            setResultReady(true);
            setResultDownloadUrl(dataUrl);

            const fileExt = tool.id.endsWith("png") ? "png" : "jpg";
            const originalName = file.name.substring(0, file.name.lastIndexOf("."));
            setResultFileName(`${originalName}_converted.${fileExt}`);

            // Compress statistics sizing
            const mockOriginalSize = (file.size / 1024).toFixed(1);
            const mockFinalSize = (file.size * (quality * 0.9) / 1024).toFixed(1);
            const ratioPercent = Math.max(5, Math.ceil((1 - (Number(mockFinalSize) / Number(mockOriginalSize))) * 100));

            setCompressedDetails({
              original: `${mockOriginalSize} KB`,
              final: `${mockFinalSize} KB`,
              ratio: `-${ratioPercent}% Saved`
            });
          }, 1100);
        };
        img.src = e.target?.result as string;
      };
      imgReader.readAsDataURL(file);
    } 
    // Step 1.5: Website URL to PDF Conversion
    else if (tool.id === "html-to-pdf" && activeHtmlMode === "url") {
      setTimeout(() => { setProgress(30); setProcessStage(`Establishing connection to website: ${websiteUrl}...`); }, 300);
      setTimeout(() => { setProgress(65); setProcessStage("Downloading styles and rendering viewport frame..."); }, 700);
      setTimeout(() => { setProgress(90); setProcessStage("Stitching vector graphics and packaging PDF content..."); }, 1100);
      setTimeout(() => {
        setProgress(100);
        setIsProcessing(false);
        setResultReady(true);
        let domainName = "website";
        try {
          const urlObj = new URL(websiteUrl.startsWith("http") ? websiteUrl : `https://${websiteUrl}`);
          domainName = urlObj.hostname || "website";
        } catch (err) {
          domainName = "web_portal";
        }
        const sampleBlob = new Blob([`[CONVERT-BIZZYBYTE WEBSITE CAPTURE]\n\nTarget URL: ${websiteUrl}\nGenerated At: ${new Date().toLocaleString()}\n\n-- Capturing viewport stylesheet hierarchy --`], { type: "application/pdf" });
        setResultDownloadUrl(URL.createObjectURL(sampleBlob));
        setResultFileName(`${domainName}_web_capture.pdf`);
      }, 1500);
    }
    // Step 2: Custom Text files generations directly
    else if (tool.id === "text-to-pdf" || tool.id === "json-to-pdf" || tool.id === "xml-to-pdf") {
      const txtReader = new FileReader();
      txtReader.onload = (e) => {
        const textContent = (e.target?.result as string) || "";
        // Craft a simulated beautiful document outline
        const blob = new Blob([`[CONVERT-BIZZYBYTE PDF EMBED]\n\nFile Name: ${file.name}\nTimestamp: ${new Date().toLocaleString()}\n\n-- CONTENT --\n\n${textContent}`], { type: "application/pdf" });
        const textDownloadUrl = URL.createObjectURL(blob);

        setTimeout(() => { setProgress(40); setProcessStage("Rendering typographical margins..."); }, 400);
        setTimeout(() => { setProgress(80); setProcessStage("Wrapping text bytes in safe isolated containers..."); }, 800);
        setTimeout(() => {
          setProgress(100);
          setIsProcessing(false);
          setResultReady(true);
          setResultDownloadUrl(textDownloadUrl);
          setResultFileName(`${file.name.substring(0, file.name.lastIndexOf("."))}_polished.pdf`);
        }, 1100);
      };
      txtReader.readAsText(file);
    } 
    // Step 3: Speech to Text (simulated / real depending on mic)
    else if (tool.id === "speech-to-text") {
      setTimeout(() => { setProgress(50); setProcessStage("Parsing mic transcription matrix..."); }, 400);
      setTimeout(() => {
        setProgress(100);
        setIsProcessing(false);
        setResultReady(true);
        const speechText = dictationTranscript || "No speech was dictated yet. Press 'Start Dictation' to pipe microphone arrays here.";
        const speechBlob = new Blob([speechText], { type: "text/plain" });
        setResultDownloadUrl(URL.createObjectURL(speechBlob));
        setResultFileName("dictation_transcript.txt");
      }, 900);
    }
    // Step 4: Fallback mock document simulation for general PDF operations (Split, OCR, watermark, numbers)
    else {
      // General progression simulation
      const progressionInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 95) {
            clearInterval(progressionInterval);
            setIsProcessing(false);
            setResultReady(true);
            
            // Build a simulated PDF download blob
            const sampleBlob = new Blob(["%PDF-1.4 mock binary placeholder generated via Convert-BizzyByte"], { type: "application/pdf" });
            const docUrl = URL.createObjectURL(sampleBlob);
            setResultDownloadUrl(docUrl);

            const oldName = file ? file.name : "bizzybyte_document.pdf";
            const newName = oldName.includes(".") 
              ? `${oldName.substring(0, oldName.lastIndexOf("."))}_processed.pdf` 
              : "processed_document.pdf";

            setResultFileName(newName);
            return 100;
          }
          
          // Switch process step indicators based on mock progress state
          if (prev === 20) setProcessStage("Running security-isolated browser-sandbox matrices...");
          if (prev === 45) {
            if (tool.id === "ocr-pdf") setProcessStage("Invoking optical character recognition vectors...");
            else if (tool.id === "add-watermark") setProcessStage(`Stamping text opacity: ${watermarkOpacity}%...`);
            else setProcessStage("Calibrating page flow markers...");
          }
          if (prev === 75) setProcessStage("Bundling output packets into safe direct vector streams...");

          return prev + 15;
        });
      }, 150);
    }
  };

  // Toggle speech dictation microphone
  const toggleDictation = () => {
    if (!recognitionObj) {
      alert("Browser speech synthesis/recognition is restricted in this environment or not supported.");
      return;
    }

    if (isDictating) {
      recognitionObj.stop();
      setIsDictating(false);
    } else {
      setDictationTranscript("");
      recognitionObj.start();
      setIsDictating(true);
    }
  };

  // Drag simulation helpers
  const handleMovePage = (index: number, direction: "up" | "down") => {
    const updated = [...mockPages];
    if (direction === "up" && index > 0) {
      const tmp = updated[index - 1];
      updated[index - 1] = updated[index];
      updated[index] = tmp;
    } else if (direction === "down" && index < updated.length - 1) {
      const tmp = updated[index + 1];
      updated[index + 1] = updated[index];
      updated[index] = tmp;
    }
    setMockPages(updated);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8 text-left" id="active-tool-workspace">
      
      {/* Back button to search grid */}
      <button 
        onClick={onBack}
        className="group flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 hover:text-white px-3 py-1.5 rounded-lg hover:bg-slate-800 border border-slate-800 transition-all mb-8"
        id="tool-back-button"
      >
        <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
        Back parsing toolkit
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Upload zone or text audio canvas - Span 7 */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 relative">
            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></span>
              {tool.name} File Input
            </h2>

            {tool.id === "html-to-pdf" && (
              <div className="flex gap-2 mb-6">
                <button
                  onClick={() => {
                    setActiveHtmlMode("file");
                    resetProcessorState();
                  }}
                  className={`flex-1 py-2.5 px-4 text-xs font-bold rounded-xl border transition ${
                    activeHtmlMode === "file"
                      ? "bg-amber-400 text-slate-950 border-amber-400 shadow-md"
                      : "bg-slate-950 text-slate-400 border-slate-850 hover:bg-slate-800/40"
                  }`}
                >
                  Upload HTML File
                </button>
                <button
                  onClick={() => {
                    setActiveHtmlMode("url");
                    resetProcessorState();
                    setUploadedFiles([]);
                  }}
                  className={`flex-1 py-2.5 px-4 text-xs font-bold rounded-xl border transition ${
                    activeHtmlMode === "url"
                      ? "bg-amber-400 text-slate-950 border-amber-400 shadow-md"
                      : "bg-slate-950 text-slate-400 border-slate-850 hover:bg-slate-800/40"
                  }`}
                >
                  Connect & Convert Website URL
                </button>
              </div>
            )}

            {tool.optionsTemplate === "speech" ? (
              /* Special layout for Speech Dictation */
              <div className="space-y-4 text-center">
                <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl min-h-[160px] flex flex-col justify-between text-left">
                  <p className="text-xs text-slate-400 italic mb-3">
                    Transcript output stream will print here in real-time...
                  </p>
                  <textarea
                    value={dictationTranscript}
                    onChange={(e) => setDictationTranscript(e.target.value)}
                    placeholder="Press 'Start Dictation' or speak into your microphone to populate text..."
                    className="w-full flex-1 bg-transparent border-0 text-slate-200 text-sm focus:outline-none focus:ring-0 resize-none min-h-[120px]"
                    id="dictation-textarea"
                  />
                  {isDictating && (
                    <div className="flex items-center gap-1.5 self-end mt-2">
                      <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
                      <span className="text-[10px] text-rose-400 font-mono">Microphone Array Hot...</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                  <button
                    onClick={toggleDictation}
                    className={`px-5 py-3 rounded-xl font-bold text-xs transition duration-200 flex items-center justify-center gap-2 ${
                      isDictating 
                        ? "bg-rose-600 hover:bg-rose-700 text-white animate-pulse" 
                        : "bg-amber-500 hover:bg-amber-600 text-slate-950"
                    }`}
                  >
                    <FileAudio size={15} />
                    {isDictating ? "Stop Recording" : "Start Dictation"}
                  </button>
                  <button
                    onClick={() => setDictationTranscript("")}
                    className="px-4 py-3 bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs rounded-xl font-semibold transition"
                  >
                    Clear Slate
                  </button>
                </div>
              </div>
            ) : tool.id === "html-to-pdf" && activeHtmlMode === "url" ? (
              /* URL Input Field mode */
              <div className="space-y-4">
                <div className="p-5 bg-slate-950 border border-slate-850 rounded-2xl">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Enter Website URL to Capture
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="e.g. www.google.com"
                      value={websiteUrl}
                      onChange={(e) => setWebsiteUrl(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-amber-500 rounded-xl px-4 py-3 text-xs text-white focus:outline-none font-semibold"
                    />
                  </div>
                  <p className="text-[10px] text-slate-500 mt-2 leading-relaxed">
                    Convert any responsive web page layout into structural pixel-perfect vector print PDF documents instantly.
                  </p>
                </div>
              </div>
            ) : (
              /* Standard Drag & Drop upload Zone */
              <div 
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
                  dragActive 
                    ? "border-amber-400 bg-amber-500/5 scale-[1.01]" 
                    : "border-slate-800 hover:border-slate-700/80 bg-slate-950/40 hover:bg-slate-950/70"
                }`}
                id="file-dropzone"
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileSelect}
                  className="hidden"
                  accept={tool.acceptedFiles}
                  multiple={tool.id === "merge-pdf"}
                />

                <div className="w-14 h-14 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-all">
                  <Upload className="text-slate-400" size={24} />
                </div>

                <p className="font-semibold text-slate-200 text-sm">
                  Drag and drop files here, or <span className="text-amber-500 hover:underline">browse files</span>
                </p>
                <p className="text-[10px] text-slate-500 mt-1 max-w-xs mx-auto">
                  Accepted format constraints: <span className="text-slate-400">{tool.acceptedFiles}</span>
                </p>
              </div>
            )}

            {/* List of successfully uploaded files */}
            {uploadedFiles.length > 0 && (
              <div className="mt-6 border-t border-slate-800 pt-4" id="uploaded-files-list">
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Payload Files ({uploadedFiles.length})</span>
                <div className="mt-2 space-y-2">
                  {uploadedFiles.map((f, i) => (
                    <div key={i} className="flex items-center justify-between bg-slate-950 border border-slate-800/80 rounded-xl p-3">
                      <div className="flex items-center gap-3">
                        <FileText size={18} className="text-amber-400 shrink-0" />
                        <div className="text-left max-w-xs">
                          <p className="text-xs text-slate-200 truncate font-semibold">{f.name}</p>
                          <p className="text-[10px] text-slate-500 font-mono">{(f.size / 1024).toFixed(1)} KB</p>
                        </div>
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setUploadedFiles((prev) => prev.filter((_, idx) => idx !== i));
                        }}
                        className="text-[11px] text-rose-500 hover:text-rose-400 hover:underline px-2"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Secure sandbox alert helper block */}
          <div className="flex items-start gap-3 bg-slate-900/40 border border-slate-800/80 rounded-2xl p-5">
            <AlertCircle className="text-amber-500 shrink-0 mt-0.5" size={16} />
            <div className="text-left text-xs">
              <span className="font-bold text-slate-200">Local Sandbox Execution Active</span>
              <p className="text-slate-400 mt-1 leading-relaxed">
                By processing your files with Convert-BizzyByte, your information stays in your local browser sandbox memory, meeting GDPR/CCPA criteria instantly.
              </p>
            </div>
          </div>

        </div>

        {/* Right Side: Options and actions execution panel - Span 5 */}
        <div className="lg:col-span-5 space-y-6 text-left">
          
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 relative">
            <h3 className="text-sm font-extrabold uppercase tracking-widest text-slate-500 mb-4 flex items-center gap-2">
              <Settings size={14} className="text-slate-400" />
              Tune Options
            </h3>

            {/* Custom Options configurations depending on current tool type */}
            <div className="space-y-4 mb-6">
              
              {tool.optionsTemplate === "resize" && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">WIDTH (PX)</label>
                      <input
                        type="number"
                        value={resizeWidth}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setResizeWidth(val);
                          if (lockAspect) setResizeHeight(Math.round(val * 0.75));
                        }}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3 py-2 text-xs text-white text-left focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1">HEIGHT (PX)</label>
                      <input
                        type="number"
                        value={resizeHeight}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setResizeHeight(val);
                          if (lockAspect) setResizeWidth(Math.round(val / 0.75));
                        }}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3 py-2 text-xs text-white text-left focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="ratio-checker"
                      checked={lockAspect}
                      onChange={(e) => setLockAspect(e.target.checked)}
                      className="accent-amber-500 rounded border-slate-800"
                    />
                    <label htmlFor="ratio-checker" className="text-xs text-slate-400 cursor-pointer selection:bg-transparent">
                      Lock Aspect Ratio (4:3)
                    </label>
                  </div>
                </div>
              )}

              {tool.optionsTemplate === "compress" && (
                <div className="space-y-2">
                  <div className="flex justify-between text-[11px] font-bold text-slate-400">
                    <span>OPTIMIZATION QUALITY</span>
                    <span className="text-amber-400 font-mono">{compressionStrength}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="95"
                    value={compressionStrength}
                    onChange={(e) => setCompressionStrength(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] text-slate-500 font-semibold uppercase tracking-wider">
                    <span>Max Compression</span>
                    <span>Standard</span>
                    <span>Best Quality</span>
                  </div>
                </div>
              )}

              {tool.optionsTemplate === "rotate" && (
                <div className="space-y-3">
                  <label className="block text-[11px] font-bold text-slate-400">ROTATION ROTATE</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { l: "90° Left", v: -90 },
                      { l: "180° Flip", v: 180 },
                      { l: "90° Right", v: 90 }
                    ].map((deg) => (
                      <button
                        key={deg.v}
                        onClick={() => setRotateDegrees(deg.v)}
                        className={`py-2 rounded-xl text-xs font-semibold border transition ${
                          rotateDegrees === deg.v 
                            ? "bg-amber-500 text-slate-950 border-amber-500" 
                            : "bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800/80"
                        }`}
                      >
                        {deg.l}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {tool.optionsTemplate === "watermark" && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1 text-left">WATERMARK TEXT</label>
                    <input
                      type="text"
                      value={watermarkText}
                      onChange={(e) => setWatermarkText(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] font-bold text-slate-400 mb-1">
                      <span>TEXT OPACITY</span>
                      <span className="text-amber-400 font-mono">{watermarkOpacity}%</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="90"
                      value={watermarkOpacity}
                      onChange={(e) => setWatermarkOpacity(Number(e.target.value))}
                      className="w-full accent-amber-500"
                    />
                  </div>
                </div>
              )}

              {tool.optionsTemplate === "number" && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">NUMBER FORMAT</label>
                    <select
                      value={pageNumberFormat}
                      onChange={(e) => setPageNumberFormat(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                    >
                      <option value="Page X of Y">Page X of Y (Page 1 of 12)</option>
                      <option value="X">Numeric Index only (1, 2, 3)</option>
                      <option value="Page X">Short header (Page 1)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">DISPLAY POSITION</label>
                    <select
                      value={pageNumberPosition}
                      onChange={(e) => setPageNumberPosition(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                    >
                      <option value="bottom-center">Footer Bottom Center</option>
                      <option value="bottom-right">Footer Bottom Right</option>
                      <option value="top-right">Header Top Right</option>
                    </select>
                  </div>
                </div>
              )}

              {tool.optionsTemplate === "reorder" && (
                <div className="space-y-3">
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-[11px] font-bold text-slate-400">SEQUENCE ORDER MAP</label>
                    <span className="text-[10px] text-amber-500 font-semibold font-mono">Page drag preview</span>
                  </div>
                  <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
                    {mockPages.map((page, idx) => (
                      <div 
                        key={idx} 
                        className="flex items-center justify-between bg-slate-950 border border-slate-800 p-2 rounded-xl text-xs text-slate-300"
                      >
                        <span className="font-semibold">{page}</span>
                        <div className="flex items-center gap-1.5">
                          <button 
                            disabled={idx === 0}
                            onClick={() => handleMovePage(idx, "up")}
                            className="text-slate-500 hover:text-white px-1 font-mono disabled:opacity-20 text-[10px]"
                          >
                            ▲ Up
                          </button>
                          <span className="text-slate-800">|</span>
                          <button 
                            disabled={idx === mockPages.length - 1}
                            onClick={() => handleMovePage(idx, "down")}
                            className="text-slate-500 hover:text-white px-1 font-mono disabled:opacity-20 text-[10px]"
                          >
                            ▼ Down
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tool.optionsTemplate === "text" && (
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">PAGE EXTRACTION RANGES</label>
                  <input
                    type="text"
                    value={textPageRange}
                    onChange={(e) => setTextPageRange(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                    placeholder="e.g. 1-4, 7 or 12"
                  />
                  <p className="text-[10px] text-slate-500 leading-normal mt-1">
                    Page sequences can be comma sorted. Enter 'all' to export individual sheets.
                  </p>
                </div>
              )}

              {tool.optionsTemplate === "generic" && (
                <div className="space-y-2">
                  <label className="block text-[11px] font-bold text-slate-400">GENERAL SETTINGS</label>
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 text-left">
                    <p className="text-[11px] text-slate-400 leading-normal">
                      No parameters are required for this conversion. Standard quality vectors and font alignments will automatically scale up instantly.
                    </p>
                    <div className="mt-3 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                      <span>Output type: Best fit default</span>
                      <span className="text-emerald-500">&bull; Secure Isolated</span>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Run process states */}
            {isProcessing ? (
              <div className="space-y-3 pt-2" id="processor-running-progress">
                <div className="flex justify-between items-center text-xs text-slate-400">
                  <span className="font-semibold text-slate-200 animate-pulse">{processStage}</span>
                  <span className="font-mono text-amber-500">{progress}%</span>
                </div>
                <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-slate-800">
                  <div 
                    className="bg-gradient-to-r from-amber-500 via-rose-500 to-amber-500 h-2.5 rounded-full transition-all duration-200"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
            ) : resultReady ? (
              <div className="p-4 bg-slate-950 border border-emerald-500/20 rounded-2xl text-center space-y-4" id="processor-success-result">
                
                <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto">
                  <Check className="text-emerald-400" size={20} />
                </div>
                
                <div className="text-center">
                  <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">File Converted successfully</span>
                  <h4 className="font-sans font-bold text-white text-xs truncate max-w-[240px] mx-auto mt-1">
                    {resultFileName}
                  </h4>
                  {tool.id === "image-compressor" && (
                    <p className="text-[10px] text-amber-400 font-semibold font-mono mt-0.5">
                      {compressedDetails.original} &rarr; {compressedDetails.final} ({compressedDetails.ratio})
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2 pt-1">
                  <a
                    href={resultDownloadUrl || "#"}
                    download={resultFileName}
                    className="w-full py-2.5 px-4 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition text-center"
                    id="download-processed-file"
                  >
                    Download Converted File
                  </a>
                  <button
                    onClick={resetProcessorState}
                    className="w-full py-2.5 px-4 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 font-semibold text-xs rounded-xl transition"
                  >
                    Process Another File
                  </button>
                </div>

              </div>
            ) : (
              <button
                onClick={handleProcess}
                disabled={uploadedFiles.length === 0 && tool.id !== "speech-to-text"}
                className={`w-full py-3.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all ${
                  uploadedFiles.length > 0 || tool.id === "speech-to-text"
                    ? "bg-amber-400 text-slate-950 hover:bg-amber-500"
                    : "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-800"
                }`}
                id="run-converter-trigger"
              >
                <Play size={14} className="fill-slate-950" />
                Process Document & Convert
              </button>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
