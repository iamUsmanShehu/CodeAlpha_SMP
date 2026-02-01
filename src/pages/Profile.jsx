import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import PostCard from '../components/PostCard';
import { Edit2, Check, X } from 'lucide-react';

const Profile = () => {
    const { currentUser, posts, updateProfile } = useAppContext();
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState({ name: currentUser?.name, bio: currentUser?.bio });

    const userPosts = posts.filter(p => p.userId === currentUser?.id);

    const handleSave = () => {
        updateProfile(editData);
        setIsEditing(false);
    };

    if (!currentUser) return null;

    return (
        <div className="container" style={{ paddingTop: '100px', maxWidth: '800px' }}>
            <div className="glass animate-fade-in" style={{
                padding: '2.5rem',
                borderRadius: '24px',
                marginBottom: '2rem',
                textAlign: 'center',
                position: 'relative'
            }}>
                <div style={{ position: 'relative', width: '120px', height: '120px', margin: '0 auto 1.5rem' }}>
                    <img
                        src={currentUser.avatar}
                        alt={currentUser.name}
                        style={{
                            width: '100%',
                            height: '100%',
                            borderRadius: '50%',
                            border: '4px solid var(--primary)',
                            padding: '4px'
                        }}
                    />
                </div>

                {isEditing ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '400px', margin: '0 auto' }}>
                        <input
                            value={editData.name}
                            onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                            style={{
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid var(--border)',
                                color: 'var(--text)',
                                padding: '0.75rem',
                                borderRadius: '8px',
                                fontSize: '1.2rem',
                                textAlign: 'center'
                            }}
                        />
                        <textarea
                            value={editData.bio}
                            onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                            style={{
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid var(--border)',
                                color: 'var(--text)',
                                padding: '0.75rem',
                                borderRadius: '8px',
                                minHeight: '80px',
                                resize: 'none',
                                textAlign: 'center'
                            }}
                        />
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                            <button onClick={handleSave} style={{ background: 'var(--primary)', color: 'white', padding: '0.5rem 1.5rem' }}>
                                <Check size={20} />
                            </button>
                            <button onClick={() => setIsEditing(false)} style={{ background: 'var(--surface)', color: 'white', padding: '0.5rem 1.5rem' }}>
                                <X size={20} />
                            </button>
                        </div>
                    </div>
                ) : (
                    <>
                        <h1 style={{ marginBottom: '0.5rem' }}>{currentUser.name}</h1>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>@{currentUser.username}</p>
                        <p style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>{currentUser.bio}</p>

                        <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', marginBottom: '2rem' }}>
                            <div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{userPosts.length}</div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Posts</div>
                            </div>
                            <div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{currentUser.followers.length}</div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Followers</div>
                            </div>
                            <div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{currentUser.following.length}</div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Following</div>
                            </div>
                        </div>

                        <button
                            onClick={() => setIsEditing(true)}
                            style={{
                                background: 'var(--surface)',
                                color: 'var(--text)',
                                padding: '0.6rem 1.5rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                margin: '0 auto'
                            }}
                        >
                            <Edit2 size={18} /> Edit Profile
                        </button>
                    </>
                )}
            </div>

            <h2 style={{ marginBottom: '1.5rem', paddingLeft: '1rem' }}>Your Posts</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingBottom: '2rem' }}>
                {userPosts.length > 0 ? (
                    userPosts.map(post => <PostCard key={post.id} post={post} />)
                ) : (
                    <div className="glass" style={{ padding: '3rem', textAlign: 'center', borderRadius: '16px', color: 'var(--text-muted)' }}>
                        No posts yet. Start sharing your thoughts!
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;
