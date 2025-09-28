import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-profile-picture',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="profile-picture-container">
      <div class="profile-picture" (click)="triggerFileInput()">
        <img *ngIf="profileImageUrl" [src]="profileImageUrl" alt="Profile Picture" />
        <div *ngIf="!profileImageUrl" class="placeholder">
          <span>📷</span>
          <p>Click to upload</p>
        </div>
        <div class="overlay">
          <span>Change Photo</span>
        </div>
      </div>
      <input 
        #fileInput 
        type="file" 
        accept="image/*" 
        (change)="onFileSelected($event)"
        style="display: none"
      />
      <div *ngIf="uploading" class="upload-progress">
        Uploading...
      </div>
    </div>
  `,
  styles: [`
    .profile-picture-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
    }

    .profile-picture {
      position: relative;
      width: 120px;
      height: 120px;
      border-radius: 50%;
      overflow: hidden;
      cursor: pointer;
      border: 3px solid #667eea;
      transition: all 0.3s ease;
    }

    .profile-picture:hover {
      transform: scale(1.05);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
    }

    .profile-picture img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: #f8f9fa;
      color: #6c757d;
    }

    .placeholder span {
      font-size: 2rem;
      margin-bottom: 0.5rem;
    }

    .placeholder p {
      margin: 0;
      font-size: 0.875rem;
      text-align: center;
    }

    .overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 0.875rem;
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .profile-picture:hover .overlay {
      opacity: 1;
    }

    .upload-progress {
      color: #667eea;
      font-size: 0.875rem;
      text-align: center;
    }
  `]
})
export class ProfilePictureComponent implements OnInit {
  @Input() profileImageUrl: string | null = null;
  @Input() userId: number | null = null;
  @Output() imageUpdated = new EventEmitter<string>();

  uploading = false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    if (this.userId && !this.profileImageUrl) {
      const savedImage = localStorage.getItem(`profileImage_${this.userId}`);
      if (savedImage) {
        this.profileImageUrl = savedImage;
      }
    }
  }

  triggerFileInput(): void {
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    fileInput?.click();
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (!file || !this.userId) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }

    this.uploadImage(file);
  }

  private uploadImage(file: File): void {
    this.uploading = true;
    
    const reader = new FileReader();
    reader.onload = (e: any) => {
      const base64Image = e.target.result;
      this.profileImageUrl = base64Image;
      
      // Store in localStorage with userId key
      localStorage.setItem(`profileImage_${this.userId}`, base64Image);
      
      this.uploading = false;
      this.imageUpdated.emit(base64Image);
    };
    
    reader.onerror = () => {
      this.uploading = false;
      alert('Failed to read image file.');
    };
    
    reader.readAsDataURL(file);
  }
}