/**
 * Design: Mobile-First Korean Travel App with Collaborative Editing
 * - Single column layout, large tap targets for elderly users
 * - Sticky day navigation bar at top
 * - Vertical timeline for each day
 * - Expandable attraction cards with map + restaurant drawer
 * - "+ Add" buttons on each day for family members to contribute
 * - Colors: White bg, #1A1A2E dark, #D94F3D Korean red, #4ECDC4 mint
 */

import { useState, useRef, useEffect, useMemo } from "react";
import { itinerary, tripInfo, type DayPlan, type Attraction } from "@/data/itinerary";
import {
  MapPin,
  UtensilsCrossed,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Plane,
  Calendar,
  Users,
  House,
  Plus,
  Trash2,
  StickyNote,
  X,
  Check,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

// ── Types ──────────────────────────────────────────────────────────────────

interface UserAttraction {
  id: number;
  dayNumber: number;
  name: string;
  nameCn: string;
  time: string;
  duration: string;
  description: string | null;
  tips: string | null;
  mapUrl: string;
  tags: string;
  icon: string;
  addedBy: string;
  createdAt: Date;
}

interface UserRestaurant {
  id: number;
  dayNumber: number;
  attractionId: string;
  name: string;
  nameCn: string;
  type: string;
  priceRange: string;
  note: string | null;
  mapUrl: string;
  addedBy: string;
  createdAt: Date;
}

interface UserNote {
  id: number;
  dayNumber: number;
  note: string;
  addedBy: string;
  createdAt: Date;
}

// ── Helpers ────────────────────────────────────────────────────────────────

const tagColors: Record<string, string> = {
  "長者友善": "bg-emerald-100 text-emerald-700",
  "幼童友善": "bg-blue-100 text-blue-700",
  "室內": "bg-purple-100 text-purple-700",
  "冷氣": "bg-sky-100 text-sky-700",
  "傳統市場": "bg-amber-100 text-amber-700",
  "美食": "bg-orange-100 text-orange-700",
  "文化古蹟": "bg-rose-100 text-rose-700",
  "海灘": "bg-cyan-100 text-cyan-700",
  "自然": "bg-green-100 text-green-700",
  "青少年": "bg-indigo-100 text-indigo-700",
  "交通": "bg-gray-100 text-gray-600",
  default: "bg-gray-100 text-gray-600",
};

function getTagColor(tag: string) {
  return tagColors[tag] || tagColors["default"];
}

function getCityColor(city: string) {
  if (city === "首爾") return "bg-[#D94F3D] text-white";
  if (city === "濟州") return "bg-[#4ECDC4] text-white";
  return "bg-gray-400 text-white";
}

function getCityBg(city: string) {
  if (city === "首爾") return "from-[#D94F3D]/10 to-transparent";
  if (city === "濟州") return "from-[#4ECDC4]/10 to-transparent";
  return "from-gray-100 to-transparent";
}

// ── Vote Bar Component ────────────────────────────────────────────────────

function VoteBar({
  attractionId,
  allVotes,
  onVoteChange,
}: {
  attractionId: string;
  allVotes: Array<{ id: number; attractionId: string; voteType: "up" | "down"; voterName: string; createdAt: Date }>;
  onVoteChange: () => void;
}) {
  const [showInput, setShowInput] = useState(false);
  const [voterName, setVoterName] = useState(() => localStorage.getItem("voterName") || "");
  const [pendingVote, setPendingVote] = useState<"up" | "down" | null>(null);

  const myVotes = allVotes.filter((v) => v.attractionId === attractionId);
  const upVotes = myVotes.filter((v) => v.voteType === "up");
  const downVotes = myVotes.filter((v) => v.voteType === "down");

  const myVote = voterName ? myVotes.find((v) => v.voterName === voterName) : null;

  const voteMutation = trpc.itinerary.vote.useMutation({
    onSuccess: () => { onVoteChange(); setShowInput(false); toast.success("投票成功！"); },
    onError: () => toast.error("投票失敗，請再試"),
  });
  const unvoteMutation = trpc.itinerary.unvote.useMutation({
    onSuccess: () => { onVoteChange(); toast.success("已取消投票"); },
    onError: () => toast.error("取消失敗，請再試"),
  });

  const handleVoteClick = (type: "up" | "down") => {
    if (myVote?.voteType === type) {
      // Toggle off
      unvoteMutation.mutate({ attractionId, voterName });
      return;
    }
    if (!voterName) {
      setPendingVote(type);
      setShowInput(true);
      return;
    }
    voteMutation.mutate({ attractionId, voteType: type, voterName });
  };

  const handleNameConfirm = () => {
    if (!voterName.trim()) return toast.error("請輸入你的名字");
    localStorage.setItem("voterName", voterName);
    if (pendingVote) {
      voteMutation.mutate({ attractionId, voteType: pendingVote, voterName });
      setPendingVote(null);
    }
  };

  return (
    <div className="mt-3 pt-3 border-t border-gray-100">
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-500 font-medium">家族投票：</span>
        <button
          onClick={(e) => { e.stopPropagation(); handleVoteClick("up"); }}
          disabled={voteMutation.isPending || unvoteMutation.isPending}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold transition-all active:scale-95 ${
            myVote?.voteType === "up"
              ? "bg-emerald-500 text-white shadow-sm"
              : "bg-emerald-50 text-emerald-700 border border-emerald-200"
          }`}
        >
          <ThumbsUp size={14} />
          <span>{upVotes.length}</span>
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); handleVoteClick("down"); }}
          disabled={voteMutation.isPending || unvoteMutation.isPending}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold transition-all active:scale-95 ${
            myVote?.voteType === "down"
              ? "bg-red-500 text-white shadow-sm"
              : "bg-red-50 text-red-600 border border-red-200"
          }`}
        >
          <ThumbsDown size={14} />
          <span>{downVotes.length}</span>
        </button>
        {myVotes.length > 0 && (
          <div className="ml-auto flex flex-wrap gap-1">
            {upVotes.map((v) => (
              <span key={v.id} className="text-xs bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full">{v.voterName} 👍</span>
            ))}
            {downVotes.map((v) => (
              <span key={v.id} className="text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full">{v.voterName} 👎</span>
            ))}
          </div>
        )}
      </div>
      <AnimatePresence>
        {showInput && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="flex gap-2 mt-2">
              <input
                className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#D94F3D]"
                placeholder="你的名字（例：阿爸）"
                value={voterName}
                onChange={(e) => setVoterName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleNameConfirm()}
                autoFocus
              />
              <button
                onClick={handleNameConfirm}
                className="bg-[#D94F3D] text-white px-4 py-2 rounded-xl text-sm font-bold active:opacity-80"
              >
                確認
              </button>
              <button
                onClick={() => { setShowInput(false); setPendingVote(null); }}
                className="p-2 rounded-xl bg-gray-100 text-gray-500 active:bg-gray-200"
              >
                <X size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Add Attraction Modal ───────────────────────────────────────────────────

function AddAttractionModal({
  dayNumber,
  onClose,
  onAdded,
}: {
  dayNumber: number;
  onClose: () => void;
  onAdded: () => void;
}) {
  const [form, setForm] = useState({
    nameCn: "",
    name: "",
    time: "",
    duration: "",
    description: "",
    mapUrl: "",
    addedBy: "",
    icon: "📍",
  });

  const addMutation = trpc.itinerary.addAttraction.useMutation({
    onSuccess: () => {
      toast.success("景點已新增！");
      onAdded();
      onClose();
    },
    onError: () => toast.error("新增失敗，請再試"),
  });

  const handleSubmit = () => {
    if (!form.nameCn.trim()) return toast.error("請填寫景點名稱");
    addMutation.mutate({
      dayNumber,
      nameCn: form.nameCn,
      name: form.name || form.nameCn,
      time: form.time,
      duration: form.duration,
      description: form.description || undefined,
      mapUrl: form.mapUrl,
      addedBy: form.addedBy || "家族成員",
      icon: form.icon,
      tags: [],
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="w-full max-w-lg bg-white rounded-t-3xl p-6 pb-10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-xl font-bold text-gray-900">➕ 新增景點</h3>
          <button onClick={onClose} className="p-2 rounded-full bg-gray-100 active:bg-gray-200">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-1">景點名稱 *</label>
            <input
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-[#D94F3D]"
              placeholder="例：弘大街頭表演"
              value={form.nameCn}
              onChange={(e) => setForm({ ...form, nameCn: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-1">時間</label>
              <input
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-[#D94F3D]"
                placeholder="例：15:00"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-1">所需時間</label>
              <input
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-[#D94F3D]"
                placeholder="例：1小時"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-1">備注說明</label>
            <textarea
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-[#D94F3D] resize-none"
              rows={3}
              placeholder="例：青少年特別想去的地方，記得帶相機"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-1">Google Maps 連結</label>
            <input
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-[#D94F3D]"
              placeholder="https://maps.app.goo.gl/..."
              value={form.mapUrl}
              onChange={(e) => setForm({ ...form, mapUrl: e.target.value })}
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-1">你的名字</label>
            <input
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-[#D94F3D]"
              placeholder="例：阿爸、阿媽"
              value={form.addedBy}
              onChange={(e) => setForm({ ...form, addedBy: e.target.value })}
            />
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={addMutation.isPending}
          className="w-full mt-5 bg-[#D94F3D] text-white py-4 rounded-2xl font-bold text-lg active:opacity-80 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {addMutation.isPending ? "新增中..." : (
            <><Check size={20} /> 確認新增</>
          )}
        </button>
      </motion.div>
    </div>
  );
}

// ── Add Restaurant Modal ───────────────────────────────────────────────────

function AddRestaurantModal({
  dayNumber,
  onClose,
  onAdded,
}: {
  dayNumber: number;
  onClose: () => void;
  onAdded: () => void;
}) {
  const [form, setForm] = useState({
    nameCn: "",
    name: "",
    type: "",
    priceRange: "",
    note: "",
    mapUrl: "",
    addedBy: "",
  });

  const addMutation = trpc.itinerary.addRestaurant.useMutation({
    onSuccess: () => {
      toast.success("餐廳已新增！");
      onAdded();
      onClose();
    },
    onError: () => toast.error("新增失敗，請再試"),
  });

  const handleSubmit = () => {
    if (!form.nameCn.trim()) return toast.error("請填寫餐廳名稱");
    addMutation.mutate({
      dayNumber,
      nameCn: form.nameCn,
      name: form.name || form.nameCn,
      type: form.type,
      priceRange: form.priceRange,
      note: form.note || undefined,
      mapUrl: form.mapUrl,
      addedBy: form.addedBy || "家族成員",
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="w-full max-w-lg bg-white rounded-t-3xl p-6 pb-10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-xl font-bold text-gray-900">🍽️ 新增餐廳</h3>
          <button onClick={onClose} className="p-2 rounded-full bg-gray-100 active:bg-gray-200">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-1">餐廳名稱 *</label>
            <input
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-orange-400"
              placeholder="例：弘大炸雞店"
              value={form.nameCn}
              onChange={(e) => setForm({ ...form, nameCn: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-1">類型</label>
              <input
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-orange-400"
                placeholder="例：韓式炸雞"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-1">價格</label>
              <input
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-orange-400"
                placeholder="例：₩15,000/人"
                value={form.priceRange}
                onChange={(e) => setForm({ ...form, priceRange: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-1">備注</label>
            <textarea
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none"
              rows={2}
              placeholder="例：阿爸最愛的炸雞，必點原味！"
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-1">Google Maps 連結</label>
            <input
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-orange-400"
              placeholder="https://maps.app.goo.gl/..."
              value={form.mapUrl}
              onChange={(e) => setForm({ ...form, mapUrl: e.target.value })}
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-1">你的名字</label>
            <input
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-orange-400"
              placeholder="例：阿爸、阿媽"
              value={form.addedBy}
              onChange={(e) => setForm({ ...form, addedBy: e.target.value })}
            />
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={addMutation.isPending}
          className="w-full mt-5 bg-orange-500 text-white py-4 rounded-2xl font-bold text-lg active:opacity-80 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {addMutation.isPending ? "新增中..." : (
            <><Check size={20} /> 確認新增</>
          )}
        </button>
      </motion.div>
    </div>
  );
}

// ── Add Note Modal ─────────────────────────────────────────────────────────

function AddNoteModal({
  dayNumber,
  onClose,
  onAdded,
}: {
  dayNumber: number;
  onClose: () => void;
  onAdded: () => void;
}) {
  const [note, setNote] = useState("");
  const [addedBy, setAddedBy] = useState("");

  const addMutation = trpc.itinerary.addNote.useMutation({
    onSuccess: () => {
      toast.success("備注已新增！");
      onAdded();
      onClose();
    },
    onError: () => toast.error("新增失敗，請再試"),
  });

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="w-full max-w-lg bg-white rounded-t-3xl p-6 pb-10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-xl font-bold text-gray-900">📝 新增備注</h3>
          <button onClick={onClose} className="p-2 rounded-full bg-gray-100 active:bg-gray-200">
            <X size={18} />
          </button>
        </div>
        <div className="space-y-3">
          <textarea
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-yellow-400 resize-none"
            rows={4}
            placeholder="例：記得帶雨傘！這天天氣預報有雨。"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            autoFocus
          />
          <input
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-yellow-400"
            placeholder="你的名字（例：阿媽）"
            value={addedBy}
            onChange={(e) => setAddedBy(e.target.value)}
          />
        </div>
        <button
          onClick={() => {
            if (!note.trim()) return toast.error("請填寫備注內容");
            addMutation.mutate({ dayNumber, note, addedBy: addedBy || "家族成員" });
          }}
          disabled={addMutation.isPending}
          className="w-full mt-5 bg-yellow-400 text-gray-900 py-4 rounded-2xl font-bold text-lg active:opacity-80 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {addMutation.isPending ? "新增中..." : <><Check size={20} /> 確認新增</>}
        </button>
      </motion.div>
    </div>
  );
}

// ── User-added Attraction Card ─────────────────────────────────────────────

function UserAttractionCard({
  attraction,
  onDelete,
  allVotes,
  onVoteChange,
}: {
  attraction: UserAttraction;
  onDelete: () => void;
  allVotes: Array<{ id: number; attractionId: string; voteType: "up" | "down"; voterName: string; createdAt: Date }>;
  onVoteChange: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const deleteMutation = trpc.itinerary.deleteAttraction.useMutation({
    onSuccess: () => { toast.success("已刪除"); onDelete(); },
    onError: () => toast.error("刪除失敗"),
  });

  return (
    <div className="relative flex gap-3">
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-full bg-yellow-50 border-2 border-yellow-400 flex items-center justify-center text-lg shadow-sm flex-shrink-0 z-10">
          {attraction.icon}
        </div>
        <div className="w-0.5 bg-yellow-200 flex-1 mt-1" />
      </div>
      <div className="flex-1 pb-4">
        {attraction.time && (
          <div className="text-xs font-bold text-yellow-600 mb-1 tracking-wide">{attraction.time}</div>
        )}
        <div className="bg-yellow-50 rounded-2xl border border-yellow-200 overflow-hidden">
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-full text-left p-4 active:bg-yellow-100"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-gray-900 leading-tight">{attraction.nameCn}</h3>
                  <span className="text-xs bg-yellow-200 text-yellow-800 px-2 py-0.5 rounded-full font-medium flex-shrink-0">
                    ✏️ 家族新增
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-0.5">由 {attraction.addedBy} 新增</p>
                {attraction.duration && (
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full mt-1.5 inline-block">⏱ {attraction.duration}</span>
                )}
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (confirm("確定刪除此景點？")) deleteMutation.mutate({ id: attraction.id });
                  }}
                  className="p-2 rounded-full bg-red-100 text-red-500 active:bg-red-200"
                >
                  <Trash2 size={14} />
                </button>
                {expanded ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
              </div>
            </div>
          </button>
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-4 border-t border-yellow-200 pt-3 space-y-3">
                  {attraction.description && (
                    <p className="text-sm text-gray-700 leading-relaxed">{attraction.description}</p>
                  )}
                  {attraction.tips && (
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
                      <p className="text-sm text-amber-800">{attraction.tips}</p>
                    </div>
                  )}
                  {attraction.mapUrl && (
                    <a
                      href={attraction.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-[#1A1A2E] text-white py-3 px-4 rounded-xl font-semibold text-sm active:opacity-80"
                    >
                      <MapPin size={16} />
                      Google Maps
                      <ExternalLink size={14} />
                    </a>
                  )}
                  {/* Vote Bar for user-added attractions */}
                  <VoteBar
                    attractionId={`custom-${attraction.id}`}
                    allVotes={allVotes}
                    onVoteChange={onVoteChange}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// ── Original Attraction Card ───────────────────────────────────────────────

function AttractionCard({
  attraction,
  isLast,
  dayRestaurants,
  onDeleteRestaurant,
  allVotes,
  onVoteChange,
}: {
  attraction: Attraction;
  isLast: boolean;
  dayRestaurants: UserRestaurant[];
  onDeleteRestaurant: () => void;
  allVotes: Array<{ id: number; attractionId: string; voteType: "up" | "down"; voterName: string; createdAt: Date }>;
  onVoteChange: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [showRestaurants, setShowRestaurants] = useState(false);

  const deleteRestaurantMutation = trpc.itinerary.deleteRestaurant.useMutation({
    onSuccess: () => { toast.success("已刪除"); onDeleteRestaurant(); },
    onError: () => toast.error("刪除失敗"),
  });

  const userRestaurantsForThis = dayRestaurants.filter(
    (r) => r.attractionId === attraction.id || r.attractionId === ""
  );

  return (
    <div className="relative flex gap-3">
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-full bg-white border-2 border-[#D94F3D] flex items-center justify-center text-lg shadow-sm flex-shrink-0 z-10">
          {attraction.icon}
        </div>
        {!isLast && <div className="w-0.5 bg-gray-200 flex-1 mt-1" />}
      </div>

      <div className="flex-1 pb-6">
        <div className="text-xs font-bold text-[#D94F3D] mb-1 tracking-wide">{attraction.time}</div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-full text-left p-4 active:bg-gray-50 transition-colors"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 leading-tight">{attraction.nameCn}</h3>
                <p className="text-sm text-gray-400 mt-0.5">{attraction.name}</p>
                <div className="flex items-center gap-1.5 mt-2">
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">⏱ {attraction.duration}</span>
                </div>
              </div>
              <div className="flex-shrink-0 mt-1">
                {expanded ? <ChevronUp size={20} className="text-gray-400" /> : <ChevronDown size={20} className="text-gray-400" />}
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {attraction.tags.map((tag) => (
                <span key={tag} className={`text-xs px-2 py-0.5 rounded-full font-medium ${getTagColor(tag)}`}>
                  {tag}
                </span>
              ))}
            </div>
          </button>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-4 border-t border-gray-100 pt-3 space-y-4">
                  <p className="text-base text-gray-700 leading-relaxed">{attraction.description}</p>
                  {attraction.tips && (
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
                      <p className="text-sm text-amber-800 leading-relaxed">{attraction.tips}</p>
                    </div>
                  )}
                  <div className="flex gap-2 flex-wrap">
                    <a
                      href={attraction.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 bg-[#1A1A2E] text-white py-3 px-4 rounded-xl font-semibold text-sm active:opacity-80"
                    >
                      <MapPin size={16} />
                      Google Maps
                      <ExternalLink size={14} />
                    </a>
                    {(attraction.restaurants.length > 0 || userRestaurantsForThis.length > 0) && (
                      <button
                        onClick={() => setShowRestaurants(!showRestaurants)}
                        className="flex-1 flex items-center justify-center gap-2 bg-orange-500 text-white py-3 px-4 rounded-xl font-semibold text-sm active:opacity-80"
                      >
                        <UtensilsCrossed size={16} />
                        附近餐廳 {userRestaurantsForThis.length > 0 && `(+${userRestaurantsForThis.length})`}
                      </button>
                    )}
                  </div>

                  {/* Vote Bar */}
                  <VoteBar
                    attractionId={attraction.id}
                    allVotes={allVotes}
                    onVoteChange={onVoteChange}
                  />

                  <AnimatePresence>
                    {showRestaurants && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-3">
                          <h4 className="font-bold text-gray-800 text-base flex items-center gap-2">
                            <UtensilsCrossed size={16} className="text-orange-500" />
                            附近餐廳推薦
                          </h4>
                          {attraction.restaurants.map((r, i) => (
                            <div key={i} className="flex items-start gap-3 p-3 bg-orange-50 rounded-xl border border-orange-100">
                              <span className="text-xl mt-0.5">🍽️</span>
                              <div className="flex-1 min-w-0">
                                <div className="font-bold text-gray-900 text-base leading-tight">{r.nameCn}</div>
                                <div className="text-sm text-gray-500 mt-0.5">{r.name}</div>
                                <div className="flex flex-wrap gap-2 mt-1.5">
                                  <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-medium">{r.type}</span>
                                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">{r.priceRange}</span>
                                </div>
                                <p className="text-sm text-gray-600 mt-1.5 leading-relaxed">{r.note}</p>
                                <a href={r.mapUrl} target="_blank" rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 mt-2 text-sm text-[#D94F3D] font-semibold active:opacity-70">
                                  <MapPin size={13} />在地圖上查看<ExternalLink size={12} />
                                </a>
                              </div>
                            </div>
                          ))}
                          {userRestaurantsForThis.map((r) => (
                            <div key={r.id} className="flex items-start gap-3 p-3 bg-yellow-50 rounded-xl border border-yellow-200">
                              <span className="text-xl mt-0.5">🍽️</span>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <div className="font-bold text-gray-900 text-base leading-tight">{r.nameCn}</div>
                                  <span className="text-xs bg-yellow-200 text-yellow-800 px-1.5 py-0.5 rounded-full">✏️ 家族新增</span>
                                </div>
                                <p className="text-xs text-gray-400">由 {r.addedBy} 新增</p>
                                <div className="flex flex-wrap gap-2 mt-1.5">
                                  {r.type && <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-medium">{r.type}</span>}
                                  {r.priceRange && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">{r.priceRange}</span>}
                                </div>
                                {r.note && <p className="text-sm text-gray-600 mt-1.5 leading-relaxed">{r.note}</p>}
                                <div className="flex items-center gap-2 mt-2">
                                  {r.mapUrl && (
                                    <a href={r.mapUrl} target="_blank" rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 text-sm text-[#D94F3D] font-semibold active:opacity-70">
                                      <MapPin size={13} />在地圖上查看<ExternalLink size={12} />
                                    </a>
                                  )}
                                  <button
                                    onClick={() => { if (confirm("確定刪除？")) deleteRestaurantMutation.mutate({ id: r.id }); }}
                                    className="ml-auto p-1.5 rounded-full bg-red-100 text-red-500 active:bg-red-200"
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// ── Day Section ────────────────────────────────────────────────────────────

function DaySection({
  day,
  userAttractions,
  userRestaurants,
  userNotes,
  allVotes,
  onRefresh,
  onVoteChange,
}: {
  day: DayPlan;
  userAttractions: UserAttraction[];
  userRestaurants: UserRestaurant[];
  userNotes: UserNote[];
  allVotes: Array<{ id: number; attractionId: string; voteType: "up" | "down"; voterName: string; createdAt: Date }>;
  onRefresh: () => void;
  onVoteChange: () => void;
}) {
  const [showAddAttraction, setShowAddAttraction] = useState(false);
  const [showAddRestaurant, setShowAddRestaurant] = useState(false);
  const [showAddNote, setShowAddNote] = useState(false);

  const deleteNoteMutation = trpc.itinerary.deleteNote.useMutation({
    onSuccess: () => { toast.success("備注已刪除"); onRefresh(); },
    onError: () => toast.error("刪除失敗"),
  });

  const dayUserAttractions = userAttractions.filter((a) => a.dayNumber === day.day);
  const dayUserNotes = userNotes.filter((n) => n.dayNumber === day.day);

  return (
    <section id={`day-${day.day}`} className="px-4 pt-6">
      {/* Day header */}
      <div className={`rounded-2xl bg-gradient-to-r ${getCityBg(day.city)} mb-5 p-4 border border-gray-100`}>
        <div className="flex items-center gap-3">
          <div className="text-4xl font-black text-gray-200 leading-none font-mono w-14 text-center select-none">
            {day.day < 10 ? `0${day.day}` : day.day}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${getCityColor(day.city)}`}>
                {day.city}
              </span>
              <span className="text-xs text-gray-400">{day.date} {day.weekday}</span>
            </div>
            <h2 className="text-lg font-bold text-gray-900 mt-1 leading-tight">
              {day.emoji} {day.theme}
            </h2>
            {day.heroNote && (
              <div className="mt-1.5 text-sm font-semibold text-[#D94F3D]">{day.heroNote}</div>
            )}
          </div>
        </div>
      </div>

      {/* User notes for this day */}
      {dayUserNotes.length > 0 && (
        <div className="mb-4 space-y-2">
          {dayUserNotes.map((n) => (
            <div key={n.id} className="flex items-start gap-2 bg-yellow-50 border border-yellow-200 rounded-xl p-3">
              <StickyNote size={16} className="text-yellow-500 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm text-gray-800 leading-relaxed">{n.note}</p>
                <p className="text-xs text-gray-400 mt-1">— {n.addedBy}</p>
              </div>
              <button
                onClick={() => { if (confirm("確定刪除備注？")) deleteNoteMutation.mutate({ id: n.id }); }}
                className="p-1.5 rounded-full bg-red-100 text-red-400 active:bg-red-200 flex-shrink-0"
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Original attractions timeline */}
      <div>
        {day.attractions.map((attraction, i) => (
          <AttractionCard
            key={attraction.id}
            attraction={attraction}
            isLast={i === day.attractions.length - 1 && dayUserAttractions.length === 0}
            dayRestaurants={userRestaurants}
            onDeleteRestaurant={onRefresh}
            allVotes={allVotes}
            onVoteChange={onVoteChange}
          />
        ))}

        {/* User-added attractions */}
        {dayUserAttractions.map((a) => (
          <UserAttractionCard
            key={a.id}
            attraction={a}
            onDelete={onRefresh}
            allVotes={allVotes}
            onVoteChange={onVoteChange}
          />
        ))}
      </div>

      {/* Add buttons */}
      <div className="flex gap-2 mt-2 mb-2 flex-wrap">
        <button
          onClick={() => setShowAddAttraction(true)}
          className="flex items-center gap-1.5 bg-[#1A1A2E] text-white px-4 py-2.5 rounded-xl text-sm font-semibold active:opacity-80"
        >
          <Plus size={16} />
          新增景點
        </button>
        <button
          onClick={() => setShowAddRestaurant(true)}
          className="flex items-center gap-1.5 bg-orange-500 text-white px-4 py-2.5 rounded-xl text-sm font-semibold active:opacity-80"
        >
          <UtensilsCrossed size={16} />
          新增餐廳
        </button>
        <button
          onClick={() => setShowAddNote(true)}
          className="flex items-center gap-1.5 bg-yellow-400 text-gray-900 px-4 py-2.5 rounded-xl text-sm font-semibold active:opacity-80"
        >
          <StickyNote size={16} />
          新增備注
        </button>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {showAddAttraction && (
          <AddAttractionModal
            dayNumber={day.day}
            onClose={() => setShowAddAttraction(false)}
            onAdded={onRefresh}
          />
        )}
        {showAddRestaurant && (
          <AddRestaurantModal
            dayNumber={day.day}
            onClose={() => setShowAddRestaurant(false)}
            onAdded={onRefresh}
          />
        )}
        {showAddNote && (
          <AddNoteModal
            dayNumber={day.day}
            onClose={() => setShowAddNote(false)}
            onAdded={onRefresh}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

// ── Sticky Day Navigation ──────────────────────────────────────────────────

function DayNav({ days, activeDay }: { days: DayPlan[]; activeDay: number }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current?.querySelector(`[data-day="${activeDay}"]`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [activeDay]);

  const scrollToDay = (dayNum: number) => {
    const el = document.getElementById(`day-${dayNum}`);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div ref={scrollRef} className="flex overflow-x-auto scrollbar-hide px-3 py-2 gap-2">
        {days.map((day) => (
          <button
            key={day.day}
            data-day={day.day}
            onClick={() => scrollToDay(day.day)}
            className={`flex-shrink-0 flex flex-col items-center px-3 py-2 rounded-xl transition-all active:scale-95 ${
              activeDay === day.day ? "bg-[#1A1A2E] text-white shadow-md" : "bg-gray-100 text-gray-600"
            }`}
          >
            <span className="text-xs font-bold leading-none">{day.dateShort}</span>
            <span className="text-lg leading-none mt-0.5">{day.emoji}</span>
            <span className={`text-[10px] mt-0.5 font-medium px-1.5 py-0.5 rounded-full ${
              activeDay === day.day
                ? day.city === "首爾" ? "bg-[#D94F3D]/80 text-white" : day.city === "濟州" ? "bg-[#4ECDC4]/80 text-white" : "bg-gray-500 text-white"
                : day.city === "首爾" ? "bg-red-100 text-red-600" : day.city === "濟州" ? "bg-teal-100 text-teal-600" : "bg-gray-200 text-gray-500"
            }`}>
              {day.city}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Hero Section ───────────────────────────────────────────────────────────

function HeroSection() {
  const [activeCity, setActiveCity] = useState<"seoul" | "jeju">("seoul");

  return (
    <div className="relative">
      <div className="relative h-56 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeCity}
            src={activeCity === "seoul" ? tripInfo.heroSeoul : tripInfo.heroJeju}
            alt={activeCity === "seoul" ? "首爾" : "濟州"}
            className="w-full h-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E]/80 via-[#1A1A2E]/20 to-transparent" />
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 bg-black/30 backdrop-blur-sm rounded-full p-1">
          <button
            onClick={() => setActiveCity("seoul")}
            className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all ${activeCity === "seoul" ? "bg-[#D94F3D] text-white" : "text-white/70"}`}
          >
            首爾
          </button>
          <button
            onClick={() => setActiveCity("jeju")}
            className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all ${activeCity === "jeju" ? "bg-[#4ECDC4] text-white" : "text-white/70"}`}
          >
            濟州
          </button>
        </div>
      </div>

      <div className="bg-[#1A1A2E] text-white px-5 py-4">
        <h1 className="text-2xl font-black tracking-tight leading-tight">
          {tripInfo.title}
          <span className="block text-base font-normal text-gray-300 mt-0.5">{tripInfo.subtitle}</span>
        </h1>
        <div className="grid grid-cols-2 gap-2 mt-3">
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <Calendar size={14} className="text-[#4ECDC4]" />
            <span>{tripInfo.dates}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <Plane size={14} className="text-[#4ECDC4]" />
            <span>{tripInfo.duration}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-300 col-span-2">
            <Users size={14} className="text-[#4ECDC4]" />
            <span>{tripInfo.memberDetails}</span>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-white/10 space-y-1.5">
          <div className="flex items-start gap-2 text-sm text-gray-300">
            <House size={14} className="text-[#D94F3D] mt-0.5 flex-shrink-0" />
            <span><span className="text-white font-medium">首爾：</span>{tripInfo.seoulHotel}</span>
          </div>
          <div className="flex items-start gap-2 text-sm text-gray-300">
            <House size={14} className="text-[#4ECDC4] mt-0.5 flex-shrink-0" />
            <span><span className="text-white font-medium">濟州：</span>{tripInfo.jejuHotel}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Legend ─────────────────────────────────────────────────────────────────

function Legend() {
  return (
    <div className="mx-4 mt-4 p-3 bg-gray-50 rounded-xl border border-gray-100">
      <p className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">圖例</p>
      <div className="flex flex-wrap gap-2">
        <span className="text-xs bg-[#D94F3D] text-white px-2.5 py-1 rounded-full font-medium">首爾</span>
        <span className="text-xs bg-[#4ECDC4] text-white px-2.5 py-1 rounded-full font-medium">濟州</span>
        <span className="text-xs bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full font-medium">長者友善</span>
        <span className="text-xs bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full font-medium">幼童友善</span>
        <span className="text-xs bg-yellow-200 text-yellow-800 px-2.5 py-1 rounded-full font-medium">✏️ 家族新增</span>
      </div>
      <p className="text-xs text-gray-400 mt-2">👆 點擊景點卡片查看詳情 · 每日可新增景點、餐廳及備注 · 展開後可投票 👍👎</p>
    </div>
  );
}

// ── Main ───────────────────────────────────────────────────────────────────

export default function Home() {
  const [activeDay, setActiveDay] = useState(1);
  const utils = trpc.useUtils();

  const { data: userContent, refetch } = trpc.itinerary.getUserContent.useQuery(undefined, {
    refetchOnWindowFocus: true,
  });

  const { data: votesData, refetch: refetchVotes } = trpc.itinerary.getVotes.useQuery(undefined, {
    refetchOnWindowFocus: true,
  });

  const allVotes = useMemo(() => (votesData ?? []) as Array<{ id: number; attractionId: string; voteType: "up" | "down"; voterName: string; createdAt: Date }>, [votesData]);

  const userAttractions: UserAttraction[] = (userContent?.attractions ?? []) as UserAttraction[];
  const userRestaurants: UserRestaurant[] = (userContent?.restaurants ?? []) as UserRestaurant[];
  const userNotes: UserNote[] = (userContent?.notes ?? []) as UserNote[];

  useEffect(() => {
    const handleScroll = () => {
      const offset = 120;
      for (let i = itinerary.length - 1; i >= 0; i--) {
        const el = document.getElementById(`day-${itinerary[i].day}`);
        if (el && el.getBoundingClientRect().top <= offset) {
          setActiveDay(itinerary[i].day);
          return;
        }
      }
      setActiveDay(1);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 max-w-lg mx-auto">
      <HeroSection />
      <DayNav days={itinerary} activeDay={activeDay} />
      <Legend />
      <div className="pb-10">
        {itinerary.map((day) => (
          <DaySection
            key={day.day}
            day={day}
            userAttractions={userAttractions}
            userRestaurants={userRestaurants}
            userNotes={userNotes}
            allVotes={allVotes}
            onRefresh={() => refetch()}
            onVoteChange={() => refetchVotes()}
          />
        ))}
      </div>
      <div className="bg-[#1A1A2E] text-center py-6 px-4">
        <p className="text-white/60 text-sm">首爾 & 濟州 家族旅遊 2026</p>
        <p className="text-white/40 text-xs mt-1">祝全家旅途愉快！🇰🇷</p>
      </div>
    </div>
  );
}
