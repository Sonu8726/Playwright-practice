import React, { useRef, useState } from 'react';

const FRAMEWORKS = ['React', 'Vue', 'Angular', 'Svelte', 'Solid'];

export default function FormsGesturesPage() {
  const [checks, setChecks] = useState({ a: true, b: false });
  const [radio, setRadio] = useState('opt1');
  const [singleSelect, setSingleSelect] = useState('us');
  const [multiSelect, setMultiSelect] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFramework, setSelectedFramework] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [hoverResult, setHoverResult] = useState('');
  const [dropped, setDropped] = useState(false);
  const [sliderVal, setSliderVal] = useState(50);
  const [canvasPos, setCanvasPos] = useState({ x: 20, y: 20 });
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [hotkeyVal, setHotkeyVal] = useState('Select all and delete');
  const [copySource] = useState('CopyMe123');
  const [pasteTarget, setPasteTarget] = useState('');
  const [dateVal, setDateVal] = useState('2026-11-28');
  const hiddenFileRef = useRef(null);

  const handleFileUpload = async (files) => {
    if (!files?.length) return;
    const formData = new FormData();
    Array.from(files).forEach((f) => formData.append('files', f));
    const res = await fetch('/api/upload', { method: 'POST', body: formData });
    const data = await res.json();
    setUploadedFiles(data.uploaded.map((f) => f.originalname));
  };

  return (
    <div>
      <h2>2. Form Inputs, Selections & Gestures (Q16–Q30)</h2>

      <div id="card-checkboxes-radios-selects" name="card-checkboxes-radios-selects" aria-label="Checkboxes, Radios & Selects" data-testid="card-checkboxes-radios-selects" className="card">
        <h3>Q16–Q19: Checkboxes, Radios & Selects</h3>
        <div>
          <label><input type="checkbox" checked={checks.a} onChange={(e) => setChecks({ ...checks, a: e.target.checked })} /> Option A</label>{' '}
          <label><input type="checkbox" checked={checks.b} onChange={(e) => setChecks({ ...checks, b: e.target.checked })} /> Option B</label>
        </div>
        <div style={{ marginTop: '0.5rem' }}>
          <label><input type="radio" name="plan" value="opt1" checked={radio === 'opt1'} onChange={(e) => setRadio(e.target.value)} /> Basic</label>{' '}
          <label><input type="radio" name="plan" value="opt2" checked={radio === 'opt2'} onChange={(e) => setRadio(e.target.value)} /> Enterprise</label>
        </div>
        <div style={{ marginTop: '0.5rem', display: 'flex', gap: '1rem' }}>
          <select aria-label="Country" value={singleSelect} onChange={(e) => setSingleSelect(e.target.value)}>
            <option value="us">United States</option>
            <option value="in">India</option>
            <option value="uk">United Kingdom</option>
          </select>
          <select
            aria-label="Skills"
            multiple
            value={multiSelect}
            onChange={(e) => setMultiSelect(Array.from(e.target.selectedOptions, (o) => o.value))}
          >
            <option value="js">JavaScript</option>
            <option value="ts">TypeScript</option>
            <option value="pw">Playwright</option>
          </select>
        </div>
      </div>

      <div id="card-searchable-dropdown-hover-sub-menu" name="card-searchable-dropdown-hover-sub-menu" aria-label="Searchable Dropdown & Hover Sub-menu" data-testid="card-searchable-dropdown-hover-sub-menu" className="card">
        <h3>Q20–Q21: Searchable Dropdown & Hover Sub-menu</h3>
        <div style={{ position: 'relative', maxWidth: 260 }}>
          <input
            aria-label="Search Framework"
            placeholder="Search framework..."
            value={searchQuery}
            onFocus={() => setShowDropdown(true)}
            onChange={(e) => { setSearchQuery(e.target.value); setShowDropdown(true); }}
          />
          {showDropdown && (
            <ul data-qa="framework-list" style={{ listStyle: 'none', padding: 4, margin: 0, border: '1px solid var(--border)' }}>
              {FRAMEWORKS.filter((f) => f.toLowerCase().includes(searchQuery.toLowerCase())).map((f) => (
                <li key={f}>
                  <button type="button" className="secondary" style={{ width: '100%', marginBottom: 2 }} onClick={() => { setSelectedFramework(f); setSearchQuery(f); setShowDropdown(false); }}>
                    {f}
                  </button>
                </li>
              ))}
            </ul>
          )}
          {selectedFramework && <p data-qa="selected-framework">Picked: {selectedFramework}</p>}
        </div>

        <div className="hover-menu" style={{ marginTop: '1rem' }}>
          <button type="button">Hover Menu</button>
          <div className="hover-submenu">
            <button type="button" onClick={() => setHoverResult('Nested Link Clicked')}>Nested Link</button>
          </div>
        </div>
        {hoverResult && <span data-qa="hover-result" style={{ marginLeft: '1rem' }}>{hoverResult}</span>}
      </div>

      <div id="card-drag-drop-manual-mouse-drag-range-slider" name="card-drag-drop-manual-mouse-drag-range-slider" aria-label="Drag & Drop, Manual Mouse Drag & Range Slider" data-testid="card-drag-drop-manual-mouse-drag-range-slider" className="card">
        <h3>Q22–Q24: Drag & Drop, Manual Mouse Drag & Range Slider</h3>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div
            className="draggable"
            draggable
            data-qa="drag-source"
            onDragStart={(e) => e.dataTransfer.setData('text/plain', 'box')}
          >
            Drag Me
          </div>
          <div
            className="dropzone"
            data-qa="drop-target"
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => setDropped(true)}
          >
            {dropped ? 'Dropped!' : 'Drop Here'}
          </div>
        </div>
        <div
          data-qa="manual-drag-area"
          style={{ marginTop: '1rem', height: 60, border: '1px solid var(--border)', position: 'relative' }}
          onMouseMove={(e) => {
            if (e.buttons === 1) {
              const rect = e.currentTarget.getBoundingClientRect();
              setCanvasPos({ x: Math.round(e.clientX - rect.left), y: Math.round(e.clientY - rect.top) });
            }
          }}
        >
          Manual Drag Area (x: {canvasPos.x}, y: {canvasPos.y})
        </div>
        <div style={{ marginTop: '1rem' }}>
          <input
            type="range"
            aria-label="Volume Slider"
            min={0}
            max={100}
            value={sliderVal}
            onChange={(e) => setSliderVal(Number(e.target.value))}
          />
          <span data-qa="slider-val"> {sliderVal}</span>
        </div>
      </div>

      <div id="card-file-uploads-hotkeys-copy-paste-date-picker" name="card-file-uploads-hotkeys-copy-paste-date-picker" aria-label="File Uploads, Hotkeys, Copy/Paste & Date Picker" data-testid="card-file-uploads-hotkeys-copy-paste-date-picker" className="card">
        <h3>Q25–Q30: File Uploads, Hotkeys, Copy/Paste & Date Picker</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <input type="file" aria-label="Upload Files" multiple onChange={(e) => handleFileUpload(e.target.files)} />
          <button type="button" onClick={() => hiddenFileRef.current?.click()}>Trigger File Chooser</button>
          <input ref={hiddenFileRef} type="file" style={{ display: 'none' }} onChange={(e) => handleFileUpload(e.target.files)} />
          {uploadedFiles.length > 0 && <p data-qa="uploaded-files">Uploaded: {uploadedFiles.join(', ')}</p>}

          <input aria-label="Hotkey Input" value={hotkeyVal} onChange={(e) => setHotkeyVal(e.target.value)} />
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input aria-label="Copy Source" value={copySource} readOnly />
            <input aria-label="Paste Target" value={pasteTarget} onChange={(e) => setPasteTarget(e.target.value)} />
          </div>
          <input type="date" aria-label="Pick Date" value={dateVal} onChange={(e) => setDateVal(e.target.value)} />
        </div>
      </div>
    </div>
  );
}
