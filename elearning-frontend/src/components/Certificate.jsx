import React from 'react';

const Certificate = ({ courseName, studentName, onClose }) => {
  // Demo Magic: This triggers the browser's native "Save to PDF" feature
  const handleDownloadPDF = () => {
    window.print();
  };

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: 'serif' }}>
      
      {/* The Printable Certificate Area */}
      <div id="printable-certificate" style={{ width: '800px', height: '550px', backgroundColor: 'white', padding: '20px', position: 'relative', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)' }}>
        
        {/* Outer and Inner Borders */}
        <div style={{ border: '8px solid #1e293b', height: '100%', padding: '4px', boxSizing: 'border-box' }}>
          <div style={{ border: '2px solid #d1d5db', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px', boxSizing: 'border-box', position: 'relative' }}>
            
            <h1 style={{ fontSize: '40px', color: '#1e293b', margin: '0 0 10px 0', letterSpacing: '4px', textTransform: 'uppercase' }}>
              Certificate of Completion
            </h1>
            
            <p style={{ fontSize: '18px', color: '#64748b', fontStyle: 'italic', margin: '20px 0' }}>
              This is to certify that
            </p>
            
            <h2 style={{ fontSize: '36px', color: '#0f172a', margin: '0 0 20px 0', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px', width: '80%' }}>
              {studentName || "John Doe"}
            </h2>
            
            <p style={{ fontSize: '18px', color: '#64748b', margin: '10px 0 20px 0' }}>
              has successfully completed the requirements for the course:
            </p>
            
            <h3 style={{ fontSize: '28px', color: '#4f46e5', margin: '0 0 40px 0' }}>
              {courseName}
            </h3>

            {/* Signatures Section */}
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '80%', marginTop: 'auto' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ borderBottom: '1px solid #1e293b', width: '200px', marginBottom: '10px', fontFamily: 'cursive', fontSize: '24px', color: '#334155' }}>
                  Nexus Admin
                </div>
                <span style={{ fontSize: '14px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '1px' }}>Course Instructor</span>
              </div>
              
              {/* Fake Gold Seal */}
              <div style={{ width: '80px', height: '80px', backgroundColor: '#fbbf24', borderRadius: '50%', border: '4px dashed #b45309', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#b45309', fontWeight: 'bold', fontSize: '12px', textAlign: 'center', transform: 'rotate(-15deg)', marginTop: '-20px' }}>
                NEXUS<br/>VERIFIED
              </div>

              <div style={{ textAlign: 'center' }}>
                <div style={{ borderBottom: '1px solid #1e293b', width: '200px', marginBottom: '10px', fontSize: '18px', color: '#334155' }}>
                  {new Date().toLocaleDateString()}
                </div>
                <span style={{ fontSize: '14px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '1px' }}>Date of Issue</span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Control Buttons (Hidden during printing) */}
      <div className="no-print" style={{ position: 'absolute', top: '20px', right: '20px', display: 'flex', gap: '15px' }}>
        <button onClick={handleDownloadPDF} style={{ padding: '10px 20px', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px', boxShadow: '0 4px 6px rgba(0,0,0,0.3)' }}>
          📄 Download PDF
        </button>
        <button onClick={onClose} style={{ padding: '10px 20px', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px', boxShadow: '0 4px 6px rgba(0,0,0,0.3)' }}>
          ✖ Close
        </button>
      </div>

      {/* Print Styles inside the component */}
      <style>
        {`
          @media print {
            body * { visibility: hidden; }
            #printable-certificate, #printable-certificate * { visibility: visible; }
            #printable-certificate { position: absolute; left: 0; top: 0; margin: 0; box-shadow: none; }
            .no-print { display: none !important; }
          }
        `}
      </style>
    </div>
  );
};

export default Certificate;