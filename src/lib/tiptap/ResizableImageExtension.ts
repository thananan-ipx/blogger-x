// src/lib/tiptap/ResizableImageExtension.ts

import Image from '@tiptap/extension-image';

// เราจะทำการ extend Image extension เดิมเพื่อเพิ่ม attribute ใหม่
export const ResizableImageExtension = Image.extend({
  name: 'resizable-image', // ตั้งชื่อใหม่เพื่อไม่ให้ชนกับของเดิม

  parseHTML() {
    return [
      {
        tag: 'img[src]', // ให้ Tiptap มองหาแท็ก `img` ที่มี attribute `src` ทุกอัน
      },
    ]
  },

  addAttributes() {
    return {
      // เรียก attribute เดิมทั้งหมดมาใช้ (src, alt, title)
      ...this.parent?.(),

      // เพิ่ม attribute 'width' ของเราเอง
      width: {
        default: '100%', // ขนาดเริ่มต้น
        // กำหนดวิธีที่ Tiptap จะอ่านค่า width จาก HTML ที่มีอยู่
        parseHTML: element => {
          return element.style.width || '100%';
        },
        // กำหนดวิธีที่ Tiptap จะ render attribute นี้ลงบน HTML
        renderHTML: attributes => {
          return {
            style: `width: ${attributes.width}`,
          };
        },
      },
      align: {
        default: 'none', // ค่าเริ่มต้นคือไม่จัดตำแหน่ง
        renderHTML: attributes => {
          // เราจะ render ออกมาเป็น data-attribute เพื่อให้ CSS จัดการได้ง่าย
          return {
            'data-align': attributes.align,
          };
        },
        parseHTML: element => {
          return element.getAttribute('data-align') || 'none';
        },
      },
    };
  },
});

export default ResizableImageExtension;