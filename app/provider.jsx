"use client"
import { UserDetailContext } from '@/context/UserDetailContext';
import { supabase, isDemoMode, demoData, setDemoUser } from '@/services/supabaseClient';
import React, { useState, useEffect, useContext } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

function Provider({ children }) {
    const [user, setUser] = useState();
    const router = useRouter();

    // Fetch user from Supabase and DB
    const fetchAndSetUser = async () => {
        try {
            // In demo mode, check if we have a current user
            if (isDemoMode) {
                const currentUser = demoData.currentUser;
                if (currentUser) {
                    setUser(currentUser);
                    return;
                }
                // Auto-login as recruiter for demo
                const demoRecruiter = demoData.users.find(u => u.role === 'recruiter');
                if (demoRecruiter) {
                    setDemoUser(demoRecruiter);
                    setUser(demoRecruiter);
                    console.log('Demo mode: Auto-logged in as', demoRecruiter.name);
                    return;
                }
                setUser(null);
                return;
            }

            const { data: { user: supaUser } } = await supabase.auth.getUser();
            if (!supaUser) {
                setUser(null);
                return;
            }
            let { data: users, error } = await supabase
                .from('users')
                .select('*')
                .eq('email', supaUser.email);
            if (error) {
                console.error("Error fetching user:", error);
                setUser(null);
                return;
            }
            if (users?.length === 0) {
                setUser(null);
                return;
            }
            
            // Check if user is banned
            if (users[0]?.banned) {
                await supabase.auth.signOut();
                toast.error('Your account has been banned. Please contact support for more information.');
                router.push('/login');
                setUser(null);
                return;
            }
            
            setUser(users[0]);
        } catch (error) {
            console.error("Fetch user error:", error);
            setUser(null);
        }
    };

    // Function to update user credits
    const updateUserCredits = async (newCredits) => {
        if (!user?.email) return;
        
        try {
            const { data, error } = await supabase
                .from('users')
                .update({ credits: newCredits })
                .eq('email', user.email)
                .select();
            
            if (!error && data?.[0]) {
                setUser(data[0]);
                return { success: true, data: data[0] };
            }
            return { success: false, error };
        } catch (error) {
            console.error('Error updating credits:', error);
            return { success: false, error };
        }
    };

    useEffect(() => {
        fetchAndSetUser(); // Initial fetch
        // Listen for auth state changes
        try {
            const { data: listener } = supabase.auth.onAuthStateChange((_event, _session) => {
                fetchAndSetUser();
            });
            return () => {
                listener?.subscription?.unsubscribe();
            };
        } catch (error) {
            console.error("Auth state change error:", error);
        }
    }, []);

    return (
        <UserDetailContext.Provider value={{ user, setUser, updateUserCredits }}>
            <div>{children}</div>
        </UserDetailContext.Provider>
    );
}

export default Provider;

export const useUser = () => {
    const context = useContext(UserDetailContext);
    return context;
}
