import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import PageMeta from "../../components/common/PageMeta";
import GridShape from "../../components/common/GridShape";
import { Button } from "../../components/ui/button";
import authServic from "../ServicesImpl/authService";
import authService from "../ServicesImpl/authService";

export default function OTP() {
    const [otp, setOtp] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();
    const location = useLocation();

    const email = location.state?.email;
    const flow = location.state?.flow || "signin";

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            if (!email) {
                throw new Error("Email not found.");
            }
            if (flow === "reset-password") {
                await authService.verifyResetOtp(email, otp);
                navigate("/auth/reset-password", { state: { email } });
            } else {
                await authService.verifyLoginOtp(email, otp);
                navigate("/");
            }
        } catch (err: any) {
            setError(err.response?.data?.message || "An error occurred during OTP verification.");
        } finally {
            setLoading(false);
        }
    };


    return (
        <>
            <PageMeta
                title="OTP Verification | SPay"
                description="OTP Verification Page"
            />
            <div className="relative p-6 bg-white z-1 dark:bg-gray-900 sm:p-0">
                <div className="relative flex flex-col justify-center w-full h-screen lg:flex-row dark:bg-gray-900 sm:p-0">

                    {/* Form Section */}
                    <div className="flex items-center justify-center w-full px-4 lg:w-1/2 sm:px-6 lg:px-8">
                        <div className="w-full max-w-sm">
                            <div className="mb-8">
                                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
                                    OTP Verification
                                </h1>
                                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                    Enter the verification code sent to your email.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="otp" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Verification Code
                                    </label>
                                    <div className="mt-1">
                                        <input
                                            id="otp"
                                            name="otp"
                                            type="text"
                                            required
                                            value={otp}
                                            onChange={(e) => setOtp(e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-white/[0.03] dark:border-white/[0.05] dark:text-white tracking-widest text-center text-lg"
                                            placeholder="Enter OTP"
                                        />
                                    </div>
                                </div>

                                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg">
                                    Verify Code
                                </Button>
                                {error && (
                                    <p className="text-red-600 text-sm mt-2 text-center">
                                        {error}
                                    </p>
                                )}


                            </form>
                        </div>
                    </div>

                    {/* Image Section */}
                    <div
                        className="items-center hidden w-full h-full lg:w-1/2 lg:grid bg-cover bg-center bg-no-repeat relative"
                        style={{ backgroundImage: "url('/images/bk.jpeg')" }}
                    >
                        <div className="absolute inset-0 bg-black/20"></div>
                        <div className="relative flex items-center justify-center z-1">
                            <GridShape />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
