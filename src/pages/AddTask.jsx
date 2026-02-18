import React, { useState } from 'react';
import { Upload, MapPin, Tag, Clock, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const AddTask = () => {
  const navigate = useNavigate();
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [isPosting, setIsPosting] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handlePostTask = () => {
    setIsPosting(true);
    // Simulate API call
    setTimeout(() => {
      setIsPosting(false);
      navigate('/dashboard/feed');
    }, 1500);
  };

  return (
    <div className="max-w-[800px] mx-auto pb-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Post New Task</h1>
        <p className="text-slate-500">Provide details so others can help you effectively.</p>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="card space-y-8"
      >
        {/* Title & Description */}
        <div className="space-y-6">
          <div className="input-group">
            <label className="label">Task Title</label>
            <input 
              type="text" 
              className="input text-lg font-medium" 
              placeholder="e.g. Help moving furniture" 
            />
          </div>

          <div className="input-group">
            <label className="label">Description</label>
            <textarea 
              className="input resize-y min-h-[120px]" 
              rows="4" 
              placeholder="Describe what help you need, any specific requirements, and what tools/equipment you'll provide..."
            ></textarea>
          </div>
        </div>

        {/* Location */}
        <div className="input-group">
          <label className="label">Location</label>
          <div className="relative">
            <MapPin size={18} className="absolute left-3 top-3.5 text-slate-400" />
            <input 
              type="text" 
              className="input pl-10" 
              placeholder="e.g., Downtown Seattle, WA" 
            />
          </div>
        </div>

        {/* Timing */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-900 flex items-center gap-2">
              <Clock size={18} className="text-primary" /> Start Time
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="input-group">
                <input type="date" className="input" />
              </div>
              <div className="input-group">
                <input type="time" className="input" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-slate-900 flex items-center gap-2">
              <CheckCircle2 size={18} className="text-green-600" /> Expected Completion
            </h3>
            <div className="grid grid-cols-2 gap-4">
               <div className="input-group">
                <input type="date" className="input" />
              </div>
              <div className="input-group">
                <input type="time" className="input" />
              </div>
            </div>
          </div>
        </div>

        {/* Category & Image */}
        <div className="input-group">
          <label className="label">Category</label>
          <div className="relative">
            <Tag size={18} className="absolute left-3 top-3.5 text-slate-400" />
            <select className="input pl-10 appearance-none bg-white">
              <option value="" disabled selected>Select a category</option>
              <option value="moving">Moving & Lifting</option>
              <option value="cleaning">Cleaning</option>
              <option value="assembly">Assembly</option>
              <option value="gardening">Gardening</option>
              <option value="delivery">Delivery</option>
              <option value="other">Other</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        <div className="input-group">
          <label className="label">Task Image (Optional)</label>
          <div 
            onDragEnter={handleDrag} 
            onDragLeave={handleDrag} 
            onDragOver={handleDrag} 
            onDrop={handleDrop}
            className={`p-10 border-2 border-dashed rounded-xl text-center transition-all duration-200 cursor-pointer relative ${
              dragActive ? 'border-primary bg-primary-light' : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
            }`}
          >
            <input 
              type="file" 
              id="file-upload" 
              className="hidden" 
              onChange={handleChange}
              accept="image/*"
            />
            <label htmlFor="file-upload" className="cursor-pointer block w-full h-full">
              {file ? (
                 <div className="flex flex-col items-center justify-center gap-2 text-primary-dark font-medium">
                   <div className="w-12 h-12 bg-primary-light rounded-full flex items-center justify-center mb-2">
                     <Tag size={24} className="text-primary" />
                   </div>
                   <span className="text-lg">{file.name}</span>
                   <span className="text-sm text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                 </div>
              ) : (
                <>
                  <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mx-auto mb-4 border border-slate-100">
                    <Upload size={24} className="text-primary" />
                  </div>
                  <p className="font-semibold text-slate-900 mb-1">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-sm text-slate-500">PNG, JPG up to 10MB</p>
                </>
              )}
            </label>
          </div>
        </div>

        <div className="flex justify-end gap-4 pt-6 border-t border-gray-100">
          <button 
            onClick={() => navigate(-1)}
            className="px-6 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handlePostTask}
            disabled={isPosting}
            className="px-8 py-2.5 rounded-xl bg-primary-gradient text-white font-semibold shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 active:scale-[0.98] transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isPosting ? 'Posting...' : 'Post Task'}
          </button>
        </div>

      </motion.div>
    </div>
  );
};

export default AddTask;
