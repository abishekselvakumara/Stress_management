    import React, { createContext, useContext, useState, useEffect } from 'react';
    import { 
      signInWithEmailAndPassword, 
      createUserWithEmailAndPassword,
      signInWithPopup,
      signOut,
      onAuthStateChanged
    } from 'firebase/auth';
    import { auth, googleProvider } from "./firebase/config";


    const AuthContext = createContext();

    export function useAuth() {
      return useContext(AuthContext);
    }

    export function AuthProvider({ children }) {
      const [user, setUser] = useState(null);
      const [loading, setLoading] = useState(true);

      useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
          setUser(user);
          setLoading(false);
        });

        return unsubscribe;
      }, []);

      const signUp = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
      };

      const signIn = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
      };

      const signInWithGoogle = () => {
        return signInWithPopup(auth, googleProvider);
      };

      const logout = () => {
        return signOut(auth);
      };

      const value = {
        user,
        signUp,
        signIn,
        signInWithGoogle,
        logout
      };

      return (
        <AuthContext.Provider value={value}>
          {!loading && children}
        </AuthContext.Provider>
      );
    }