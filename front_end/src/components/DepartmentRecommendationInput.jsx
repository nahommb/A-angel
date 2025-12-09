import React, { useState } from "react";
import axios from "axios";
import basepath from "./Url";
import { motion } from "framer-motion";
import { 
  User, School, Calculator, Atom, Code, Lightbulb, 
  Wrench, Palette, Globe, Briefcase, MessageSquare, 
  Home, Cloud, Compass, Ruler, ArrowRight 
} from "lucide-react";
import { useAuth } from "./context/Authcontext";

const inputIcons = {
  Age: <User className="w-5 h-5" />,
  Total_Academic_Assessment: <School className="w-5 h-5" />,
  Mathematics_Proficiency: <Calculator className="w-5 h-5" />,
  Physics_Proficiency: <Atom className="w-5 h-5" />,
  Programming_Experience: <Code className="w-5 h-5" />,
  Problem_Solving_Ability: <Lightbulb className="w-5 h-5" />,
  Technical_Skill_Interest: <Wrench className="w-5 h-5" />,
  Creativity_Level: <Palette className="w-5 h-5" />,
  Preferred_Work_Type: <Briefcase className="w-5 h-5" />,
  High_School_Background: <School className="w-5 h-5" />,
  Communication_Skills: <MessageSquare className="w-5 h-5" />,
  Preferred_Future_Career: <Globe className="w-5 h-5" />,
  Location_Preference: <Home className="w-5 h-5" />,
  Climate_Science_Interest: <Cloud className="w-5 h-5" />,
  Field_Survey_Interest: <Compass className="w-5 h-5" />,
  Construction_Infrastructure_Interest: <Ruler className="w-5 h-5" />,
  Drawing_Design_Skills: <Palette className="w-5 h-5" />
};

