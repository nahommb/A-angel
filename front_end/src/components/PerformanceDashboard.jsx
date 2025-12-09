import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import GPAChart from './GPAChart'; // Make sure this path is correct
import { useAuth } from './context/Authcontext';

// Helper to format semester labels
const formatSemesterLabel = (record) => {
  if (!record || typeof record.academic_year === 'undefined' || typeof record.semester === 'undefined') {
    return 'Invalid Semester';
  }
  return `Year ${record.academic_year} - Sem ${record.semester}`;
};

const PerformanceDashboard = () => {
  const user=useAuth();
  // console.log('USER');
  // console.log(user);
  // console.log("fucking current user");
  // console.log(user?.currentuser);
  const userId =user?.currentuser?.userId
const username=user?.currentuser?.firstName
// const idNumber =user?.currentuser?.idNumber;
const department=user?.currentuser?.department;




  const [gpaData, setGpaData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Static data for current courses (as per original, not part of the fix)
  // const currentCourses = [ /* ... */ ];

  useEffect(() => {
    // if (!userId) {
    //   setIsLoading(false);
    //   setError("User ID is required to fetch GPA data.");
    //   setStudentProfile(prev => ({ ...prev, id: 'N/A', name: 'N/A', department: 'N/A', currentSemester: 'N/A' }));
    //   return;
    // }

    const fetchGpaData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`http://localhost:5000/api/gpa/${userId}`);
        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`HTTP error! status: ${response.status}. ${errorText}`);
        }
        const data = await response.json();
        setGpaData(data);

      

      } catch (e) {
        console.error("Failed to fetch GPA data:", e);
        setError(e.message || "Failed to load GPA data.");
        setStudentProfile(prev => ({ 
          ...prev, 
          id: `STU-${userId}`, 
          name: 'Error Loading Info', 
          department: 'N/A', 
          currentSemester: 'N/A' 
        }));
      } finally {
        setIsLoading(false);
      }
    };

    fetchGpaData();
  }, [userId]);

  const processedGpaRecords = useMemo(() => {
    if (!gpaData || !gpaData.gpa_records || gpaData.gpa_records.length === 0) {
      return [];
    }
    return gpaData.gpa_records
      .map(record => {
        const gpaValue = parseFloat(record.gpa);
        return {
          ...record,
          gpa: isNaN(gpaValue) ? 0 : gpaValue,
          semesterLabel: formatSemesterLabel(record)
        };
      })
      .sort((a, b) => { // Sort OLDEST TO NEWEST (Ascending Order)
        const yearA = parseInt(a.academic_year, 10);
        const yearB = parseInt(b.academic_year, 10);
        if (yearA !== yearB) {
            return yearA - yearB; 
        }
        const semA = parseInt(a.semester, 10);
        const semB = parseInt(b.semester, 10);
        return semA - semB; 
    });
  }, [gpaData]);

  // useEffect(() => {
  //   if (!isLoading && processedGpaRecords.length > 0) {
  //     setStudentProfile(prev => ({
  //       ...prev,
  //       currentSemester: processedGpaRecords.at(-1).semesterLabel 
  //     }));
  //   } else if (!isLoading && (!gpaData || processedGpaRecords.length === 0)) {
  //      setStudentProfile(prev => ({
  //       ...prev,
  //       currentSemester: "N/A"
  //     }));
  //   }
  // }, [processedGpaRecords, isLoading, gpaData]);

  // Stats calculations (processedGpaRecords is Oldest to Newest)
  // "Current GPA" here means the GPA of the latest recorded semester
  const latestSemesterGPA = processedGpaRecords.length > 0 ? processedGpaRecords.at(-1).gpa : 0;
  
  const validGpas = processedGpaRecords.map(s => s.gpa).filter(gpa => typeof gpa === 'number' && !isNaN(gpa));
  const highestGPA = validGpas.length > 0 ? Math.max(...validGpas) : 0;
  
  const highestGPASemester = processedGpaRecords.length > 0 && highestGPA > 0
    ? (processedGpaRecords.find(sem => sem.gpa === highestGPA)?.semesterLabel || 'N/A')
    : 'N/A';
  
  // Chart data (Oldest to Newest for chronological display)
  const chartData = useMemo(() => {
    if (!processedGpaRecords.length) {
      return { labels: [], datasets: [] };
    }
    return {
      labels: processedGpaRecords.map(sem => sem.semesterLabel),
      datasets: [
        {
          label: 'Your GPA',
          data: processedGpaRecords.map(sem => sem.gpa),
          borderColor: '#8b5cf6',
          backgroundColor: 'rgba(139, 92, 246, 0.2)',
          tension: 0.4,
          fill: true,
          pointBackgroundColor: '#8b5cf6',
          pointRadius: 5,
          pointHoverRadius: 8
        }
      ]
    };
  }, [processedGpaRecords]);
  
  const chartOptions = { 
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.7)',
        titleFont: { size: 14 },
        bodyFont: { size: 12 },
        padding: 12,
        cornerRadius: 12
      }
    },
    scales: {
      y: {
        min: Math.max(0, Math.min(2.0, highestGPA > 0 ? Math.floor(Math.min(...validGpas) * 10)/10 - 0.2 : 2.0)), 
        max: Math.min(4.0, highestGPA > 0 ? Math.ceil(highestGPA * 10)/10 + 0.2 : 4.0),        
        grid: { color: 'rgba(255,255,255,0.1)' },
        ticks: { color: '#e2e8f0', stepSize: 0.5, callback: value => value.toFixed(1) }
      },
      x: {
        grid: { color: 'rgba(255,255,255,0.1)' },
        ticks: { color: '#e2e8f0' }
      }
    }
  };

  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

  if (isLoading) { /* ... loading JSX ... */ }
  if (error) { /* ... error JSX ... */ }
  if (!gpaData && !isLoading) { /* ... no gpa data retrieved JSX ... */ }
  if (processedGpaRecords.length === 0 && !isLoading) { /* ... no records JSX ... */ }

  // --- Re-added condensed loading/error/no data states for brevity ---
  if (isLoading) {
    return <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 p-6 flex justify-center items-center"><p className="text-white text-xl animate-pulse">Loading performance data...</p></div>;
  }
  if (error) {
    return <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 p-6 flex flex-col justify-center items-center text-center"><p className="text-red-400 text-2xl font-semibold">Oops! Something went wrong.</p><p className="text-red-300 text-md mt-2">{error}</p><button onClick={() => window.location.reload()} className="mt-6 px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-lg transition-colors">Try Again</button></div>;
  }
  if (processedGpaRecords.length === 0 && !isLoading) { // Combined gpaData check with processedGpaRecords
    return (
         <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 p-6 flex flex-col justify-center items-center text-center">
            <svg className="w-16 h-16 text-violet-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V7a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2zM9 7h6m-1 4h1m-1 4h1m-4-4h1m-1 4h1"></path></svg>
            <p className="text-white text-xl font-semibold">No GPA Data Available</p>
            <p className="text-violet-300 mt-1">There are no GPA records to display for{username}.</p>
         </div>
    );
  }
  // --- End of condensed states ---

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 p-6 text-slate-100">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="relative">
              {/* <img 
                src={studentProfile.avatar} 
                alt="Student" 
                className="w-16 h-16 rounded-full border-4 border-violet-500/50 object-cover"
              /> */}
              <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full w-5 h-5 border-2 border-gray-900"></div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">{username}</h1>
              {/* <p className="text-violet-300">
                {idNumber}
              </p> */}
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/10">
            {/* <p className="text-sm text-violet-300">Latest Recorded Semester</p> */}
            {/* <p className="font-medium text-white">{studentProfile.currentSemester || 'Loading...'}</p> */}
          </div>
        </motion.div>

        {/* Stats Cards - Adjusted to 3 columns */}
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-3 gap-6" // Adjusted for 3 cards
        >
          {/* Latest Semester GPA Card */}
          <motion.div variants={item} className="bg-gradient-to-br from-violet-600/30 to-purple-600/30 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-violet-300">Latest Semester GPA</p>
                <h3 className="text-3xl font-bold text-white mt-1">{latestSemesterGPA.toFixed(2)}</h3>
              </div>
              <div className="bg-violet-500/20 p-3 rounded-full">
                <svg className="w-6 h-6 text-violet-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                </svg>
              </div>
            </div>
            <div className="mt-4 h-1 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-violet-400 to-purple-500 rounded-full" 
                style={{ width: `${(latestSemesterGPA/4.0)*100}%` }}
              ></div>
            </div>
          </motion.div>

          {/* Highest GPA Card */}
          <motion.div variants={item} className="bg-gradient-to-br from-emerald-600/30 to-teal-600/30 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-emerald-300">Highest GPA</p>
                <h3 className="text-3xl font-bold text-white mt-1">{highestGPA.toFixed(2)}</h3>
              </div>
              <div className="bg-emerald-500/20 p-3 rounded-full">
                <svg className="w-6 h-6 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path>
                </svg>
              </div>
            </div>
            <p className="text-xs text-emerald-300 mt-2">Achieved in {highestGPASemester}</p>
          </motion.div>

          {/* Total Semesters Card */}
          <motion.div variants={item} className="bg-gradient-to-br from-blue-600/30 to-cyan-600/30 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-300">Total Semesters</p>
                <h3 className="text-3xl font-bold text-white mt-1">
                  {processedGpaRecords.length}
                </h3>
              </div>
              <div className="bg-blue-500/20 p-3 rounded-full">
                <svg className="w-6 h-6 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
            </div>
            <p className="text-xs text-blue-300 mt-2">
              Data shown for all completed semesters.
            </p>
          </motion.div>
          
          {/* Improvement Card REMOVED */}
        </motion.div>

        {/* Semester GPA History Section (NEW) */}
        {processedGpaRecords.length > 0 && (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }} // Stagger after stats cards
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-xl"
            >
                <h2 className="text-xl font-semibold text-white mb-4">Semester GPA History</h2>
                <ul className="space-y-3 max-h-72 overflow-y-auto pr-2 custom-scrollbar"> {/* Added max-height, scroll, and custom scrollbar class */}
                    {processedGpaRecords.map((record, index) => (
                        <motion.li
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="flex justify-between items-center p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                        >
                            <span className="text-sm text-violet-300">{record.semesterLabel}</span>
                            <span className="font-semibold text-lg text-white">{record.gpa.toFixed(2)}</span>
                        </motion.li>
                    ))}
                </ul>
            </motion.div>
        )}


        {/* Chart Section */}
        {chartData.datasets.length > 0 && (
             <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }} // Stagger after GPA history or stats
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-xl"
             >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white">GPA Progress</h2>
              <div className="flex items-center gap-2">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-violet-500 mr-2"></div>
                  <span className="text-sm text-violet-300">Your GPA (Oldest to Newest)</span>
                </div>
              </div>
            </div>
            <div className="h-80 md:h-96">
              <GPAChart chartData={chartData} chartOptions={chartOptions} />
            </div>
          </motion.div>
        )}

        {/* Current Courses Section - Unchanged */}
      </div>
    </div>
  );
};

export default PerformanceDashboard;

/* Add this to your global CSS (e.g., index.css or App.css) for the custom scrollbar */
/*
.custom-scrollbar::-webkit-scrollbar {
  width: 8px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(139, 92, 246, 0.5); // A semi-transparent violet
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(139, 92, 246, 0.8);
}
*/