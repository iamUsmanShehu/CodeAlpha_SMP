import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Heart, MessageCircle, Trash2, Send } from 'lucide-react';

const PostCard = ({ post }) => {
    const { users, currentUser, likePost, deletePost, addComment, followUser } = useAppContext();
    const [showComments, setShowComments] = useState(false);
    const [commentText, setCommentText] = useState('');

    const author = users.find(u => u.id === post.userId);
    const isLiked = post.likes.includes(currentUser?.id);

    const handleCommentSubmit = (e) => {
        e.preventDefault();
        if (commentText.trim()) {
            addComment(post.id, commentText);
            setCommentText('');
        }
    };

    return (
        <div className="glass animate-fade-in" style={{
            padding: '1.5rem',
            borderRadius: '16px',
            border: '1px solid var(--border)'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <img
                        src={author?.avatar}
                        alt={author?.name}
                        style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--surface-hover)' }}
                    />
                    <div>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <div style={{ fontWeight: '600' }}>{author?.name}</div>
                                {currentUser?.id !== post.userId && (
                                    <button
                                        onClick={() => followUser(post.userId)}
                                        style={{
                                            fontSize: '0.75rem',
                                            padding: '2px 8px',
                                            background: currentUser?.following.includes(post.userId) ? 'var(--surface)' : 'var(--primary)',
                                            color: 'white',
                                            borderRadius: '4px'
                                        }}
                                    >
                                        {currentUser?.following.includes(post.userId) ? 'Following' : 'Follow'}
                                    </button>
                                )}
                            </div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                @{author?.username} • {new Date(post.timestamp).toLocaleDateString()}
                            </div>
                        </div>
                    </div>
                </div>
                {currentUser?.id === post.userId && (
                    <button
                        onClick={() => deletePost(post.id)}
                        style={{ background: 'transparent', color: 'var(--text-muted)' }}
                    >
                        <Trash2 size={18} />
                    </button>
                )}
            </div>

            <p style={{ lineHeight: '1.6', marginBottom: '1.5rem', whiteSpace: 'pre-wrap' }}>
                {post.content}
            </p>

            <div style={{
                display: 'flex',
                gap: '1.5rem',
                paddingTop: '1rem',
                borderTop: '1px solid var(--border)',
                color: 'var(--text-muted)'
            }}>
                <button
                    onClick={() => likePost(post.id)}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        background: 'transparent',
                        color: isLiked ? 'var(--secondary)' : 'inherit',
                        transition: 'transform 0.2s ease'
                    }}
                    onMouseDown={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                    onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                    <Heart size={20} fill={isLiked ? 'var(--secondary)' : 'transparent'} />
                    <span>{post.likes.length}</span>
                </button>
                <button
                    onClick={() => setShowComments(!showComments)}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'transparent', color: 'inherit' }}
                >
                    <MessageCircle size={20} />
                    <span>{post.comments.length}</span>
                </button>
            </div>

            {
                showComments && (
                    <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px dashed var(--border)' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1rem' }}>
                            {post.comments.map(comment => {
                                const commentAuthor = users.find(u => u.id === comment.userId);
                                return (
                                    <div key={comment.id} style={{ display: 'flex', gap: '0.75rem' }}>
                                        <img
                                            src={commentAuthor?.avatar}
                                            alt={commentAuthor?.name}
                                            style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--surface-hover)' }}
                                        />
                                        <div style={{
                                            background: 'rgba(255,255,255,0.05)',
                                            padding: '0.75rem',
                                            borderRadius: '12px',
                                            flex: 1
                                        }}>
                                            <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{commentAuthor?.name}</div>
                                            <div style={{ fontSize: '0.9rem' }}>{comment.content}</div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        <form onSubmit={handleCommentSubmit} style={{ display: 'flex', gap: '0.5rem' }}>
                            <input
                                value={commentText}
                                onChange={(e) => setCommentText(e.target.value)}
                                placeholder="Write a comment..."
                                style={{
                                    flex: 1,
                                    background: 'rgba(255,255,255,0.05)',
                                    border: '1px solid var(--border)',
                                    borderRadius: '8px',
                                    padding: '0.5rem 1rem',
                                    color: 'var(--text)',
                                    outline: 'none'
                                }}
                            />
                            <button type="submit" style={{ background: 'var(--primary)', color: 'white', padding: '0.5rem' }}>
                                <Send size={18} />
                            </button>
                        </form>
                    </div>
                )
            }
        </div >
    );
};

// CSS variables injection for the component if needed, but using global var() is fine.
// Fixing the inline style for color: isLiked ? var(--secondary) : 'inherit' -> needs literal or style interpolation
const var_secondary = '#ec4899';

export default PostCard;
