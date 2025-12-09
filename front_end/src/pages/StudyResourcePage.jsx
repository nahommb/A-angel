const StudyResourcePage = () => {
    const resources = [
      {
        title: "Data Structures Crash Course",
        link: "https://example.com/data-structures",
        usedBy: "Top 10% students",
        type: "Video"
      },
      {
        title: "Algorithm Design Patterns PDF",
        link: "https://example.com/algorithms-guide",
        usedBy: "Advanced learners",
        type: "Document"
      },
      {
        title: "Intro to Python Notebook",
        link: "https://example.com/python-notebook",
        usedBy: "Freshman recommendation",
        type: "Notebook"
      }
    ];
  
    return (
      <div className="p-6 max-w-5xl mx-auto ">
        <h1 className="text-2xl font-bold mb-6">📚 Study Resources from Top Students</h1>
        <div className="grid gap-4 grid-cols-3 ">
          {resources.map((res, idx) => (
            <a
              href={res.link}
              key={idx}
              target="_blank"
              rel="noopener noreferrer"
              className="block border border-gray-300 shadow-lg rounded-lg p-4 hover:bg-blue-50 transition"
            >
              <h2 className="text-lg font-semibold text-blue-700">{res.title}</h2>
              <p className="text-sm text-gray-600">📌 Type: {res.type}</p>
              <p className="text-sm text-gray-500">✨ Used by: {res.usedBy}</p>
            </a>
          ))}
        </div>
      </div>
    );
  };
  
  export default StudyResourcePage;