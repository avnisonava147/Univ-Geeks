"use client";

import { useEffect, useState } from "react";
import { Heart, MessageCircle, Reply, Send, Trash2 } from "lucide-react";

type CommentItem = {
  id: string;
  authorId: string;
  author: string;
  text: string;
  createdAt: string;
  likes: number;
  liked: boolean;
  replies: CommentItem[];
};

type DiscussionData = { comments: CommentItem[] };

const makeId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

function getUserId() {
  let id = localStorage.getItem("univgeeks-student-id");
  if (!id) {
    id = makeId();
    localStorage.setItem("univgeeks-student-id", id);
  }
  return id;
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });
}

export function PaperLike({ paperId }: { paperId: string }) {
  const key = `univgeeks-paper-like-${paperId}`;
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "{}");
      setLikes(Number(saved.likes) || 0);
      setLiked(Boolean(saved.liked));
    } catch { setLikes(0); setLiked(false); }
    setLoaded(true);
  }, [key]);

  const toggleLike = () => {
    const nextLiked = !liked;
    const nextLikes = Math.max(0, likes + (nextLiked ? 1 : -1));
    setLiked(nextLiked);
    setLikes(nextLikes);
    try { localStorage.setItem(key, JSON.stringify({ liked: nextLiked, likes: nextLikes })); } catch {}
  };

  return (
    <button type="button" onClick={toggleLike} disabled={!loaded}
      className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition ${liked ? "border-rose-200 bg-rose-50 text-rose-600" : "border-slate-200 bg-white text-slate-600 hover:border-rose-200 hover:text-rose-600"}`}>
      <Heart size={17} fill={liked ? "currentColor" : "none"} />
      {liked ? "Liked" : "Like"} {likes}
    </button>
  );
}

export function PaperDiscussion({ discussionId }: { discussionId: string }) {
  const storageKey = `univgeeks-discussion-${discussionId}`;
  const [data, setData] = useState<DiscussionData>({ comments: [] });
  const [userId, setUserId] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [replyText, setReplyText] = useState("");
  const [replyTo, setReplyTo] = useState<string | null>(null);

  useEffect(() => {
    setUserId(getUserId());
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{\"comments\":[]}");
      setData({ comments: Array.isArray(saved.comments) ? saved.comments : [] });
    } catch { setData({ comments: [] }); }
    setLoaded(true);
  }, [storageKey]);

  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem(storageKey, JSON.stringify(data)); } catch {}
  }, [data, loaded, storageKey]);

  const addComment = () => {
    const text = commentText.trim();
    if (!text || !userId) return;
    const comment: CommentItem = { id: makeId(), authorId: userId, author: "Student", text, createdAt: new Date().toISOString(), likes: 0, liked: false, replies: [] };
    setData(current => ({ comments: [...current.comments, comment] }));
    setCommentText("");
  };

  const addReply = (commentId: string) => {
    const text = replyText.trim();
    if (!text || !userId) return;
    const reply: CommentItem = { id: makeId(), authorId: userId, author: "Student", text, createdAt: new Date().toISOString(), likes: 0, liked: false, replies: [] };
    setData(current => ({ comments: current.comments.map(c => c.id === commentId ? { ...c, replies: [...c.replies, reply] } : c) }));
    setReplyText(""); setReplyTo(null);
  };

  const deleteComment = (commentId: string) => {
    if (!window.confirm("Are you sure you want to delete this comment?")) return;
    setData(current => ({ comments: current.comments.filter(c => c.id !== commentId) }));
  };

  const deleteReply = (commentId: string, replyId: string) => {
    if (!window.confirm("Are you sure you want to delete this reply?")) return;
    setData(current => ({ comments: current.comments.map(c => c.id === commentId ? { ...c, replies: c.replies.filter(r => r.id !== replyId) } : c) }));
  };

  const toggleLike = (commentId: string, replyId?: string) => {
    setData(current => ({ comments: current.comments.map(c => {
      if (c.id !== commentId) return c;
      if (!replyId) return { ...c, liked: !c.liked, likes: Math.max(0, c.likes + (c.liked ? -1 : 1)) };
      return { ...c, replies: c.replies.map(r => r.id === replyId ? { ...r, liked: !r.liked, likes: Math.max(0, r.likes + (r.liked ? -1 : 1)) } : r) };
    }) }));
  };

  const renderReply = (reply: CommentItem, parentId: string) => (
    <div key={reply.id} className="ml-5 border-l-2 border-blue-100 pl-4 sm:ml-8">
      <div className="rounded-xl bg-slate-50 p-4">
        <div className="flex items-center justify-between gap-3"><span className="text-sm font-bold text-slate-800">{reply.author}</span><span className="text-xs text-slate-400">{formatDate(reply.createdAt)}</span></div>
        <p className="mt-2 whitespace-pre-wrap break-words text-sm text-slate-700">{reply.text}</p>
        <div className="mt-3 flex items-center gap-4">
          <button type="button" onClick={() => toggleLike(parentId, reply.id)} className={`inline-flex items-center gap-1.5 text-xs font-semibold ${reply.liked ? "text-rose-600" : "text-slate-500 hover:text-rose-600"}`}><Heart size={15} fill={reply.liked ? "currentColor" : "none"} />{reply.likes}</button>
          {reply.authorId === userId && <button type="button" onClick={() => deleteReply(parentId, reply.id)} className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-red-600"><Trash2 size={14} /> Delete</button>}
        </div>
      </div>
    </div>
  );

  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="text-xl font-extrabold text-[#092653]">Student Discussion</h3><p className="mt-1 text-sm text-slate-500">Share doubts, answers and helpful tips with other students.</p></div><span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-2 text-sm font-bold text-blue-700"><MessageCircle size={16} />{data.comments.length} Comments</span></div>
      <div className="mt-5 flex gap-2"><input value={commentText} onChange={e => setCommentText(e.target.value)} onKeyDown={e => { if (e.key === "Enter") addComment(); }} maxLength={1000} placeholder="Write your comment..." className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400" /><button type="button" onClick={addComment} disabled={!loaded || !commentText.trim()} className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-40"><Send size={16} /> Post</button></div>
      <div className="mt-5 space-y-4">
        {data.comments.length === 0 ? <div className="rounded-xl border border-dashed border-slate-200 px-4 py-8 text-center"><MessageCircle className="mx-auto text-slate-300" size={28} /><p className="mt-2 text-sm font-semibold text-slate-500">No comments yet</p><p className="mt-1 text-xs text-slate-400">Be the first to start the discussion!</p></div> : data.comments.map(comment => (
          <div key={comment.id} className="space-y-3"><div className="rounded-xl bg-slate-50 p-4"><div className="flex items-center justify-between gap-3"><span className="text-sm font-bold text-slate-800">{comment.author}</span><span className="text-xs text-slate-400">{formatDate(comment.createdAt)}</span></div><p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">{comment.text}</p><div className="mt-3 flex flex-wrap items-center gap-4"><button type="button" onClick={() => toggleLike(comment.id)} className={`inline-flex items-center gap-1.5 text-xs font-semibold ${comment.liked ? "text-rose-600" : "text-slate-500 hover:text-rose-600"}`}><Heart size={15} fill={comment.liked ? "currentColor" : "none"} />{comment.likes}</button><button type="button" onClick={() => { setReplyTo(replyTo === comment.id ? null : comment.id); setReplyText(""); }} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-600"><Reply size={15} /> Reply</button>{comment.authorId === userId && <button type="button" onClick={() => deleteComment(comment.id)} className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-red-600"><Trash2 size={14} /> Delete</button>}</div>
          {replyTo === comment.id && <div className="mt-3 flex gap-2"><input value={replyText} onChange={e => setReplyText(e.target.value)} onKeyDown={e => { if (e.key === "Enter") addReply(comment.id); }} maxLength={1000} placeholder="Write a reply..." className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-400" /><button type="button" onClick={() => addReply(comment.id)} disabled={!replyText.trim()} className="rounded-lg bg-blue-600 px-3 text-white hover:bg-blue-700 disabled:opacity-40"><Send size={16} /></button></div>}</div>{comment.replies.map(reply => renderReply(reply, comment.id))}</div>
        ))}
      </div>
    </section>
  );
}
