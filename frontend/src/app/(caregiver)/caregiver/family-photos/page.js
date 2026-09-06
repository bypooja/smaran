'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/context/AuthContext';
import { smaranApi } from '@/lib/api';
import toast from 'react-hot-toast';

export default function FamilyPhotosPage() {
  const { activePatient } = useAuth();
  const [memories, setMemories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  // Form state
  const [personName, setPersonName] = useState('');
  const [relationship, setRelationship] = useState('Family');
  const [story, setStory] = useState('');
  const [photoPreview, setPhotoPreview] = useState(null);
  const [photoBase64, setPhotoBase64] = useState(null);
  const fileInputRef = useRef(null);

  const patientId = activePatient?.id;

  // Fetch memories on mount or patient switch
  useEffect(() => {
    if (patientId) {
      fetchMemories();
    } else {
      setLoading(false);
    }
  }, [patientId]);

  const fetchMemories = async () => {
    if (!patientId) return;
    try {
      setLoading(true);
      const res = await smaranApi.getFamilyMemories(patientId);
      setMemories(res.memories || []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load family memories');
    } finally {
      setLoading(false);
    }
  };

  const handlePhotoSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Photo must be under 2MB');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      setPhotoPreview(ev.target.result);
      setPhotoBase64(ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!personName.trim()) {
      toast.error('Please enter the family member name');
      return;
    }
    if (!photoBase64) {
      toast.error('Please upload a photograph');
      return;
    }

    setUploading(true);
    try {
      await smaranApi.uploadFamilyMemory({
        patient_id: patientId,
        person_name: personName.trim(),
        relationship,
        story: story.trim(),
        photo_base64: photoBase64,
      });
      toast.success(`${personName.trim()} added to family memories!`);
      setPersonName('');
      setRelationship('Family');
      setStory('');
      setPhotoPreview(null);
      setPhotoBase64(null);
      setShowForm(false);
      fetchMemories();
    } catch (err) {
      console.error(err);
      toast.error('Failed to upload memory');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (memId) => {
    try {
      await smaranApi.deleteFamilyMemory(memId);
      toast.success('Memory deleted successfully');
      setDeleteConfirm(null);
      fetchMemories();
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete memory');
    }
  };

  if (!patientId) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-6">
        <div className="text-center space-y-3 bg-white p-8 rounded-2xl border-2 border-[#E2ECE7] max-w-md shadow-xs">
          <div className="text-5xl">📷</div>
          <h2 className="text-xl font-bold text-[#1E2A24]">No Patient Selected</h2>
          <p className="text-sm text-[#5A6B62]">
            Please link or select a senior loved one to manage their family memories and face recognition photos.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white p-6 rounded-2xl border-2 border-[#E2ECE7] shadow-xs">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#1E2A24] font-outfit flex items-center gap-2">
            <span>📷</span> Family Memories & Face Recognition
          </h1>
          <p className="text-xs sm:text-sm text-[#5A6B62] mt-1">
            Upload photos, names, and stories for <strong>{activePatient?.name || 'your loved one'}</strong>. These photos power the daily Face Recognition memory game!
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm(!showForm)}
          className="px-5 py-2.5 rounded-xl bg-[#2D7A62] text-white font-bold text-sm hover:bg-[#1E5A47] transition-all shadow-md cursor-pointer shrink-0"
        >
          {showForm ? 'Cancel' : '+ Add Family Memory'}
        </button>
      </div>

      {/* Upload Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border-2 border-[#A8D7C4] p-5 sm:p-7 space-y-5 shadow-sm animate-in fade-in">
          <div className="flex items-center justify-between border-b border-[#E2ECE7] pb-3">
            <h3 className="text-lg font-bold text-[#1E2A24]">Add a Family Member Photograph</h3>
            <span className="text-xs font-semibold text-[#2D7A62] bg-[#EBF5F1] px-2.5 py-1 rounded-full">
              Face Recognition Data
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Photo Upload Box */}
            <div>
              <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">Photograph *</label>
              <div
                onClick={() => fileInputRef.current?.click()}
                className="h-52 rounded-2xl border-2 border-dashed border-[#A8D7C4] hover:border-[#2D7A62] bg-[#F4F9F6] flex flex-col items-center justify-center cursor-pointer transition-all p-3 relative overflow-hidden"
              >
                {photoPreview ? (
                  <img src={photoPreview} alt="Preview" className="w-full h-full object-cover rounded-xl" />
                ) : (
                  <div className="text-center text-[#5A6B62] space-y-1">
                    <div className="text-4xl">📷</div>
                    <div className="text-xs font-bold text-[#2D7A62]">Click to upload photo</div>
                    <div className="text-[11px] text-[#5A6B62]">JPEG, PNG up to 2MB</div>
                  </div>
                )}
              </div>
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handlePhotoSelect} className="hidden" />
            </div>

            {/* Fields */}
            <div className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">Family Member Name *</label>
                <input
                  type="text"
                  value={personName}
                  onChange={(e) => setPersonName(e.target.value)}
                  placeholder="e.g. Ramesh"
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-[#E2ECE7] bg-white text-[#1E2A24] focus:border-[#2D7A62] focus:outline-none text-sm font-semibold"
                />
              </div>

              {/* Relationship */}
              <div>
                <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">Relationship to Senior</label>
                <select
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-[#E2ECE7] bg-white text-[#1E2A24] focus:border-[#2D7A62] focus:outline-none text-sm font-semibold"
                >
                  <option value="Family">Family Member</option>
                  <option value="Son">Son</option>
                  <option value="Daughter">Daughter</option>
                  <option value="Wife">Wife</option>
                  <option value="Husband">Husband</option>
                  <option value="Grandson">Grandson</option>
                  <option value="Granddaughter">Granddaughter</option>
                  <option value="Brother">Brother</option>
                  <option value="Sister">Sister</option>
                  <option value="Daughter-in-law">Daughter-in-law</option>
                  <option value="Son-in-law">Son-in-law</option>
                  <option value="Close Friend">Close Friend</option>
                  <option value="Primary Caregiver">Primary Caregiver</option>
                </select>
              </div>

              {/* Story */}
              <div>
                <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">Cherished Story / Memory</label>
                <textarea
                  value={story}
                  onChange={(e) => setStory(e.target.value)}
                  placeholder="Share a fond memory or story (e.g. 'Loved playing chess together in Mysore')..."
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-[#E2ECE7] bg-white text-[#1E2A24] focus:border-[#2D7A62] focus:outline-none text-xs sm:text-sm resize-none font-medium"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2 border-t border-[#E2ECE7]">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-5 py-2.5 rounded-xl border-2 border-[#E2ECE7] text-[#5A6B62] font-bold text-sm hover:bg-[#FAF9F7] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={uploading}
              className="px-6 py-2.5 rounded-xl bg-[#2D7A62] text-white font-bold text-sm hover:bg-[#1E5A47] transition-all disabled:opacity-50 cursor-pointer shadow-md"
            >
              {uploading ? 'Saving Photograph...' : 'Save Family Memory'}
            </button>
          </div>
        </form>
      )}

      {/* Memories Grid */}
      {loading ? (
        <div className="text-center py-12 text-[#5A6B62] bg-white rounded-2xl border-2 border-[#E2ECE7]">
          Loading memories...
        </div>
      ) : memories.length === 0 ? (
        <div className="bg-white rounded-2xl border-2 border-[#E2ECE7] p-8 sm:p-12 text-center space-y-3">
          <div className="text-5xl">👨‍👩‍👧‍👦</div>
          <h3 className="text-lg sm:text-xl font-bold text-[#1E2A24]">No Family Memories Uploaded Yet</h3>
          <p className="text-xs sm:text-sm text-[#5A6B62] max-w-md mx-auto">
            Upload photos of family members, grandchildren, and friends so {activePatient?.name || 'your loved one'} can play the face recognition game and revisit fond memories.
          </p>
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="mt-3 px-6 py-2.5 rounded-xl bg-[#2D7A62] text-white font-bold text-sm hover:bg-[#1E5A47] transition-all cursor-pointer shadow-md inline-block"
          >
            + Add First Family Memory
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {memories.map((mem) => (
            <div key={mem.id} className="bg-white rounded-2xl border-2 border-[#E2ECE7] hover:border-[#A8D7C4] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
              {mem.photo_base64 && (
                <div className="h-48 overflow-hidden bg-[#FAF9F7] relative">
                  <img src={mem.photo_base64} alt={mem.person_name} className="w-full h-full object-cover" />
                  <span className="absolute top-2.5 right-2.5 text-[10px] px-2.5 py-0.5 rounded-full bg-black/60 text-white backdrop-blur-xs font-bold">
                    {mem.relationship}
                  </span>
                </div>
              )}
              <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-base font-black text-[#1E2A24] font-outfit">{mem.person_name}</h4>
                  {mem.story && (
                    <p className="text-xs text-[#5A6B62] mt-1 line-clamp-3 leading-relaxed italic">
                      "{mem.story}"
                    </p>
                  )}
                </div>
                <div className="pt-3 border-t border-[#E2ECE7] flex items-center justify-between">
                  <span className="text-[10px] text-[#8C9E94]">Face Recognition Active</span>
                  <button
                    type="button"
                    onClick={() => setDeleteConfirm(mem.id)}
                    className="text-xs text-red-600 hover:text-red-800 font-bold cursor-pointer flex items-center gap-1 hover:underline"
                  >
                    <span>🗑️</span> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="max-w-sm w-full bg-white rounded-2xl p-6 border-2 border-[#E2ECE7] shadow-2xl text-center space-y-4 animate-in zoom-in-95">
            <div className="text-4xl">⚠️</div>
            <h3 className="text-lg font-bold text-[#1E2A24]">Delete Family Memory?</h3>
            <p className="text-xs text-[#5A6B62]">
              This will permanently delete this photograph and remove it from the patient face recognition game.
            </p>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 py-2.5 rounded-xl border-2 border-[#E2ECE7] text-[#5A6B62] font-bold text-xs hover:bg-[#FAF9F7] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 py-2.5 rounded-xl bg-red-600 text-white font-bold text-xs hover:bg-red-700 cursor-pointer shadow-sm"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
