"use client"

import React, { useRef, useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import { Bold, Italic, Link as LinkIcon, Image as ImageIcon, AlignLeft, AlignCenter, AlignRight } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Import Custom Extension ที่เราสร้างขึ้น
import ResizableImageExtension from "@/lib/tiptap/ResizableImageExtension";

// กำหนด Interface สำหรับ Props
interface WYSIWYGEditorProps {
  content?: string;
  onContentChange?: (content: string) => void;
}

const WYSIWYGEditor = ({
  content,
  onContentChange
}: WYSIWYGEditorProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // สร้าง editor instance
  const editor = useEditor({
    extensions: [
      StarterKit, 
      Link.configure({
        openOnClick: false
      }),
      ResizableImageExtension, 
      TextAlign.configure({
        types: ["heading", "paragraph"]
      })
    ],
    content: content || "",
    onUpdate: ({ editor }) => {
      const updatedContent = editor.getHTML();
      if (onContentChange) {
        onContentChange(updatedContent);
      }
    },
    // 👇 เพิ่มบรรทัดนี้เพื่อแก้ปัญหา SSR Hydration Mismatch
    immediatelyRender: false 
  });

  // Add custom styles to document head
  useEffect(() => {
    const styleId = 'tiptap-editor-styles';
    let existingStyle = document.getElementById(styleId);
    if (!existingStyle) {
      const style = document.createElement('style');
      style.id = styleId;
      style.textContent = `
        .tiptap-editor .ProseMirror {
          outline: none;
          line-height: 1.6;
        }
        
        .tiptap-editor .ProseMirror h1 {
          font-size: 2.25rem;
          font-weight: 700;
          line-height: 1.2;
          margin-top: 0.5rem;
          margin-bottom: 1rem;
          color: hsl(var(--foreground));
        }
        
        .tiptap-editor .ProseMirror h2 {
          font-size: 1.875rem;
          font-weight: 600;
          line-height: 1.3;
          margin-top: 0.5rem;
          margin-bottom: 0.875rem;
          color: hsl(var(--foreground));
        }
        
        .tiptap-editor .ProseMirror h3 {
          font-size: 1.5rem;
          font-weight: 600;
          line-height: 1.4;
          margin-top: 0.5rem;
          margin-bottom: 0.75rem;
          color: hsl(var(--foreground));
        }
        
        .tiptap-editor .ProseMirror h4 {
          font-size: 1.25rem;
          font-weight: 600;
          line-height: 1.4;
          margin-top: 0.5rem;
          margin-bottom: 0.625rem;
          color: hsl(var(--foreground));
        }
        
        .tiptap-editor .ProseMirror h5 {
          font-size: 1.125rem;
          font-weight: 600;
          line-height: 1.5;
          margin-top: 0.5rem;
          margin-bottom: 0.5rem;
          color: hsl(var(--foreground));
        }
        
        .tiptap-editor .ProseMirror h6 {
          font-size: 1rem;
          font-weight: 600;
          line-height: 1.5;
          margin-top: 0.5rem;
          margin-bottom: 0.5rem;
          color: hsl(var(--muted-foreground));
        }
        
        .tiptap-editor .ProseMirror p {
          font-size: 1rem;
          font-weight: 400;
          line-height: 1.7;
          margin-bottom: 0.75rem;
          color: hsl(var(--foreground));
        }
        
        .tiptap-editor .ProseMirror strong {
          font-weight: 700;
        }
        
        .tiptap-editor .ProseMirror em {
          font-style: italic;
        }
      `;
      document.head.appendChild(style);
    }

    // Cleanup function
    return () => {
      const styleElement = document.getElementById(styleId);
      if (styleElement) {
        styleElement.remove();
      }
    };
  }, []);

  const addLink = () => {
    const url = prompt("Enter the URL:");
    if (url) {
      editor?.chain().focus().setLink({
        href: url
      }).run();
    }
  };

  const addImage = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && editor) {
      if (!file.type.startsWith("image/")) {
        alert("Please select an image file.");
        return;
      }
      const reader = new FileReader();
      reader.onload = e => {
        const base64String = e.target?.result as string;
        if (base64String) {
          editor.chain().focus().setImage({
            src: base64String
          }).run();
        }
      };
      reader.readAsDataURL(file);
    }
    if (event.target) {
      event.target.value = "";
    }
  };

  if (!editor) return null;

  // ฟังก์ชันสำหรับจัดการการจัดตำแหน่ง
  const handleAlignment = (align: 'left' | 'center' | 'right') => {
    if (!editor) return;
    if (editor.isActive('resizable-image')) {
      const currentAlign = editor.getAttributes('resizable-image').align;
      const newAlign = currentAlign === align ? 'none' : align;
      editor.chain().focus().updateAttributes('resizable-image', {
        align: newAlign
      }).run();
    } else {
      editor.chain().focus().setTextAlign(align).run();
    }
  };

  // ฟังก์ชันสำหรับตั้งค่าความกว้างของรูปภาพ
  const setImageWidth = (width: string) => {
    editor.chain().focus().updateAttributes('resizable-image', {
      width
    }).run();
  };

  // ฟังก์ชันสำหรับการเปลี่ยนรูปแบบพารากราฟ
  const handleTextFormatChange = (value: string) => {
    if (!editor) return;
    switch (value) {
      case 'paragraph':
        editor.chain().focus().setParagraph().run();
        break;
      case 'h1':
        editor.chain().focus().toggleHeading({ level: 1 }).run();
        break;
      case 'h2':
        editor.chain().focus().toggleHeading({ level: 2 }).run();
        break;
      case 'h3':
        editor.chain().focus().toggleHeading({ level: 3 }).run();
        break;
      case 'h4':
        editor.chain().focus().toggleHeading({ level: 4 }).run();
        break;
      case 'h5':
        editor.chain().focus().toggleHeading({ level: 5 }).run();
        break;
      case 'h6':
        editor.chain().focus().toggleHeading({ level: 6 }).run();
        break;
    }
  };

  // ฟังก์ชันสำหรับตรวจสอบรูปแบบปัจจุบัน
  const getCurrentFormat = () => {
    if (editor.isActive('heading', { level: 1 })) return 'h1';
    if (editor.isActive('heading', { level: 2 })) return 'h2';
    if (editor.isActive('heading', { level: 3 })) return 'h3';
    if (editor.isActive('heading', { level: 4 })) return 'h4';
    if (editor.isActive('heading', { level: 5 })) return 'h5';
    if (editor.isActive('heading', { level: 6 })) return 'h6';
    return 'paragraph';
  };

  return (
    <div className="border rounded-lg overflow-hidden">
      <input type="file" ref={fileInputRef} onChange={handleFileSelect} accept="image/*" style={{ display: "none" }} />
      <div className="p-4 bg-card">
        <h2 className="font-medium">Content</h2>
      </div>
      <div className="border-t p-4">
        {/* Toolbar หลัก */}
        <div className="flex flex-wrap items-center gap-2 mb-2 p-2 border rounded-md bg-card/50">
            {/* Text Format Dropdown */}
            <Select value={getCurrentFormat()} onValueChange={handleTextFormatChange}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="paragraph">Paragraph</SelectItem>
                <SelectItem value="h1">Heading 1</SelectItem>
                <SelectItem value="h2">Heading 2</SelectItem>
                <SelectItem value="h3">Heading 3</SelectItem>
                <SelectItem value="h4">Heading 4</SelectItem>
                <SelectItem value="h5">Heading 5</SelectItem>
                <SelectItem value="h6">Heading 6</SelectItem>
              </SelectContent>
            </Select>
            
            <div className="border-l h-6 mx-2"></div>
            
            <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} className={`p-2 rounded hover:bg-muted ${editor.isActive("bold") ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-card hover:bg-muted"}`} aria-label="Toggle bold">
              <Bold className="w-4 h-4" />
            </button>
            <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()} className={`p-2 rounded hover:bg-muted ${editor.isActive("italic") ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-card hover:bg-muted"}`} aria-label="Toggle italic">
              <Italic className="w-4 h-4" />
            </button>
            <button type="button" onClick={addLink} className={`p-2 rounded hover:bg-muted ${editor.isActive("link") ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-card hover:bg-muted"}`} aria-label="Add link">
              <LinkIcon className="w-4 h-4" />
            </button>
            <button type="button" onClick={addImage} className="p-2 rounded hover:bg-muted bg-card" aria-label="Add image">
              <ImageIcon className="w-4 h-4" />
            </button>
            <div className="border-l h-6 mx-2"></div>
            <button type="button" onClick={() => handleAlignment('left')} className={`p-2 rounded hover:bg-muted ${editor.isActive({ textAlign: 'left' }) || editor.isActive('resizable-image', { align: 'left' }) ? 'bg-primary text-primary-foreground' : 'bg-card hover:bg-muted'}`} aria-label="Align left">
              <AlignLeft className="w-4 h-4" />
            </button>
            <button type="button" onClick={() => handleAlignment('center')} className={`p-2 rounded hover:bg-muted ${editor.isActive({ textAlign: 'center' }) || editor.isActive('resizable-image', { align: 'center' }) ? 'bg-primary text-primary-foreground' : 'bg-card hover:bg-muted'}`} aria-label="Align center">
              <AlignCenter className="w-4 h-4" />
            </button>
            <button type="button" onClick={() => handleAlignment('right')} className={`p-2 rounded hover:bg-muted ${editor.isActive({ textAlign: 'right' }) || editor.isActive('resizable-image', { align: 'right' }) ? 'bg-primary text-primary-foreground' : 'bg-card hover:bg-muted'}`} aria-label="Align right">
              <AlignRight className="w-4 h-4" />
            </button>
        </div>

        {/* Toolbar สำหรับปรับขนาดรูปภาพ */}
        {editor.isActive('resizable-image') && (
          <div className="flex flex-wrap items-center gap-2 mb-2 p-2 border rounded-md bg-card/50 animate-in fade-in-50">
            <span className="text-sm font-medium mr-2">Image Size:</span>
            <button type="button" onClick={() => setImageWidth('25%')} className={`p-1 px-2 text-sm rounded ${editor.isActive('resizable-image', { width: '25%' }) ? 'bg-primary text-primary-foreground' : 'bg-card hover:bg-muted'}`}>
              25%
            </button>
            <button type="button" onClick={() => setImageWidth('50%')} className={`p-1 px-2 text-sm rounded ${editor.isActive('resizable-image', { width: '50%' }) ? 'bg-primary text-primary-foreground' : 'bg-card hover:bg-muted'}`}>
              50%
            </button>
            <button type="button" onClick={() => setImageWidth('75%')} className={`p-1 px-2 text-sm rounded ${editor.isActive('resizable-image', { width: '75%' }) ? 'bg-primary text-primary-foreground' : 'bg-card hover:bg-muted'}`}>
              75%
            </button>
            <button type="button" onClick={() => setImageWidth('100%')} className={`p-1 px-2 text-sm rounded ${editor.isActive('resizable-image', { width: '100%' }) ? 'bg-primary text-primary-foreground' : 'bg-card hover:bg-muted'}`}>
              100%
            </button>
          </div>
        )}

        {/* Editor Content */}
        <div className="tiptap-editor border rounded p-4 min-h-[200px] bg-[#000a0e]/0">
          <EditorContent editor={editor} />
        </div>
      </div>
    </div>
  );
};

export default WYSIWYGEditor;