import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import PostCard from '../components/PostCard';
import { Send } from 'lucide-react';

const Feed = () => {
    const { posts, createPost, currentUser, users, followUser } = useAppContext();
    const [newPost, setNewPost] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (newPost.trim()) {
            createPost(newPost);
            setNewPost('');
        }
    };

    return (
        <div className="container" style={{ paddingTop: '80px', display: 'flex', gap: '2rem', justifyContent: 'center' }}>
            <div style={{ flex: 1, maxWidth: '600px' }}>
                <div className="glass animate-fade-in" style={{
                    padding: '1.5rem',
                    borderRadius: '16px',
                    marginBottom: '2rem'
                }}>
                    <form onSubmit={handleSubmit}>
                        <textarea
                            value={newPost}
                            onChange={(e) => setNewPost(e.target.value)}
                            placeholder={`What's on your mind, ${currentUser?.name}?`}
                            style={{
                                width: '100%',
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid var(--border)',
                                borderRadius: '12px',
                                padding: '1rem',
                                color: 'var(--text)',
                                minHeight: '100px',
                                resize: 'none',
                                outline: 'none',
                                marginBottom: '1rem'
                            }}
                        />
                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                            <button type="submit" style={{
                                background: 'var(--primary)',
                                color: 'white',
                                padding: '0.6rem 1.5rem',
                                fontWeight: '600',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}>
                                Post <Send size={18} />
                            </button>
                        </div>
                    </form>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingBottom: '2rem' }}>
                    {posts.map(post => (
                        <PostCard key={post.id} post={post} />
                    ))}
                </div>
            </div>

            <div className="glass" style={{
                width: '300px',
                height: 'fit-content',
                padding: '1.5rem',
                borderRadius: '16px',
                position: 'sticky',
                top: '100px',
                display: 'block' // Visible by default on desktop
            }}>
                <h3 style={{ marginBottom: '1.5rem' }}>Suggested Creators</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {users.filter(u => u.id !== currentUser?.id).map(user => (
                        <div key={user.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                                <img src={user.avatar} style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
                                <div style={{ fontSize: '0.9rem', fontWeight: '500' }}>{user.name}</div>
                            </div>
                            <button
                                onClick={() => followUser(user.id)}
                                style={{
                                    fontSize: '0.75rem',
                                    padding: '4px 10px',
                                    background: currentUser?.following.includes(user.id) ? 'var(--surface)' : 'var(--primary)',
                                    color: 'white'
                                }}
                            >
                                {currentUser?.following.includes(user.id) ? 'Unfollow' : 'Follow'}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Feed;
