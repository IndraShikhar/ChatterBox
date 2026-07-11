import axios from "./axios"

export const loginUser = async (data) => {
    const result = await axios.post('/auth/login', data)
    return result.data;
}


export const registerUser = async (data) => {
    const result = await axios.post('/auth/register', data)
    return result.data;
}

export const verifyOnboardingToken = async (onboardingToken) => {
    const result = await axios.get(`/auth/onboard/${onboardingToken}`)
    return result.data;
}

export const onboardUser = async (onboardingToken, data) => {
    const result = await axios.post(`/auth/onboard/${onboardingToken}`, data, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    })
    return result.data;
}