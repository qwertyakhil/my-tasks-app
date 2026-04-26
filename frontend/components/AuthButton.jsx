"use client";
import { useAuth } from "@/components/AuthProvider";
import { auth, signInWithPopup, provider, signOut } from "@/lib/firebase";

export default function AuthButton() {
  const { user } = useAuth();

  const handleSignIn = async () => {
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error(error);
    }
  };

  if (user) {
    return (
      <button 
        onClick={handleSignOut}
        className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
      >
        Sign Out
      </button>
    );
  }

  return (
    <button 
      onClick={handleSignIn}
      className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors shadow-md"
    >
      Sign in with Google
    </button>
  );
}
