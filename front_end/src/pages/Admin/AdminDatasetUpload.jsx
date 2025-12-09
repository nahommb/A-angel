const AdminDatasetUpload = () => {
    const handleUpload = (e) => {
      const file = e.target.files[0];
      if (file) {
        console.log("Uploading file:", file.name);
        // handle backend upload here
      }
    };
  
    return (
      <div className="p-6 max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">📂 Upload Datasets</h1>
        <p className="mb-4 text-gray-600">Upload training or historical grade datasets to enhance model recommendations.</p>
        <input
          type="file"
          accept=".csv,.xlsx"
          onChange={handleUpload}
          className="border border-gray-400 px-4 py-2 rounded w-full"
        />
      </div>
    );
  };
  
  export default AdminDatasetUpload;