'use client';

import { useState, useCallback, ChangeEvent, DragEvent } from 'react';
import { UploadCloud } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

type PhotoUploadProps = {
  onGenerate: (photoDataUri: string) => void;
};

export default function PhotoUpload({ onGenerate }: PhotoUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback((file: File) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file (PNG, JPG, etc.).');
      return;
    }
    // Simple size check (e.g., 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError('File is too large. Please upload an image under 10MB.');
      return;
    }

    setError(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      const photoDataUri = e.target?.result as string;
      onGenerate(photoDataUri);
    };
    reader.onerror = () => {
        setError("Could not read the file. Please try again.");
    }
    reader.readAsDataURL(file);
  }, [onGenerate]);

  const onDragEnter = (e: DragEvent<HTMLDivElement>) => { e.preventDefault(); e.stopPropagation(); setIsDragging(true); };
  const onDragLeave = (e: DragEvent<HTMLDivElement>) => { e.preventDefault(); e.stopPropagation(); setIsDragging(false); };
  const onDragOver = (e: DragEvent<HTMLDivElement>) => { e.preventDefault(); e.stopPropagation(); };

  const onDrop = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
        handleFile(droppedFile);
    }
  }, [handleFile]);

  const onFileChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
        handleFile(selectedFile);
    }
  }, [handleFile]);

  return (
    <Card className="w-full max-w-lg text-center shadow-lg transition-all duration-300 hover:shadow-xl border-0 animate-fade-in">
      <CardHeader className="pb-4">
        <CardTitle className="font-headline text-3xl sm:text-4xl">Create Your Stickers</CardTitle>
        <CardDescription>Upload a photo to get started</CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <div
          onDrop={onDrop}
          onDragOver={onDragOver}
          onDragEnter={onDragEnter}
          onDragLeave={onDragLeave}
          className={`relative flex flex-col items-center justify-center p-10 border-2 border-dashed rounded-lg transition-colors duration-200 ${isDragging ? 'border-primary bg-primary/10' : 'border-border hover:border-primary'}`}
        >
          <input
            type="file"
            id="photo-upload"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            onChange={onFileChange}
            accept="image/png, image/jpeg, image/gif, image/webp"
            aria-label="Upload photo"
          />
          <label htmlFor="photo-upload" className="cursor-pointer flex flex-col items-center space-y-2">
            <UploadCloud className="w-16 h-16 text-muted-foreground mb-2" />
            <span className="font-semibold text-primary">Click to upload</span>
            <span className="text-muted-foreground"> or drag and drop</span>
            <p className="text-xs text-muted-foreground mt-2">PNG, JPG, GIF up to 10MB</p>
          </label>
        </div>
        {error && <p className="text-destructive mt-4 text-sm font-medium">{error}</p>}
      </CardContent>
    </Card>
  );
}
