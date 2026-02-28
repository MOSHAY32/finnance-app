import { useClerk, SignedIn } from '@clerk/clerk-react';

const LogoutButton = () => {
  const clerk = useClerk();

  return (
    <SignedIn>
      <button
        className="logout-btn"
        onClick={() => clerk.signOut({ redirectUrl: '/' })}
      >
        Logout
      </button>
    </SignedIn>
  );
};

export default LogoutButton;