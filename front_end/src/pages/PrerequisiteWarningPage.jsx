import React from "react";

function PrerequisiteWarningPage() {
	const warnings = [
		{
			course: "Data Structures",
			issue: "Low performance may affect Advanced Algorithms",
			recommendation: "Consider retaking or revising foundational concepts.",
		},
		{
			course: "Intro to Programming",
			issue: "Below average score detected",
			recommendation: "Review logic building and basic syntax.",
		},
	];
	return (
		<>
			<div className="p-6 max-w-5xl mx-auto">
				<h1 className="text-4xl text-center font-bold mb-4">
					📌 Prerequisite Warnings
				</h1>
				<p className="text-red-600 font-bold text-2xl mb-6">
					These are potential issues that could impact your academic path:
				</p>

				<div className="space-y-4">
					{warnings.map((item, idx) => (
						<div
							key={idx}
							className="bg-yellow-100 p-4 rounded border-[3px] border-red-500"
						>
							<h3 className="text-lg font-semibold">⚠️ {item.course}</h3>
							<p className="text-sm text-gray-700">{item.issue}</p>
							<p className="text-sm mt-1 text-gray-800 font-medium">
								Suggestion: {item.recommendation}
							</p>
						</div>
					))}
				</div>
			</div>
		</>
	);
}

export default PrerequisiteWarningPage;
