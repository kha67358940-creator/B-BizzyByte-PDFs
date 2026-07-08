import React from "react";

export default function SquareAd() {
  const srcDoc = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <style>
          html, body {
            margin: 0;
            padding: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
            display: flex;
            justify-content: center;
            align-items: center;
            background: transparent;
          }
        </style>
      </head>
      <body>
        <div id="container" style="width: 300px; height: 250px; text-align: center;">
          <script type="text/javascript">
            atOptions = {
              'key' : '5c2dfd7a6e92d28260342b2ce841a04d',
              'format' : 'iframe',
              'height' : 250,
              'width' : 300,
              'params' : {}
            };
          </script>
          <script type="text/javascript" src="https://windowthrilling.com/5c2dfd7a6e92d28260342b2ce841a04d/invoke.js"></script>
        </div>
      </body>
    </html>
  `;

  return (
    <div className="flex flex-col items-center justify-center my-6 select-none">
      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1.5">
        Sponsored Offer
      </span>
      <div 
        className="w-[300px] h-[250px] bg-slate-900/60 border border-slate-800/80 rounded-2xl flex items-center justify-center overflow-hidden shadow-lg shadow-black/20"
        style={{ minWidth: "300px", minHeight: "250px" }}
      >
        <iframe
          srcDoc={srcDoc}
          style={{ width: "300px", height: "250px", border: "none", overflow: "hidden" }}
          scrolling="no"
          title="Sponsored Square Advertisement"
        />
      </div>
    </div>
  );
}
