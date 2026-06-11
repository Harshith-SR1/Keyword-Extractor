import React from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText } from 'lucide-react';
import { uploadFile } from '../services/api';

const FileUploader = ({ onUploadSuccess }) => {
  const onDrop = async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      try {
        const data = await uploadFile(file);
        onUploadSuccess(data.text);
      } catch (error) {
        alert("Error uploading file. Please try again.");
      }
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/plain': ['.txt'],
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    multiple: false
  });

  return (
    <div 
      {...getRootProps()} 
      className={`border-2 border-dashed rounded-2xl p-6 transition-all duration-300 cursor-pointer flex flex-col items-center justify-center gap-2 ${
        isDragActive 
          ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/10' 
          : 'border-slate-200 dark:border-slate-800 hover:border-brand-400 dark:hover:border-brand-600'
      }`}
    >
      <input {...getInputProps()} />
      <div className="p-3 rounded-full bg-slate-100 dark:bg-slate-800 text-brand-500">
        <Upload className="w-6 h-6" />
      </div>
      <div className="text-center">
        <p className="text-sm font-medium">Click or drag file to upload</p>
        <p className="text-xs text-text-secondary mt-1">TXT, PDF, DOCX (Max 10MB)</p>
      </div>
    </div>
  );
};

export default FileUploader;
