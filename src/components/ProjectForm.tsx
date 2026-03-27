import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import ImageUploader from './ImageUploader';
import { ProjectFormData } from '../types/project';
import '../styles/rdr-theme.css';

interface ProjectFormProps {
  onSubmit: (data: ProjectFormData) => Promise<void>;
  initialData?: Partial<ProjectFormData>;
  submitText?: string;
}

const ProjectForm: React.FC<ProjectFormProps> = ({ onSubmit, initialData, submitText = '添加项目' }) => {
  const { register, handleSubmit, formState: { errors } } = useForm<ProjectFormData>({
    defaultValues: initialData,
  });
  
  const [imageFile, setImageFile] = useState<File | undefined>();
  const [imagePreview, setImagePreview] = useState<string | undefined>(initialData?.imageUrl);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageUpload = (file: File) => {
    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const onSubmitForm = async (data: ProjectFormData) => {
    setIsSubmitting(true);
    try {
      await onSubmit({
        ...data,
        image: imageFile,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmitForm)} className="rdr-project-form">
      <div className="rdr-form-grid">
        <div className="rdr-form-section rdr-card">
          <h2 className="rdr-form-title rdr-title">项目详情</h2>
          
          <div className="rdr-form-group">
            <label htmlFor="title" className="rdr-label">
              项目名称 *
            </label>
            <input
              id="title"
              type="text"
              className={`rdr-input ${errors.title ? 'rdr-error' : ''}`}
              {...register('title', { required: '项目名称不能为空' })}
              placeholder="请输入项目名称"
            />
            {errors.title && <span className="rdr-error-message">{errors.title.message}</span>}
          </div>

          <div className="rdr-form-group">
            <label htmlFor="description" className="rdr-label">
              项目描述 *
            </label>
            <textarea
              id="description"
              className={`rdr-textarea ${errors.description ? 'rdr-error' : ''}`}
              {...register('description', { 
                required: '项目描述不能为空',
                minLength: { value: 20, message: '描述至少需要20个字符' }
              })}
              placeholder="详细描述项目内容..."
              rows={4}
            />
            {errors.description && <span className="rdr-error-message">{errors.description.message}</span>}
          </div>

          <div className="rdr-form-row">
            <div className="rdr-form-group">
              <label htmlFor="startDate" className="rdr-label">
                开始日期 *
              </label>
              <input
                id="startDate"
                type="date"
                className={`rdr-input ${errors.startDate ? 'rdr-error' : ''}`}
                {...register('startDate', { required: '开始日期不能为空' })}
              />
              {errors.startDate && <span className="rdr-error-message">{errors.startDate.message}</span>}
            </div>

            <div className="rdr-form-group">
              <label htmlFor="endDate" className="rdr-label">
                结束日期 *
              </label>
              <input
                id="endDate"
                type="date"
                className={`rdr-input ${errors.endDate ? 'rdr-error' : ''}`}
                {...register('endDate', { required: '结束日期不能为空' })}
              />
              {errors.endDate && <span className="rdr-error-message">{errors.endDate.message}</span>}
            </div>
          </div>

          <div className="rdr-form-group">
            <label htmlFor="role" className="rdr-label">
              担任角色 *
            </label>
            <input
              id="role"
              type="text"
              className={`rdr-input ${errors.role ? 'rdr-error' : ''}`}
              {...register('role', { required: '担任角色不能为空' })}
              placeholder="例如：前端开发工程师、项目经理"
            />
            {errors.role && <span className="rdr-error-message">{errors.role.message}</span>}
          </div>
        </div>

        <div className="rdr-form-section rdr-card">
          <h2 className="rdr-form-title rdr-title">附加信息</h2>
          
          <div className="rdr-form-group">
            <label htmlFor="responsibilities" className="rdr-label">
              职责描述 (每行一项) *
            </label>
            <textarea
              id="responsibilities"
              className={`rdr-textarea ${errors.responsibilities ? 'rdr-error' : ''}`}
              {...register('responsibilities', { 
                required: '职责描述不能为空',
                minLength: { value: 10, message: '请至少描述一项职责' }
              })}
              placeholder="• 设计用户界面&#10;• 实现API集成&#10;• 进行用户测试"
              rows={4}
            />
            {errors.responsibilities && <span className="rdr-error-message">{errors.responsibilities.message}</span>}
          </div>

          <div className="rdr-form-group">
            <label htmlFor="technologies" className="rdr-label">
              使用技术 (逗号分隔) *
            </label>
            <input
              id="technologies"
              type="text"
              className={`rdr-input ${errors.technologies ? 'rdr-error' : ''}`}
              {...register('technologies', { 
                required: '使用技术不能为空',
                minLength: { value: 2, message: '请至少填写一项技术' }
              })}
              placeholder="React, TypeScript, Node.js, MongoDB"
            />
            {errors.technologies && <span className="rdr-error-message">{errors.technologies.message}</span>}
          </div>

          <div className="rdr-form-group">
            <label className="rdr-label">
              项目图片
            </label>
            <ImageUploader
              onImageUpload={handleImageUpload}
              previewUrl={imagePreview}
              className="rdr-image-upload-section"
            />
          </div>
        </div>
      </div>

      <div className="rdr-form-actions">
        <button
          type="submit"
          className="rdr-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? '保存中...' : submitText}
        </button>
      </div>
    </form>
  );
};

export default ProjectForm;