import React, { useContext } from 'react';
import { signInWithPopup, signOut } from 'firebase/auth';
import { AuthContext } from './AuthProvider';
import { auth, provider } from '../firebase';

export default function AuthControls(){
  const { user } = useContext(AuthContext);
  if(!user){
    return <button onClick={()=>signInWithPopup(auth, provider)}>Sign in with Google</button>;
  }
  return <button onClick={()=>signOut(auth)}>Sign out ({user.displayName})</button>;
}
