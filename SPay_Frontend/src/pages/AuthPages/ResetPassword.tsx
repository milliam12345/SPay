import React, { useState } from "react";
import PageMeta from "../../components/common/PageMeta";
import GridShape from "../../components/common/GridShape";
import { Button } from "../../components/ui/button";
import { useNavigate, useLocation } from "react-router";
import authService from "../ServicesImpl/authService";

export default function ResetPassword() {

    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email;
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            alert("Passwords do not match");
            return;
        }
        setLoading(true);
        setError(null);
        try {
            await authService.resetPassword(email, newPassword);
            alert("Password has been reset successfully.");
            navigate("/signin");
        } catch (err: any) {
            setError(err.response?.data?.message || "An error occurred during password reset.");
        } finally {
            setLoading(false);
        }     
    };

    return (
        <>
            <PageMeta
                title="Reset Password | SPay"
                description="Reset Password Page"
            />
            <div className="relative p-6 bg-white z-1 dark:bg-gray-900 sm:p-0">
                <div className="relative flex flex-col justify-center w-full h-screen lg:flex-row dark:bg-gray-900 sm:p-0">

                    {/* Form Section */}
                    <div className="flex items-center justify-center w-full px-4 lg:w-1/2 sm:px-6 lg:px-8">
                        <div className="w-full max-w-sm">
                            <div className="mb-8">
                                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
                                    Reset Password
                                </h1>
                                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                    Enter your new password below.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        New Password
                                    </label>
                                    <div className="mt-1">
                                        <input
                                            id="newPassword"
                                            name="newPassword"
                                            type="password"
                                            required
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-white/[0.03] dark:border-white/[0.05] dark:text-white"
                                            placeholder="Enter new password"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Confirm Password
                                    </label>
                                    <div className="mt-1">
                                        <input
                                            id="confirmPassword"
                                            name="confirmPassword"
                                            type="password"
                                            required
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-white/[0.03] dark:border-white/[0.05] dark:text-white"
                                            placeholder="Confirm new password"
                                        />
                                    </div>
                                </div>

                                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg">
                                    {loading ? "Resetting..." : "Reset Password"}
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
