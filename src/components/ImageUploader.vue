<template>
  <div class="image-uploader">
    <div class="upload-area" @click="triggerFileInput" @drop="handleDrop" @dragover.prevent>
      <input
        ref="fileInput"
        type="file"
        accept="image/*"
        @change="handleFileSelect"
        style="display: none"
      />

      <div v-if="!imagePreview" class="upload-placeholder">
        <q-icon name="cloud_upload" size="4rem" color="grey-5" />
        <div class="text-h6 q-mt-md text-grey-6">تصویر محصول را اینجا رها کنید</div>
        <div class="text-caption text-grey-5 q-mt-sm">یا کلیک کنید تا فایل انتخاب کنید</div>
        <div class="text-caption text-grey-5">فرمت‌های پشتیبانی شده: JPG, PNG, GIF</div>
      </div>

      <div v-else class="image-preview">
        <q-img :src="imagePreview" height="200px" class="rounded-borders">
          <div class="absolute-top-right q-pa-sm">
            <q-btn
              round
              flat
              dense
              icon="close"
              color="white"
              class="bg-black bg-opacity-50"
              @click.stop="removeImage"
            />
          </div>
        </q-img>
        <div class="text-caption text-center q-mt-sm">{{ fileName }}</div>
      </div>
    </div>

    <div v-if="error" class="text-negative text-caption q-mt-sm">{{ error }}</div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:modelValue'])

const fileInput = ref(null)
const imagePreview = ref('')
const fileName = ref('')
const error = ref('')

// Watch for external changes to modelValue
watch(
  () => props.modelValue,
  (newValue) => {
    if (newValue && newValue !== imagePreview.value) {
      imagePreview.value = newValue
      fileName.value = 'تصویر از URL'
    }
  },
  { immediate: true },
)

const triggerFileInput = () => {
  fileInput.value.click()
}

const handleFileSelect = (event) => {
  const file = event.target.files[0]
  if (file) {
    processFile(file)
  }
}

const handleDrop = (event) => {
  event.preventDefault()
  const files = event.dataTransfer.files
  if (files.length > 0) {
    processFile(files[0])
  }
}

const processFile = async (file) => {
  try {
    error.value = ''
    
    // Validate file type
    if (!file.type.startsWith('image/')) {
      error.value = 'فقط فایل‌های تصویری مجاز هستند'
      return
    }
    
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      error.value = 'حجم فایل نباید بیشتر از 5 مگابایت باشد'
      return
    }
    
    fileName.value = file.name
    
    // Create preview
    const reader = new FileReader()
    
    await new Promise((resolve, reject) => {
      reader.onload = (e) => {
        imagePreview.value = e.target.result
        emit('update:modelValue', e.target.result)
        resolve()
      }
      reader.onerror = reject
      reader.readAsDataURL(file)
    })
  } catch (error) {
    console.error('Error processing file:', error)
    error.value = 'خطا در پردازش فایل'
  }
}

const removeImage = () => {
  imagePreview.value = ''
  fileName.value = ''
  error.value = ''
  emit('update:modelValue', '')
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}
</script>

<style lang="scss" scoped>
.image-uploader {
  width: 100%;
}

.upload-area {
  border: 2px dashed #ddd;
  border-radius: 8px;
  padding: 2rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background: #fafafa;

  &:hover {
    border-color: var(--q-primary);
    background: rgba(0, 0, 0, 0.02);
  }
}

.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 200px;
}

.image-preview {
  width: 100%;
}
</style>