function DepartmentRecommendationInput() {
  const user = useAuth();
  const department = user?.currentuser?.department;
  const [formData, setFormData] = useState({
    Age: "",
    Total_Academic_Assessment: "",
    Mathematics_Proficiency: "",
    Physics_Proficiency: "",
    Programming_Experience: "",
    Problem_Solving_Ability: "",
    Technical_Skill_Interest: "",
    Creativity_Level: "",
    Preferred_Work_Type: "",
    High_School_Background: "",
    Communication_Skills: "",
    Preferred_Future_Career: "",
    Location_Preference: "",
    Climate_Science_Interest: "",
    Field_Survey_Interest: "",
    Construction_Infrastructure_Interest: "",
    Drawing_Design_Skills: ""
  });

  const [recommendedDepartment, setRecommendedDepartment] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentStep, setCurrentStep] = useState(0);
  const steps = ["Personal Info", "Academic Skills", "Interests", "Review"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    console.log(formData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setRecommendedDepartment(null);

    try {
      const response = await basepath.post("/ml/department-recommendation", formData);
      console.log(response);
      setRecommendedDepartment(response.data.recommendation);
    } catch (err) {
      setError("Failed to get recommendation. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

  const renderInput = (name, label, type = "select", options = []) => {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-1"
      >
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
          {inputIcons[name]}
          {label}
        </label>
        
        {type === "select" ? (
          <select
            name={name}
            value={formData[name]}
            onChange={handleChange}
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            required
          >
            <option value="">Select {label.toLowerCase()}</option>
            {options.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ) : (
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              {inputIcons[name]}
            </div>
            <input
              type={type}
              name={name}
              value={formData[name]}
              onChange={handleChange}
              placeholder={`Enter ${label.toLowerCase()}`}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              required
            />
          </div>
        )}
      </motion.div>
    );
  };

  const renderStep = () => {
    switch(currentStep) {
      case 0: // Personal Info
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {renderInput("Age", "Age", "select", 
              Array.from({ length: 10 }, (_, i) => ({ value: 18 + i, label: 18 + i }))
            )}
            {renderInput("High_School_Background", "High School Background", "select", [
              { value: "Science", label: "Science" },
              { value: "Technical", label: "Technical" },
              { value: "other", label: "Other" }
            ])}
            {renderInput("Preferred_Future_Career", "Preferred Future Career", "select", [
              { value: "Developer", label: "Developer" },
              { value: "Engineer", label: "Engineer" },
              { value: "Enterpreneur", label: "Entrepreneur" },
              { value: "Researcher", label: "Researcher" }
            ])}
            {renderInput("Location_Preference", "Location Preference", "select", [
              { value: "Rural", label: "Rural" },
              { value: "Urban", label: "Urban" },
              { value: "NoPreference", label: "No preference" }
            ])}
          </div>
        );
      case 1: // Academic Skills
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {renderInput("Total_Academic_Assessment", "Academic Assessment (%)", "number")}
            {renderInput("Mathematics_Proficiency", "Math Proficiency (%)", "number")}
            {renderInput("Physics_Proficiency", "Physics Proficiency (%)", "number")}
            {renderInput("Programming_Experience", "Programming Experience", "select", [
              { value: "Beginner", label: "Beginner" },
              { value: "Intermediate", label: "Intermediate" },
              { value: "Advanced", label: "Advanced" }
            ])}
          </div>
        );
      case 2: // Interests
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {renderInput("Problem_Solving_Ability", "Problem Solving ( 1-5)", "select", 
              Array.from({  length: 5}, (_, i) => ({ value: i+1, label: i+1 }))
            )}
            {renderInput("Technical_Skill_Interest", "Technical Interest ( 1-5)", "select", 
              Array.from({  length: 5}, (_, i) => ({ value: i+1, label: i+1 }))
            )}
            {renderInput("Creativity_Level", "Creativity Level ( 1-5)", "select", 
              Array.from({  length: 5}, (_, i) => ({ value: i+1, label: i+1 }))
            )}
            {renderInput("Preferred_Work_Type", "Preferred Work Type", "select", [
              { value: "Any", label: "Any" },
              { value: "Fieldwork", label: "Fieldwork" },
              { value: "Labwork", label: "Labwork" },
              { value: "Officework", label: "Officework" }
            ])}
            {renderInput("Climate_Science_Interest", "Climate Science Interest ( 1-5)", "select", 
              Array.from({  length: 5}, (_, i) => ({ value: i+1, label: i+1 }))
            )}
            {renderInput("Communication_Skills", "Communication_Skills ( 1-5)", "select", 
              Array.from({  length: 5}, (_, i) => ({ value: i+1, label: i+1 }))
            )}
            {renderInput("Field_Survey_Interest", "Field Survey Interest", "select", [
              { value: "Yes", label: "Yes" },
              { value: "No", label: "No" }
            ])}
            {renderInput("Construction_Infrastructure_Interest", "Construction Interest ( 1-5)", "select", 
              Array.from({  length: 5}, (_, i) => ({ value: i+1, label: i+1 }))
            )}
            {renderInput("Drawing_Design_Skills", "Design Skills ( 1-5)", "select", 
              Array.from({  length: 5}, (_, i) => ({ value: i+1, label: i+1 }))
            )}
          </div>
        );
      case 3: // Review
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-700">Review Your Information</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              {Object.entries(formData).map(([key, value]) => (
                value && (
                  <div key={key} className="flex justify-between py-2 border-b border-gray-200 last:border-0">
                    <span className="text-gray-600 capitalize">{key.replace(/_/g, ' ')}:</span>
                    <span className="font-medium">{value}</span>
                  </div>
                )
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  // If user's department is not freshman, show a message instead of the form
  if (department && department.toLowerCase() !== "freshman") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-2xl bg-white rounded-xl shadow-xl overflow-hidden"
        >
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
            <h1 className="text-2xl md:text-3xl font-bold">Department Recommendation Tool</h1>
            <p className="mt-2 opacity-90">Find your perfect academic department match</p>
          </div>

          <div className="p-8 text-center">
            <div className="w-24 h-24 mx-auto mb-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2h-1V9z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Department Recommendation Not Available</h3>
            <p className="text-gray-600 mb-6">
              The department recommendation tool is only available for freshman students. 
              Since you're already in the {department} department, you cannot use this recommendation system.
            </p>
            <p className="text-gray-500 text-sm">
              If you believe this is an error, please contact your academic advisor.
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl bg-white rounded-xl shadow-xl overflow-hidden"
      >
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
          <h1 className="text-2xl md:text-3xl font-bold">Department Recommendation Tool</h1>
          <p className="mt-2 opacity-90">Find your perfect academic department match</p>
        </div>

        <div className="p-6">
          {/* Progress Steps */}
          <div className="flex justify-between mb-8 relative">
            {steps.map((step, index) => (
              <React.Fragment key={index}>
                <div 
                  className={`flex flex-col items-center ${index <= currentStep ? 'text-blue-600' : 'text-gray-400'}`}
                  onClick={() => setCurrentStep(index)}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 cursor-pointer transition-all ${
                    index === currentStep ? 'bg-blue-100 border-2 border-blue-600' : 
                    index < currentStep ? 'bg-green-100 border-2 border-green-500' : 'bg-gray-100 border-2 border-gray-300'
                  }`}>
                    {index < currentStep ? (
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    ) : (
                      <span className="font-medium">{index + 1}</span>
                    )}
                  </div>
                  <span className="text-xs font-medium">{step}</span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`absolute top-5 left-1/2 h-0.5 w-1/4 ${index < currentStep ? 'bg-green-500' : 'bg-gray-300'}`} 
                    style={{ left: `${25 + (index * 25)}%` }} />
                )}
              </React.Fragment>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            {renderStep()}

            <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
              {currentStep > 0 ? (
                <motion.button
                  type="button"
                  onClick={prevStep}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-5 py-2.5 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                >
                  Previous
                </motion.button>
              ) : (
                <div></div>
              )}

              {currentStep < steps.length - 1 ? (
                <motion.button
                  type="button"
                  onClick={nextStep}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-5 py-2.5 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                >
                  Next <ArrowRight className="inline ml-1 w-4 h-4" />
                </motion.button>
              ) : (
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={loading}
                  className={`px-5 py-2.5 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white ${
                    loading ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all`}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Getting Recommendation...
                    </>
                  ) : 'Get Recommendation'}
                </motion.button>
              )}
            </div>
          </form>

          {error && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-start gap-3"
            >
              <svg className="h-5 w-5 text-red-500 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <div>{error}</div>
            </motion.div>
          )}

          {recommendedDepartment && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 p-6 bg-gradient-to-r from-green-50 to-teal-50 border border-green-200 rounded-lg text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Recommended Department</h3>
              <p className="text-2xl font-bold text-green-600">{recommendedDepartment}</p>
              <p className="mt-3 text-gray-600">Based on your skills and interests, this department is the best fit for your academic journey.</p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default DepartmentRecommendationInput;