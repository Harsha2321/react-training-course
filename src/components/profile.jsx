import "/src/css/profile.css";
export default function Profile({ user }) {
  return (
    <>
      <div className="profile-card">
        <h4>Name : {user.Name}</h4>
        <h4>Role : {user.Role}</h4>
        <h4>Department : {user.Department}</h4>
      </div>
    </>
  );
}
