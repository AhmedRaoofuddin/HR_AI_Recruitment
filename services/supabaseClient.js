import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

// Check if we're in demo mode (no real Supabase configured)
export const isDemoMode = !supabaseUrl || supabaseUrl === 'https://placeholder.supabase.co' || supabaseUrl === '';

// Demo mode data - persisted in memory
export const demoData = {
  currentUser: null,
  users: [
    {
      id: 1,
      email: 'recruiter@demo.com',
      name: 'Demo Recruiter',
      role: 'recruiter',
      picture: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
      credits: 10,
      banned: false,
      created_at: new Date().toISOString()
    },
    {
      id: 2,
      email: 'candidate@demo.com',
      name: 'Demo Candidate',
      role: 'candidate',
      picture: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
      credits: 3,
      banned: false,
      created_at: new Date().toISOString()
    }
  ],
  interviews: [],
  interviewResults: []
};

// Simple mock for demo mode
const createMockSupabase = () => {
  return {
    auth: {
      getSession: async () => {
        if (demoData.currentUser) {
          return { 
            data: { 
              session: { 
                user: { 
                  id: demoData.currentUser.id, 
                  email: demoData.currentUser.email 
                } 
              } 
            }, 
            error: null 
          };
        }
        return { data: { session: null }, error: null };
      },
      getUser: async () => {
        if (demoData.currentUser) {
          return { 
            data: { 
              user: { 
                id: demoData.currentUser.id, 
                email: demoData.currentUser.email,
                user_metadata: { name: demoData.currentUser.name, role: demoData.currentUser.role }
              } 
            }, 
            error: null 
          };
        }
        return { data: { user: null }, error: null };
      },
      signInWithPassword: async ({ email, password }) => {
        const user = demoData.users.find(u => u.email.toLowerCase() === email.toLowerCase());
        if (user && password === 'demo123') {
          demoData.currentUser = user;
          return { 
            data: { 
              session: { user: { id: user.id, email: user.email } },
              user: { id: user.id, email: user.email, user_metadata: { name: user.name, role: user.role } }
            }, 
            error: null 
          };
        }
        return { data: { session: null, user: null }, error: { message: 'Invalid credentials. Use demo123 as password.' } };
      },
      signUp: async ({ email, password, options }) => {
        const exists = demoData.users.find(u => u.email.toLowerCase() === email.toLowerCase());
        if (exists) {
          return { data: null, error: { message: 'User already exists' } };
        }
        const newUser = {
          id: Date.now(),
          email: email.toLowerCase(),
          name: options?.data?.name || 'New User',
          role: options?.data?.role || 'candidate',
          picture: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
          credits: options?.data?.role === 'recruiter' ? 10 : 3,
          banned: false,
          created_at: new Date().toISOString()
        };
        demoData.users.push(newUser);
        demoData.currentUser = newUser;
        return { 
          data: { 
            user: { id: newUser.id, email: newUser.email, user_metadata: { name: newUser.name, role: newUser.role } },
            session: { user: { id: newUser.id, email: newUser.email } }
          }, 
          error: null 
        };
      },
      signOut: async () => {
        demoData.currentUser = null;
        return { error: null };
      },
      onAuthStateChange: (callback) => {
        return { data: { subscription: { unsubscribe: () => {} } } };
      }
    },
    from: (table) => {
      const getData = () => {
        if (table === 'users') return demoData.users;
        if (table === 'interviews') return demoData.interviews;
        if (table === 'interview_results') return demoData.interviewResults;
        return [];
      };

      return {
        select: (columns) => {
          let data = [...getData()];
          
          const chainable = {
            eq: (col, val) => {
              data = data.filter(item => item[col] === val);
              return chainable;
            },
            order: (col, opts) => {
              data.sort((a, b) => opts?.ascending ? (a[col] > b[col] ? 1 : -1) : (a[col] < b[col] ? 1 : -1));
              return chainable;
            },
            single: async () => {
              return { data: data[0] || null, error: data[0] ? null : { message: 'Not found' } };
            },
            then: (resolve) => {
              resolve({ data, error: null });
            }
          };
          return chainable;
        },
        insert: (newData) => {
          const items = Array.isArray(newData) ? newData : [newData];
          return {
            select: () => ({
              then: (resolve) => {
                if (table === 'users') demoData.users.push(...items);
                if (table === 'interviews') demoData.interviews.push(...items);
                if (table === 'interview_results') demoData.interviewResults.push(...items);
                resolve({ data: items, error: null });
              }
            }),
            then: (resolve) => {
              if (table === 'users') demoData.users.push(...items);
              if (table === 'interviews') demoData.interviews.push(...items);
              if (table === 'interview_results') demoData.interviewResults.push(...items);
              resolve({ data: null, error: null });
            }
          };
        },
        update: (updateData) => ({
          eq: (col, val) => ({
            select: () => ({
              then: (resolve) => {
                const arr = getData();
                const idx = arr.findIndex(item => item[col] === val);
                if (idx !== -1) {
                  arr[idx] = { ...arr[idx], ...updateData };
                  resolve({ data: [arr[idx]], error: null });
                } else {
                  resolve({ data: null, error: { message: 'Not found' } });
                }
              }
            }),
            then: (resolve) => {
              const arr = getData();
              const idx = arr.findIndex(item => item[col] === val);
              if (idx !== -1) arr[idx] = { ...arr[idx], ...updateData };
              resolve({ data: null, error: null });
            }
          })
        }),
        delete: () => ({
          eq: (col, val) => ({
            then: (resolve) => {
              if (table === 'users') demoData.users = demoData.users.filter(u => u[col] !== val);
              if (table === 'interviews') demoData.interviews = demoData.interviews.filter(i => i[col] !== val);
              if (table === 'interview_results') demoData.interviewResults = demoData.interviewResults.filter(r => r[col] !== val);
              resolve({ data: null, error: null });
            }
          })
        })
      };
    }
  };
};

// Export the appropriate client
export const supabase = isDemoMode 
  ? createMockSupabase() 
  : createClient(supabaseUrl, supabaseAnonKey);

// Helper to get current demo user
export const getDemoUser = () => demoData.currentUser;
export const setDemoUser = (user) => { demoData.currentUser = user; };
