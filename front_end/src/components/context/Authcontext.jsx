import { createContext, useState, useEffect, useContext } from "react";
import getuser from "../utility/decode";
// import getuser from "../Utility/decode";
const Authcontext = createContext();
const useAuth = () => {
	return useContext(Authcontext);
};
const AuthcontextProvider = ({ children }) => {
	const [islogged, setIslogged] = useState(false);
	const [role, setRole] = useState(null);
	const [currentuser, setCurrentUser] = useState(null);
	const [loading, setLoading] = useState(true);
	// const navigate= useNavigate();
	const logout = () => {
		localStorage.removeItem("user")
		setIslogged(false);
		setRole(null);
		setCurrentUser(null);
		// navigate("/login")
	};
	const value = { islogged, role, setIslogged, currentuser, loading,logout };
	useEffect(() => {
		const fetchUser = async () => {
			try {
				const response = await getuser();
				if (response.token) {
					setIslogged(true);
					setRole(response.role);
					setCurrentUser(response);
				} else {
					setIslogged(false);
				}
			} catch (error) {
				console.error("Error fetching user:", error);
			} finally {
				setLoading(false);
			}
		};

		fetchUser();
	}, []);
	
	return <Authcontext.Provider value={value}>{children}</Authcontext.Provider>;
};

export { Authcontext, useAuth, AuthcontextProvider };