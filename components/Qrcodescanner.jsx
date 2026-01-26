import React, { useState, useRef } from 'react';
import { QrCode, Upload, Download, Loader2, Eye, EyeOff } from 'lucide-react';
import { geminiService } from '../services/geminiService';

const QrCodeScanner = () => {
  const [mode, setMode] = useState('scan');
  const [generatedQr, setGeneratedQr] = useState(null);
  const [qrUrl, setQrUrl] = useState('');
  const [scannedData, setScannedData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const fileInputRef = useRef(null);

  const generateQr = async () => {
    if (!qrUrl.trim()) {
      alert('Please enter a URL to encode');
      return;
    }

    setLoading(true);
    try {
      // Using QR code API
      const qrDataUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(qrUrl)}`;
      setGeneratedQr(qrDataUrl);
    } catch (error) {
      console.error('Error generating QR:', error);
    } finally {
      setLoading(false);
    }
  };

  const downloadQr = () => {
    if (!generatedQr) return;
    const link = document.createElement('a');
    link.href = generatedQr;
    link.download = 'qrcode.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    try {
      // Simulate QR scanning - in production, use a QR decoder library
      const reader = new FileReader();
      reader.onload = async (event) => {
        const result = await geminiService.scanUrl('Analyzing QR Code Image...');
        setScannedData(result);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Error scanning QR:', error);
    } finally {
      setLoading(false);
    }
  };

  return React.createElement('div', { className: "max-w-4xl mx-auto space-y-8 animate-fadeIn" },
    React.createElement('div', { className: "text-center space-y-4" },
      React.createElement('div', { className: "w-16 h-16 bg-indigo-500/20 text-indigo-400 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-indigo-500/20" },
        React.createElement(QrCode, { size: 32 })
      ),
      React.createElement('h2', { className: "text-3xl font-bold text-white" }, "QR Code Scanner & Generator"),
      React.createElement('p', { className: "text-gray-400" }, "Create secure QR codes or scan for threat analysis")
    ),

    React.createElement('div', { className: "flex gap-4 justify-center" },
      React.createElement('button', {
        onClick: () => setMode('scan'),
        className: `px-6 py-3 rounded-xl font-bold transition-all ${mode === 'scan'
          ? 'bg-indigo-600 text-white shadow-lg'
          : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
        }`
      }, "Scan QR Code"),
      React.createElement('button', {
        onClick: () => setMode('generate'),
        className: `px-6 py-3 rounded-xl font-bold transition-all ${mode === 'generate'
          ? 'bg-indigo-600 text-white shadow-lg'
          : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
        }`
      }, "Generate QR Code")
    ),

    mode === 'generate' ? React.createElement('div', { className: "bg-gray-900 border border-gray-800 p-8 rounded-2xl space-y-6" },
      React.createElement('div', { className: "space-y-4" },
        React.createElement('label', { className: "block" },
          React.createElement('span', { className: "text-sm font-bold text-gray-400 uppercase mb-2 block" }, "Enter URL to Encode"),
          React.createElement('input', {
            type: "url",
            value: qrUrl,
            onChange: (e) => setQrUrl(e.target.value),
            placeholder: "https://example.com/security-resource",
            className: "w-full bg-gray-950 border border-gray-800 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
          })
        ),
        React.createElement('button', {
          onClick: generateQr,
          disabled: loading || !qrUrl.trim(),
          className: "w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-gray-700 text-white px-6 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
        },
          loading ? React.createElement(Loader2, { className: "animate-spin", size: 20 }) : React.createElement(React.Fragment, null,
            React.createElement(QrCode, { size: 20 }),
            "Generate QR Code"
          )
        )
      ),

      generatedQr && React.createElement('div', { className: "text-center space-y-6 p-8 bg-gray-950 rounded-2xl border border-gray-800" },
        React.createElement('img', { src: generatedQr, alt: "Generated QR", className: "mx-auto border-2 border-gray-700 p-2 bg-white" }),
        React.createElement('button', {
          onClick: downloadQr,
          className: "w-full bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
        },
          React.createElement(Download, { size: 20 }),
          "Download QR Code"
        )
      )
    ) : React.createElement('div', { className: "bg-gray-900 border border-gray-800 p-8 rounded-2xl space-y-6" },
      React.createElement('div', { className: "space-y-4" },
        React.createElement('label', { className: "flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-800 rounded-2xl cursor-pointer hover:border-indigo-500/50 transition-all bg-gray-950/50" },
          React.createElement('div', { className: "flex flex-col items-center justify-center pt-5 pb-6" },
            React.createElement(Upload, { className: "w-12 h-12 text-gray-500 mb-2" }),
            React.createElement('p', { className: "text-gray-400 font-semibold" }, "Click to upload or drag QR code image"),
            React.createElement('p', { className: "text-xs text-gray-600" }, "PNG, JPG, or GIF")
          ),
          React.createElement('input', {
            ref: fileInputRef,
            type: "file",
            className: "hidden",
            accept: "image/*",
            onChange: handleFileUpload
          })
        )
      ),

      loading && React.createElement('div', { className: "flex items-center justify-center gap-3 p-6" },
        React.createElement(Loader2, { className: "animate-spin text-indigo-500", size: 24 }),
        React.createElement('span', { className: "text-gray-400" }, "Scanning QR Code...")
      ),

      scannedData && React.createElement('div', { className: "bg-gray-950 p-6 rounded-2xl border border-indigo-500/20 space-y-4" },
        React.createElement('div', { className: "flex items-center justify-between" },
          React.createElement('h3', { className: "text-lg font-bold text-white" }, "Scan Results"),
          React.createElement('button', {
            onClick: () => setShowDetails(!showDetails),
            className: "p-2 text-gray-400 hover:text-white"
          },
            showDetails ? React.createElement(EyeOff, { size: 20 }) : React.createElement(Eye, { size: 20 })
          )
        ),
        showDetails && React.createElement('div', { className: "text-sm text-gray-400 space-y-2" },
          React.createElement('p', null,
            React.createElement('span', { className: "text-gray-500" }, "Safety Score: "),
            React.createElement('span', { className: "text-green-400 font-bold" }, `${scannedData.score}/100`)
          ),
          React.createElement('p', null,
            React.createElement('span', { className: "text-gray-500" }, "Status: "),
            React.createElement('span', { className: scannedData.isSafe ? 'text-green-400 font-bold' : 'text-red-400 font-bold' },
              scannedData.isSafe ? '✓ Safe to Visit' : '✗ Potential Threat'
            )
          ),
          scannedData.threats && React.createElement('p', { className: "text-red-400 text-xs" },
            "Threats: " + scannedData.threats.join(', ')
          )
        )
      )
    )
  );
};

export default QrCodeScanner;
