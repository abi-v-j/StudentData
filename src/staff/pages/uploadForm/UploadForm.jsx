import React, { useState } from "react";

export default function UploadForm() {
  /* ---------- form fields ---------- */
  const [name, setName]         = useState("");
  const [description, setDesc]  = useState("");
  const [phone, setPhone]       = useState("");
  const [files, setFiles]       = useState([]);   // Array<File>

  /* ---------- preview table flag --- */
  const [preview, setPreview]   = useState(false);

  /* ---------- handlers ------------- */
  const handleFileChange = (e) => setFiles(Array.from(e.target.files));

  const handlePreview = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      alert("Name and phone are required");
      return;
    }
    setPreview(true);
  };

  const handleConfirm = () => {
    /* TODO:
       1. upload files → Supabase Storage
       2. collect public URLs
       3. insert row into `data` table
    */
    const payload = { name, description, phone, files };
    console.table(payload);
    alert("Payload logged – wire up Supabase calls here");
    setPreview(false);
  };

  const handleReset = () => {
    setName(""); setDesc(""); setPhone(""); setFiles([]); setPreview(false);
  };

  /* ---------- render --------------- */
  return (
    <>
      {!preview ? (
        <form onSubmit={handlePreview}>
          <table cellPadding={6} border={1} style={{ borderCollapse: "collapse" }}>
            <tbody>
              <tr>
                <td>Name *</td>
                <td>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alice Smith"
                    required
                  />
                </td>
              </tr>

              <tr>
                <td>Description</td>
                <td>
                  <textarea
                    value={description}
                    onChange={(e) => setDesc(e.target.value)}
                    placeholder="Optional"
                    rows={3}
                  />
                </td>
              </tr>

              <tr>
                <td>Phone *</td>
                <td>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit number"
                    required
                  />
                </td>
              </tr>

              <tr>
                <td>Files</td>
                <td>
                  <input type="file" multiple onChange={handleFileChange} />
                </td>
              </tr>

              <tr>
                <td colSpan={2}>
                  <button type="submit">Preview</button>
                </td>
              </tr>
            </tbody>
          </table>
        </form>
      ) : (
        /* ---------- preview table ------ */
        <table cellPadding={6} border={1} style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Field</th>
              <th>Value</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Name</td>
              <td>{name}</td>
            </tr>
            <tr>
              <td>Description</td>
              <td>{description || "—"}</td>
            </tr>
            <tr>
              <td>Phone</td>
              <td>{phone}</td>
            </tr>
            <tr>
              <td>Files</td>
              <td>
                {files.length
                  ? files.map((f, i) => <div key={i}>{f.name}</div>)
                  : "—"}
              </td>
            </tr>
            <tr>
              <td colSpan={2}>
                <button onClick={handleConfirm}>Confirm</button>
                <button onClick={handleReset} style={{ marginLeft: 8 }}>Reset</button>
              </td>
            </tr>
          </tbody>
        </table>
      )}
    </>
  );
}