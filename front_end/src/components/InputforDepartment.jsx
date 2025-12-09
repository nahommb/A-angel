import React, { useState } from "react";
import axios from "axios"; // Make sure you have axios installed
import basepath from "./Url";

function DepartmentRecommendationInput() {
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
		Drawing_Design_Skills:""
	});

	const [recommendedDepartment, setRecommendedDepartment] = useState(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	const handleChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
		console.log(formData);
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setError("");
		setRecommendedDepartment(null);

		try {
			const response = await basepath.post("/ml/department-recommendation", formData); // change URL to your backend route
	console.log("ml response")
	console.log(response)
			setRecommendedDepartment(response.data.recommendation); // adjust to match your backend response
		} catch (err) {
			setError("Something went wrong while fetching recommendation.");
			console.error(err);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4 py-8">
			<form
				onSubmit={handleSubmit}
				className="w-full max-w-3xl bg-white p-8 rounded-xl shadow-lg space-y-6"
			>
				<h2 className="text-3xl font-bold text-center text-blue-500">
					Department Recommendation Form
				</h2>

				{/* 🔧 Your existing inputs go here, including those you've shared */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					{/* Age */}
					<div>
						<label className="block mb-1 text-sm font-medium text-gray-700">Age</label>
						<select
							name="Age"
							value={formData.Age}
							onChange={handleChange}
							className="block w-full border-[2px] border-blue-500 rounded-md shadow-sm focus:border-blue-500 p-2"
              // style={{ border: '2px solid rgb(66, 135, 245)' }}
							required
						>
							<option value="">Select age</option>
							{Array.from({ length: 10 }, (_, i) => 18 + i).map((age) => (
								<option key={age} value={age}>{age}</option>
							))}
						</select>
					</div>

					{/* Academic Assessment */}
          {/* //hjh */}
          	{/* Age */}
			  <div>
						<label className="block mb-1 text-sm font-medium text-gray-700">Total Academic Assessment (%)</label>
						<input
							type="text"
							name="Total_Academic_Assessment"
							value={formData.Total_Academic_Assessment}
							onChange={handleChange}
							className="block w-full border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
							placeholder="e.g. 75"
							required
						/>
					</div>
           {/* mathematics proficeinecy */}
		   <div>
						<label className="block mb-1 text-sm font-medium text-gray-700">Mathematics_Proficiency</label>
						<input
							type="text"
							name="Mathematics_Proficiency"
							value={formData.Mathematics_Proficiency}
							onChange={handleChange}
							className="block w-full border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
							placeholder="e.g. 75"
							required
						/>
					</div>
					{/* physics profieciency */}
					<div>
						<label className="block mb-1 text-sm font-medium text-gray-700">Physics_Proficiency</label>
						<input
							type="text"
							name="Physics_Proficiency"
							value={formData.Physics_Proficiency}
							onChange={handleChange}
							className="block w-full border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
							placeholder="e.g. 75"
							required
						/>
					</div>
					{/* Programming Experience */}
					<div>
						<label className="block mb-1 text-sm font-medium text-gray-700">Programming Experience</label>
						<select
							name="Programming_Experience"
							value={formData.Programming_Experience}
							onChange={handleChange}
							className="block w-full border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
							required
						>
							<option value="">Select experience</option>
							<option value="Beginner">Beginner</option>
							<option value="Intermediate">Intermediate</option>
							<option value="Advanced">Advanced</option>
						</select>
					</div>

					{/* problem solving ability */}
					<div>
						<label className="block mb-1 text-sm font-medium text-gray-700">problem solving ability</label>
						<select
							name="Problem_Solving_Ability"
							value={formData.Problem_Solving_Ability}
							onChange={handleChange}
							className="block w-full border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
							required
						>
							<option value="">rate your problem solving ability</option>
							<option value="1">1</option>
							<option value="2">2</option>
							<option value="3">3</option>
							<option value="4">4</option>
							<option value="5">5</option>
							 
						</select>
					</div>

					{/* technical skill interest */}
					<div>
						<label className="block mb-1 text-sm font-medium text-gray-700">Technical_Skill_Interest</label>
						<select
							name="Technical_Skill_Interest"
							value={formData.Technical_Skill_Interest}
							onChange={handleChange}
							className="block w-full border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
							required
						>
							<option value="">rate your technical skill interest</option>
							<option value="1">1</option>
							<option value="2">2</option>
							<option value="3">3</option>
							<option value="4">4</option>
							<option value="5">5</option>
							 
						</select>
					</div>
					{/* Creativity_level */}
					<div>
						<label className="block mb-1 text-sm font-medium text-gray-700">creativity level</label>
						<select
							name="Creativity_Level"
							value={formData.Creativity_Level}
							onChange={handleChange}
							className="block w-full border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
							required
						>
							<option value="">rate your Creativity_Level</option>
							<option value="1">1</option>
							<option value="2">2</option>
							<option value="3">3</option>
							<option value="4">4</option>
							<option value="5">5</option>
						</select>
					</div>
					{/* prefered worktype */}
					<div>
						<label className="block mb-1 text-sm font-medium text-gray-700">Preferred_Work_Type</label>
						<select
							name="Preferred_Work_Type"
							value={formData.Preferred_Work_Type}
							onChange={handleChange}
							className="block w-full border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
							required
						>
							<option value="">prefered work type</option>
							<option value="Any">any</option>
							<option value="Fieldwork">Fieldwork</option>
							<option value="Labwork">Labwork</option>
							<option value="Officework">Officework</option>
							
						</select>
					</div>
					{/* highscool background */}
					<div>
						<label className="block mb-1 text-sm font-medium text-gray-700">Preferred_Work_Type</label>
						<select
							name="High_School_Background"
							value={formData.High_School_Background}
							onChange={handleChange}
							className="block w-full border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
							required
						>
							<option value="">High_School_Background</option>
							<option value="Science">Science</option>
							<option value="Technical">Technical</option>
							<option value="other">Other</option>							
						</select>
					</div>
					{/* communication skill */}
					<div>
						<label className="block mb-1 text-sm font-medium text-gray-700">Communication_Skills</label>
						<select
							name="Communication_Skills"
							value={formData.Communication_Skills}
							onChange={handleChange}
							className="block w-full border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
							required
						>
							<option value="">rate your Communication_Skills</option>
							<option value="1">1</option>
							<option value="2">2</option>
							<option value="3">3</option>
							<option value="4">4</option>
							<option value="5">5</option>
							 
						</select>
					</div>
					{/* prefered future carrer */}
					<div>
						<label className="block mb-1 text-sm font-medium text-gray-700">problem solving ability</label>
						<select
							name="Preferred_Future_Career"
							value={formData.Preferred_Future_Career}
							onChange={handleChange}
							className="block w-full border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
							required
						>
							<option value="Developer">Developer</option>
							<option value="Engineer">Engineer</option>
							<option value="Enterpreneur">Enterpreneur</option>
							<option value="Researcher">Researcher</option>
						</select>
					</div>
					{/* location preference debugged */}
					<div>
						<label className="block mb-1 text-sm font-medium text-gray-700">Location_Preference</label>
						<select
							name="Location_Preference"
							value={formData.Location_Preference}
							onChange={handleChange}
							className="block w-full border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
							required
						>
							<option value="Rural">rural</option>
							<option value="Urban">Urban</option>
							<option value="NoPreference">No preference</option>
							{/* <option value="Researcher">Researcher</option> */}
						</select>
					</div>
					{/* location preference */}
					{/* <div>
						<label className="block mb-1 text-sm font-medium text-gray-700">location preference</label>
						<select
							name="Location_Preference"
							value={formData.Location_Preference}
							onChange={handleChange}
							className="block w-full border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
							required
						>
							<option value="Urban">Urban</option>
							<option value="Rural">Rural</option>
							<option value="NoPreference">NoPreference</option>
						</select>
					</div> */}
					{/* Drawing design skills */}
					<div>
						<label className="block mb-1 text-sm font-medium text-gray-700">Drawing_Design_Skills</label>
						<select
							name="Drawing_Design_Skills"
							value={formData.Drawing_Design_Skills}
							onChange={handleChange}
							className="block w-full border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
							required
						>
							<option value="">rate your Drawing_Design_Skills </option>
							<option value="1">1</option>
							<option value="2">2</option>
							<option value="3">3</option>
							<option value="4">4</option>
							<option value="5">5</option>
							 
						</select>
					</div>
					{/* climate science interest */}
					<div>
						<label className="block mb-1 text-sm font-medium text-gray-700">Climate_Science_Interest</label>
						<select
							name="Climate_Science_Interest"
							value={formData.Climate_Science_Interest}
							onChange={handleChange}
							className="block w-full border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
							required
						>
							<option value="">rate your Climate_Science_Interest </option>
							<option value="1">1</option>
							<option value="2">2</option>
							<option value="3">3</option>
							<option value="4">4</option>
							<option value="5">5</option>
							 
						</select>
					</div>
					{/* field survey interest */}
					<div>
						<label className="block mb-1 text-sm font-medium text-gray-700">Field_Survey_Interest</label>
						<select
							name="Field_Survey_Interest"
							value={formData.Field_Survey_Interest}
							onChange={handleChange}
							className="block w-full border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
							required
						>
							<option value="">are you interesyed in field survey </option>
							<option value="Yes">Yes</option>
							<option value="No">No</option>
							
						</select>
					</div>
					{/* Construction_Infrastructure_Interest */}
					<div>
						<label className="block mb-1 text-sm font-medium text-gray-700">Construction_Infrastructure_Interest</label>
						<select
							name="Construction_Infrastructure_Interest"
							value={formData.Construction_Infrastructure_Interest}
							onChange={handleChange}
							className="block w-full border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
							required
						>
							<option value="">rate your Construction_Infrastructure_Interest </option>
							<option value="1">1</option>
							<option value="2">2</option>
							<option value="3">3</option>
							<option value="4">4</option>
							<option value="5">5</option>
							 
							
						</select>
					</div>
				</div>

				<div className="flex justify-center">
					<button
						type="submit"
						className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition"
					>
						{loading ? "Loading..." : "Get Recommendation"}
					</button>
				</div>
			</form>

			{error && (
				<div className="mt-6 bg-red-100 text-red-800 px-4 py-2 rounded-md">
					{error}
				</div>
			)}

			{recommendedDepartment && (
				<div className="mt-6 bg-green-100 text-green-900 px-6 py-4 rounded-lg shadow-md w-full max-w-xl text-center">
					<h3 className="text-xl font-semibold">Recommended Department:</h3>
					<p className="text-2xl font-bold mt-2">{recommendedDepartment}</p>
				</div>
			)}
		</div>
	);
}

export default DepartmentRecommendationInput;
