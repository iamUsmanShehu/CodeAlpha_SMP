import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
    const [users, setUsers] = useState(() => {
        const saved = localStorage.getItem('smp_users');
        return saved ? JSON.parse(saved) : [
            {
                id: '1',
                username: 'Usman',
                name: 'Usman Shehu',
                bio: 'Full Stack Developer',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Usman&topType=shortHair',
                followers: [],
                following: []
            },
            {
                id: '2',
                username: 'Nura',
                name: 'Nura Mustapha',
                bio: 'Explorer & Coffee Lover',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nura&topType=shortHair',
                followers: [],
                following: []
            },
            {
                id: '3',
                username: 'Mustafa',
                name: 'Mustapha Ibrahim',
                bio: 'Full Stack Developer',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mustafa&topType=shortHair',
                followers: [],
                following: []
            }
        ];
    });

    const [currentUser, setCurrentUser] = useState(() => {
        const saved = localStorage.getItem('smp_current_user');
        if (saved) return JSON.parse(saved);
        // Default to Musty for demo purposes
        return {
            id: '1',
            username: 'Usman',
            name: 'Usman Shehu',
            bio: 'Full Stack Developer',
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Usman&topType=shortHair',
            followers: [],
            following: []
        };
    });

    const [posts, setPosts] = useState(() => {
        const saved = localStorage.getItem('smp_posts');
        return saved ? JSON.parse(saved) : [
            {
                id: '101',
                userId: '1',
                content: 'Hello World! This is my first post on this amazing platform. 🚀',
                timestamp: new Date().toISOString(),
                likes: [],
                comments: []
            }
        ];
    });

    useEffect(() => {
        localStorage.setItem('smp_users', JSON.stringify(users));
    }, [users]);

    useEffect(() => {
        localStorage.setItem('smp_current_user', JSON.stringify(currentUser));
    }, [currentUser]);

    useEffect(() => {
        localStorage.setItem('smp_posts', JSON.stringify(posts));
    }, [posts]);

    // Auth Actions
    const login = (username, password) => {
        const user = users.find(u => u.username.toLowerCase() === username.toLowerCase());
        if (user) {
            setCurrentUser(user);
            return true;
        }
        return false;
    };

    const register = (userData) => {
        const newUser = {
            id: Date.now().toString(),
            ...userData,
            followers: [],
            following: [],
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.username}`
        };
        setUsers([...users, newUser]);
        setCurrentUser(newUser);
    };

    const logout = () => {
        setCurrentUser(null);
    };

    // Post Actions
    const createPost = (content) => {
        const newPost = {
            id: Date.now().toString(),
            userId: currentUser.id,
            content,
            timestamp: new Date().toISOString(),
            likes: [],
            comments: []
        };
        setPosts([newPost, ...posts]);
    };

    const deletePost = (postId) => {
        setPosts(posts.filter(p => p.id !== postId));
    };

    const likePost = (postId) => {
        setPosts(posts.map(p => {
            if (p.id === postId) {
                const liked = p.likes.includes(currentUser.id);
                const newLikes = liked
                    ? p.likes.filter(id => id !== currentUser.id)
                    : [...p.likes, currentUser.id];
                return { ...p, likes: newLikes };
            }
            return p;
        }));
    };

    const addComment = (postId, content) => {
        setPosts(posts.map(p => {
            if (p.id === postId) {
                const newComment = {
                    id: Date.now().toString(),
                    userId: currentUser.id,
                    content,
                    timestamp: new Date().toISOString()
                };
                return { ...p, comments: [...p.comments, newComment] };
            }
            return p;
        }));
    };

    // Social Actions
    const followUser = (targetUserId) => {
        if (targetUserId === currentUser.id) return;

        setUsers(users.map(u => {
            if (u.id === currentUser.id) {
                const following = u.following.includes(targetUserId)
                    ? u.following.filter(id => id !== targetUserId)
                    : [...u.following, targetUserId];
                return { ...u, following };
            }
            if (u.id === targetUserId) {
                const followers = u.followers.includes(currentUser.id)
                    ? u.followers.filter(id => id !== currentUser.id)
                    : [...u.followers, currentUser.id];
                return { ...u, followers };
            }
            return u;
        }));

        // Update currentUser state too
        const isFollowing = currentUser.following.includes(targetUserId);
        setCurrentUser({
            ...currentUser,
            following: isFollowing
                ? currentUser.following.filter(id => id !== targetUserId)
                : [...currentUser.following, targetUserId]
        });
    };

    const updateProfile = (updatedData) => {
        const updatedUser = { ...currentUser, ...updatedData };
        setUsers(users.map(u => u.id === currentUser.id ? updatedUser : u));
        setCurrentUser(updatedUser);
    };

    return (
        <AppContext.Provider value={{
            currentUser, users, posts,
            login, register, logout,
            createPost, deletePost, likePost, addComment,
            followUser, updateProfile
        }}>
            {children}
        </AppContext.Provider>
    );
};
