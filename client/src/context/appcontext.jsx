import { useAuth, useClerk, useUser } from "@clerk/clerk-react";
import { useState, createContext } from "react";
import axios from 'axios';
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AppContext = createContext();

const AppContextProvider = (props) => {
    const [credit, setCredit] = useState(false);
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const { getToken } = useAuth();
    const [image, setImage] = useState(false);
    const [resultImage, setResultImage] = useState(false);
    const { isSignedIn } = useUser();
    const { openSignIn } = useClerk();
    const navigate = useNavigate();

    const loadCreditData = async () => {
        try {
            const token = await getToken();
            const { data } = await axios.get(`${backendUrl}/api/user/credits`, {
                headers: { token }
            });
            if (data.success) {
                setCredit(data.credits);
                console.log(data.credits);
            }
        } catch (error) {
            console.log(error.message);
            toast.error(error.message);
        }
    };

   // In your context or component
const BuyCredit = async () => {
  try {
    if (!isSignedIn) return openSignIn();

    const token = await getToken(); // get Clerk JWT token

    const response = await axios.post(
      `${backendUrl}/api/user/buy-credit`,
      {}, // No need to pass clerkId
      {
        headers: {
          token, // ✅ send token in headers
        },
      }
    );

    if (response.data.success) {
      setCredit(response.data.creditBalance); // Optional
      toast.success(response.data.message); // If you're using toast
    }
  } catch (error) {
    console.error("Frontend Buy Credit Error:", error?.response?.data || error.message);
    toast.error("Failed to buy credits"); // Optional
  }
};



    const Removebg = async (image) => {
        try {
            if (!isSignedIn) return openSignIn();

            setImage(image);
            setResultImage(false);

            navigate('/result');

            const token = await getToken();
            const formData = new FormData();
            if (image) formData.append('image', image);

            const { data } = await axios.post(`${backendUrl}/api/image/remove-bg`, formData, {
                headers: {
                    token,
                    'Content-Type': 'multipart/form-data'
                }
            });

            if (data.success) {
                setResultImage(data.resultImage);
                if (data.creditBalance !== undefined) setCredit(data.creditBalance);
            } else {
                toast.error(data.message);
                if (data.creditBalance !== undefined) setCredit(data.creditBalance);
                if (data.creditBalance === 0) navigate('/buy-credit');
            }
        } catch (error) {
            console.log(error.message);
            toast.error(error.message);
        }
    };

    const value = {
        credit, setCredit,
        loadCreditData,
        backendUrl,
        image, setImage,
        Removebg,
        resultImage,setResultImage,
        BuyCredit
    };

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    );
};

export { AppContextProvider, AppContext };
