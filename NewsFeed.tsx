import React, { useState } from 'react';
import { Post, Comment } from '../types';
import { HeartIcon } from './icons/HeartIcon';
import { CommentIcon } from './icons/CommentIcon';

interface PostCardProps {
    post: (Post & { restaurantName: string; restaurantImageUrl: string; });
    onLikePost: (postId: string) => void;
    onAddComment: (postId: string, text: string) => void;
    currentCustomerId: string;
}

const PostCard: React.FC<PostCardProps> = ({ post, onLikePost, onAddComment, currentCustomerId }) => {
    const [commentsVisible, setCommentsVisible] = useState(false);
    const [newComment, setNewComment] = useState('');
    const hasLiked = post.likes.includes(currentCustomerId);

    const handleCommentSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (newComment.trim()) {
            onAddComment(post.id, newComment.trim());
            setNewComment('');
        }
    };

    return (
        <div className="bg-slate-800 rounded-lg shadow-md p-5">
            <div className="flex items-center mb-4">
                <img src={post.restaurantImageUrl} alt={post.restaurantName} className="w-10 h-10 rounded-full object-cover mr-4" />
                <div>
                    <p className="font-bold text-white">{post.restaurantName}</p>
                    <p className="text-xs text-slate-400">{new Date(post.timestamp).toLocaleString()}</p>
                </div>
            </div>
            <p className="text-slate-300 whitespace-pre-wrap mb-4">{post.text}</p>
            <div className="flex justify-between items-center pt-3 border-t border-slate-700 text-slate-400">
                <button 
                    onClick={() => onLikePost(post.id)}
                    className={`flex items-center gap-2 text-sm hover:text-white transition-colors ${hasLiked ? 'text-red-500' : ''}`}
                    aria-label={hasLiked ? 'Unlike post' : 'Like post'}
                >
                    <HeartIcon className={`w-5 h-5 ${hasLiked ? 'fill-current' : ''}`} />
                    <span>{post.likes.length} Like{post.likes.length !== 1 && 's'}</span>
                </button>
                <button onClick={() => setCommentsVisible(!commentsVisible)} className="flex items-center gap-2 text-sm hover:text-white transition-colors">
                    <CommentIcon className="w-5 h-5" />
                    <span>{post.comments.length} Comment{post.comments.length !== 1 && 's'}</span>
                </button>
            </div>
            {commentsVisible && (
                <div className="mt-4 pt-4 border-t border-slate-700">
                    <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                        {post.comments.length > 0 ? post.comments.slice().sort((a,b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()).map(comment => (
                            <div key={comment.id} className="bg-slate-700/50 p-3 rounded-lg">
                                <p className="font-bold text-indigo-400 text-sm">{comment.customerName}</p>
                                <p className="text-slate-300 text-sm mt-1">{comment.text}</p>
                            </div>
                        )) : <p className="text-slate-500 text-sm text-center py-4">No comments yet.</p>}
                    </div>
                    <form onSubmit={handleCommentSubmit} className="flex gap-2 mt-4">
                        <input
                            type="text"
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder="Add a comment..."
                            className="flex-1 bg-slate-700 border border-slate-600 rounded-full py-2 px-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                        />
                        <button type="submit" className="bg-indigo-600 text-white font-semibold py-2 px-4 rounded-full text-sm hover:bg-indigo-500 disabled:bg-slate-600" disabled={!newComment.trim()}>
                            Post
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

interface NewsFeedProps {
    posts: (Post & { restaurantName: string; restaurantImageUrl: string; })[] | null;
    isLoading: boolean;
    onLikePost: (postId: string) => void;
    onAddComment: (postId: string, text: string) => void;
    currentCustomerId: string;
}

export const NewsFeed: React.FC<NewsFeedProps> = ({ posts, isLoading, onLikePost, onAddComment, currentCustomerId }) => {
    if (isLoading) {
        return (
            <div className="text-center py-16 text-slate-400 flex flex-col items-center">
                <div className="w-8 h-8 border-2 border-t-indigo-500 border-slate-600 rounded-full animate-spin mb-4"></div>
                <h3 className="text-xl font-semibold">Generating your personalized feed...</h3>
                <p className="mt-2">Our AI is finding the best updates for you!</p>
            </div>
        );
    }

    if (!posts || posts.length === 0) {
        return (
            <div className="text-center py-16 text-slate-400">
                <h3 className="text-xl font-semibold">Your News Feed is Empty</h3>
                <p className="mt-2">Follow some restaurants to see their latest updates here!</p>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            {posts.map(post => (
                <PostCard 
                    key={post.id} 
                    post={post}
                    onLikePost={onLikePost}
                    onAddComment={onAddComment}
                    currentCustomerId={currentCustomerId}
                />
            ))}
        </div>
    );
};