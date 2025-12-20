import PageBreadcrumb from "../components/common/PageBreadCrumb";
import UserMetaCard from "../components/UserProfile/UserMetaCard";
import UserInfoCard from "../components/UserProfile/UserInfoCard";
import UserAddressCard from "../components/UserProfile/UserAddressCard";
import PageMeta from "../components/common/PageMeta";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import userService from "../pages/ServicesImpl/userService";
import authService from "../pages/ServicesImpl/authService";
import { Users } from "../types";

export default function UserProfiles() {
  const navigate = useNavigate();
  const [user, setUser] = useState<Users | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) { 
      fetchFullUser(currentUser.id);
    } else { 
      navigate("/login");
      return;
    }
  }, [navigate]);

  const fetchFullUser = async (userId: string) => {
    try {
      const response = await userService.getUserById(userId);
      setUser(response);
    } catch (err) {
      setError("Failed to fetch full user profile");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateUserProfile = async (updatedData: Partial<Users>) => {
    try {
      if (user) {
        const updatedUser = { ...user, ...updatedData };
        await userService.updateUser(user.id, updatedUser);
        setUser(updatedUser); 
        const basicUser = {
          id: updatedUser.id,
          names: updatedUser.names,
          email: updatedUser.email,
          role: updatedUser.role,
          phoneNumber: updatedUser.phoneNumber,
          active: true
        };
        localStorage.setItem('user', JSON.stringify(basicUser));
      }
    } catch (err) {
      console.error("Failed to update user profile");
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error || !user) {
    return <div>Error: {error || "User not found"}</div>;
  }

  return (
    <>
      <PageMeta
        title="User Profile | SPay"
        description="User Profile page for SPay"
      />
      <PageBreadcrumb pageTitle="Profile" />
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
        <h3 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-7">
          Profile
        </h3>
        <div className="space-y-6">
          <UserMetaCard user={user} onUpdate={updateUserProfile} />
          <UserInfoCard user={user} onUpdate={updateUserProfile} />
          <UserAddressCard location={user.location} onUpdate={(location) => updateUserProfile({ location })} />
        </div>
      </div>
    </>
  );
}