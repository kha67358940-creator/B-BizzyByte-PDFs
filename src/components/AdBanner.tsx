import React from "react";

export default function AdBanner() {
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
        <div id="container" style="width: 728px; height: 90px; text-align: center;">
          <script type="text/javascript">
            atOptions = {
              'key' : '18924ffd16d203c181ea56f5ec0ef172',
              'format' : 'iframe',
              'height' : 90,
              'width' : 728,
              'params' : {}
            };
          </script>
          <script type="text/javascript" src="https://windowthrilling.com/18924ffd16d203c181ea56f5ec0ef172/invoke.js"></script>
        </div>
      </body>
    </html>
  `;

  return (
    <div className="flex flex-col items-center justify-center my-8 select-none">
      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1.5">
        Sponsored Advertisement
      </span>
      <div 
        className="w-full max-w-[728px] min-h-[90px] bg-slate-900/60 border border-slate-800/80 rounded-2xl flex items-center justify-center overflow-hidden shadow-lg shadow-black/20"
        style={{ minHeight: "90px" }}
      >
        <iframe
          srcDoc={srcDoc}
          style={{ width: "728px", height: "90px", border: "none", overflow: "hidden" }}
          scrolling="no"
          title="Sponsored Advertisement Banner"
        />
      </div>
    </div>
  );
}
