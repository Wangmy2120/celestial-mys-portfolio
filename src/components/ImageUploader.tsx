import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import '../styles/rdr-theme.css';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  previewUrl?: string;
  className?: string;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, previewUrl, className = '' }) => {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onImageUpload(acceptedFiles[0]);
    }
  }, [onImageUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
    },
    maxFiles: 1,
  });

  return (
    <div className={`image-uploader ${className}`}>
      <div
        {...getRootProps()}
        className={`rdr-dropzone ${isDragActive ? 'active' : ''} ${previewUrl ? 'has-preview' : ''}`}
      >
        <input {...getInputProps()} />
        
        {previewUrl ? (
          <div className="rdr-preview-container">
            <img src={previewUrl} alt="Preview" className="rdr-preview-image" />
            <div className="rdr-overlay">
              <p className="rdr-subtitle">点击或拖拽替换图片</p>
            </div>
          </div>
        ) : (
          <div className="rdr-upload-placeholder">
            <svg className="rdr-upload-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <p className="rdr-upload-text rdr-subtitle">
              {isDragActive ? '松开鼠标放置图片' : '拖拽图片至此，或点击选择'}
            </p>
            <p className="rdr-upload-hint">支持格式: JPG, PNG, GIF, WebP</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUploader;