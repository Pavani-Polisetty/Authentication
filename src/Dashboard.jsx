import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";
import { useNavigate } from "react-router-dom";
import "./dashboard.css";

function Dashboard() {
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const getProfile = async () => {
      // Get logged-in user
      const { data: userData } = await supabase.auth.getUser();

      if (!userData?.user) {
        navigate("/login");
        return;
      }

      // Fetch profile data
      const { data, error } = await supabase
        .from("profiles")
        .select("username, phone, email")
        .eq("id", userData.user.id)
        .single();

      if (error) {
        console.log(error);
      } else {
        setProfile(data);
      }
    };

    getProfile();
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  if (!profile) return <p>Loading...</p>;

  return (
    <div className="dashboard-container">
      <div className="profile-card">
        <h2>Welcome, {profile.username}</h2>

        <div className="profile-info">
          <strong>Email:</strong> {profile.email}
        </div>

        <div className="profile-info">
          <strong>Phone:</strong> {profile.phone}
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
