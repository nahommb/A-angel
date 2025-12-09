const getuser = async () => {
	const token = JSON.parse(localStorage.getItem("user"));
	console.log("User from localStorage:", token);

	if (token) {
		const decodetoken = decodepayload(token);
		console.log("Decoded token:", decodetoken);

		// Check if token is expired
		const currentTime = Math.floor(Date.now() / 1000); // Current time in seconds
		if (decodetoken.exp < currentTime) {
			console.log("Token has expired. Logging out...");
			localStorage.removeItem("user");
			return {}; // Return empty object if token is expired
		}

		const user = {
			token: token,
			userId: decodetoken.userId,
			firstName: decodetoken.firstName,
			lastName: decodetoken.lastName,
			role: decodetoken.role,
			department:decodetoken.department,
			currentSemester:decodetoken.currentSemester,
			idNumber:decodetoken.idNumber,
			photoUrl:decodetoken.photoUrl
		};
		return user;
	} else {
		return {};
	}
};

//to decode token we use decoder
const decodepayload = (token) => {
	console.log("Token to decode:", token);
	const base64Url = token.split(".")[1];
	const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
	const jsonpayload = decodeURIComponent(
		atob(base64)
			.split("")
			.map((c) => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`)
			.join(""),
	);
	console.log("Decoded payload:", jsonpayload);
	return JSON.parse(jsonpayload);
};

export default getuser;
