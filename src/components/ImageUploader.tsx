import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { 
  Upload, 
  Image as ImageIcon, 
  Loader2, 
  CheckCircle2, 
  AlertCircle,
  Download,
  Trash2,
  Eye,
  Scissors,
  RotateCcw
} from "lucide-react";
import { removeBackground, loadImage } from "@/lib/imageUtils";
import { useToast } from "@/hooks/use-toast";

interface ImageUploaderProps {
  onImageUploaded?: (imageUrl: string, originalFile: File) => void;
  acceptedTypes?: string[];
  maxSize?: number; // in MB
  showBackgroundRemoval?: boolean;
}

const ImageUploader = ({ 
  onImageUploaded, 
  acceptedTypes = ['image/jpeg', 'image/png', 'image/webp'],
  maxSize = 10,
  showBackgroundRemoval = true
}: ImageUploaderProps) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedImages, setUploadedImages] = useState<Array<{
    id: string;
    originalFile: File;
    originalUrl: string;
    processedUrl?: string;
    name: string;
    size: string;
    type: string;
  }>>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const validateFile = (file: File): boolean => {
    if (!acceptedTypes.includes(file.type)) {
      toast({
        title: "نوع ملف غير مدعوم",
        description: `يرجى اختيار ملف من الأنواع المدعومة: ${acceptedTypes.join(', ')}`,
        variant: "destructive"
      });
      return false;
    }

    if (file.size > maxSize * 1024 * 1024) {
      toast({
        title: "حجم الملف كبير جداً",
        description: `الحد الأقصى لحجم الملف هو ${maxSize} ميجابايت`,
        variant: "destructive"
      });
      return false;
    }

    return true;
  };

  const processImage = async (file: File) => {
    setUploading(true);
    setUploadProgress(0);

    try {
      // Create original URL
      const originalUrl = URL.createObjectURL(file);
      
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      // Create image object
      const imageId = Date.now().toString();
      const imageData = {
        id: imageId,
        originalFile: file,
        originalUrl,
        name: file.name,
        size: formatFileSize(file.size),
        type: file.type
      };

      setUploadedImages(prev => [...prev, imageData]);
      setUploadProgress(100);
      
      toast({
        title: "تم رفع الصورة بنجاح",
        description: `تم رفع ${file.name} بنجاح`,
      });

      onImageUploaded?.(originalUrl, file);

    } catch (error) {
      toast({
        title: "خطأ في رفع الصورة",
        description: "حدث خطأ أثناء رفع الصورة. يرجى المحاولة مرة أخرى.",
        variant: "destructive"
      });
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleBackgroundRemoval = async (imageData: typeof uploadedImages[0]) => {
    setProcessing(true);
    
    try {
      toast({
        title: "جاري معالجة الصورة",
        description: "يتم الآن إزالة الخلفية من الصورة...",
      });

      const imageElement = await loadImage(imageData.originalFile);
      const processedBlob = await removeBackground(imageElement);
      const processedUrl = URL.createObjectURL(processedBlob);

      setUploadedImages(prev => 
        prev.map(img => 
          img.id === imageData.id 
            ? { ...img, processedUrl }
            : img
        )
      );

      toast({
        title: "تم إزالة الخلفية بنجاح",
        description: "تم معالجة الصورة وإزالة الخلفية بنجاح",
      });

    } catch (error) {
      toast({
        title: "خطأ في معالجة الصورة",
        description: "فشل في إزالة الخلفية. يرجى المحاولة مرة أخرى.",
        variant: "destructive"
      });
    } finally {
      setProcessing(false);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = Array.from(e.dataTransfer.files);
    files.forEach(file => {
      if (validateFile(file)) {
        processImage(file);
      }
    });
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    files.forEach(file => {
      if (validateFile(file)) {
        processImage(file);
      }
    });
  };

  const downloadImage = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const deleteImage = (imageId: string) => {
    setUploadedImages(prev => {
      const imageToDelete = prev.find(img => img.id === imageId);
      if (imageToDelete) {
        URL.revokeObjectURL(imageToDelete.originalUrl);
        if (imageToDelete.processedUrl) {
          URL.revokeObjectURL(imageToDelete.processedUrl);
        }
      }
      return prev.filter(img => img.id !== imageId);
    });
  };

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <Card className={`border-2 border-dashed transition-all duration-300 ${
        dragActive 
          ? 'border-primary bg-primary/5 shadow-lg' 
          : 'border-border hover:border-primary/50'
      }`}>
        <CardContent 
          className="p-8 text-center"
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept={acceptedTypes.join(',')}
            onChange={handleFileSelect}
            className="hidden"
            aria-label="اختيار الملفات"
            title="اختيار الملفات"
          />
          
          <div className="space-y-4">
            <div className="mx-auto w-16 h-16 bg-gradient-to-r from-primary to-primary/80 rounded-full flex items-center justify-center">
              <Upload className="h-8 w-8 text-white" />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-2">رفع الصور</h3>
              <p className="text-muted-foreground mb-4">
                اسحب الصور هنا أو انقر للاختيار
              </p>
              <p className="text-sm text-muted-foreground">
                الأنواع المدعومة: JPG, PNG, WebP | الحد الأقصى: {maxSize} ميجابايت
              </p>
            </div>
            
            <Button 
              onClick={() => fileInputRef.current?.click()}
              className="bg-gradient-to-r from-primary to-primary/80"
              disabled={uploading}
            >
              {uploading ? (
                <>
                  <Loader2 className="h-4 w-4 ml-2 animate-spin" />
                  جاري الرفع...
                </>
              ) : (
                <>
                  <ImageIcon className="h-4 w-4 ml-2" />
                  اختيار الصور
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Upload Progress */}
      {uploading && (
        <Card>
          <CardContent className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">جاري رفع الصور...</span>
                <span className="text-sm text-muted-foreground">{uploadProgress}%</span>
              </div>
              <Progress value={uploadProgress} className="h-2" />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Uploaded Images */}
      {uploadedImages.length > 0 && (
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4">الصور المرفوعة ({uploadedImages.length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {uploadedImages.map((image) => (
                <div key={image.id} className="border rounded-lg p-4 space-y-3">
                  <div className="aspect-square relative overflow-hidden rounded-lg bg-muted">
                    <img 
                      src={image.processedUrl || image.originalUrl}
                      alt={image.name}
                      className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform"
                      onClick={() => setSelectedImage(image.processedUrl || image.originalUrl)}
                    />
                    {image.processedUrl && (
                      <Badge className="absolute top-2 right-2 bg-green-500 text-white">
                        <CheckCircle2 className="h-3 w-3 ml-1" />
                        معالجة
                      </Badge>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm truncate">{image.name}</h4>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{image.size}</span>
                      <span>{image.type.split('/')[1].toUpperCase()}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => setSelectedImage(image.originalUrl)}
                    >
                      <Eye className="h-3 w-3" />
                    </Button>
                    
                    {showBackgroundRemoval && !image.processedUrl && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleBackgroundRemoval(image)}
                        disabled={processing}
                      >
                        {processing ? (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                          <Scissors className="h-3 w-3" />
                        )}
                      </Button>
                    )}
                    
                    {image.processedUrl && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => downloadImage(image.processedUrl!, `processed_${image.name}`)}
                      >
                        <Download className="h-3 w-3" />
                      </Button>
                    )}
                    
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => deleteImage(image.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Image Preview Dialog */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>معاينة الصورة</DialogTitle>
          </DialogHeader>
          <div className="flex justify-center">
            {selectedImage && (
              <img 
                src={selectedImage}
                alt="Preview"
                className="max-w-full max-h-[70vh] object-contain rounded-lg"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ImageUploader;