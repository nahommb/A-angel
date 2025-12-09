import React from "react";
import { replace } from "react-router";

function DepartmentRecommendation() {
	// later to be replaced with real ML data
	const recommendedDept = {
		name: "Software Engineering",
		match: 92,
		reason:
			"Your strong scores in programming and systems analysis align well.",
	};

	return (
		<div className="p-6 max-w-4xl mx-auto cursor-pointer">
			<h1 className="text-2xl font-bold mb-4">🎓 Department Recommendation</h1>
			<div className="bg-white shadow-2xl p-6 rounded-lg">
				<h2 className="text-xl font-semibold">
					Recommended Department:{" "}
					<span className=" text-blue-500 font-bold">
						{recommendedDept.name}
					</span>{" "}
				</h2>
				<p className="text-gray-700 mt-2">
					Match Score:{" "}
					<span className="font-bold text-blue-600">
						{recommendedDept.match}%
					</span>
				</p>
				<p className="mt-2 text-sm text-gray-600">
					📌 Reason: {recommendedDept.reason}
				</p>
			</div>
		</div>
	);
}

export default DepartmentRecommendation;
