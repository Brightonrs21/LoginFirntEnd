import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../navbar/navbar';

@Component({
  selector: 'app-add-product',
  imports: [CommonModule, FormsModule, Navbar],
  templateUrl: './add-product.html',
  styleUrl: './add-product.css',
})
export class AddProduct {

   product: ProductForm = {
    name: '',
    description: '',
    size: '',
    gender: '',
    price: null,
    stock: null,
    discount: null,
    discountType: '',
    category: '',
    image: null,
    images: []
  };

  

  productImages: string[] = []; // store multiple images

onMultipleImages(event: any) {
  const files = event.target.files;

  if (!files || files.length === 0) return;

  for (let file of files) {
    const reader = new FileReader();
    reader.onload = () => {
      this.productImages.push(reader.result as string);
    };
    reader.readAsDataURL(file);
  }
}

  saveProduct() {
    console.log("Product saved:", this.product);
    alert("Product saved! Check console.");
  }
  saveDraft() {
    console.log("Draft saved:", this.product);
    alert("Draft saved!");
  }

  // ---- SELECT SIZE ----
  selectSize(size: string) {
    this.product.size = size;
  }

  // ---- SELECT GENDER ----
  selectGender(g: string) {
    this.product.gender = g;
  }
  select(){
    const color = 'bg-black';
  }
      // store preview URLs
  isDragOver = false;            // drag highlight effect

  // When files selected from input
  onFileSelect(event: any) {
    const files = event.target.files;
    this.readFiles(files);
  }

  // Handle drag over
  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDragOver = true;
  }

  // Remove drag style
  onDragLeave(event: DragEvent) {
    this.isDragOver = false;
  }

  // When dropped
  onDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragOver = false;

    if (event.dataTransfer?.files) {
      this.readFiles(event.dataTransfer.files);
    }
  }

  // Read All Files
  readFiles(files: FileList) {
    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      if (!file.type.startsWith('image/')) continue;

      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.product.images.push(e.target.result as string);
      };

      reader.readAsDataURL(file);
    }
  }

  // Remove image
  removeImage(index: number) {
    this.product.images.splice(index, 1);
  }
}
