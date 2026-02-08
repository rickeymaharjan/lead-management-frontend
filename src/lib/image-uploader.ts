export interface ImageUploadResult {
  name: string
  data: string
  size: number
  type: string
}

export interface ImageUploaderOptions {
  maxSizeMB?: number
  acceptedFormats?: string[]
  onError?: (error: string) => void
}

export const uploadImage = async (
  file: File,
  options: ImageUploaderOptions = {}
): Promise<ImageUploadResult> => {
  const {
    maxSizeMB = 0.5,
    acceptedFormats = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/gif",
      "image/webp",
    ],
    onError,
  } = options

  return new Promise((resolve, reject) => {
    // Validate file type
    if (!acceptedFormats.includes(file.type)) {
      const error = `Invalid file format. Accepted formats: ${acceptedFormats.join(
        ", "
      )}`
      onError?.(error)
      reject(new Error(error))
      return
    }

    // Validate file size
    const maxSizeBytes = maxSizeMB * 1024 * 1024
    if (file.size > maxSizeBytes) {
      const error = `File size exceeds ${maxSizeMB}MB limit`
      onError?.(error)
      reject(new Error(error))
      return
    }

    const reader = new FileReader()

    reader.onload = (event) => {
      if (event.target?.result) {
        const base64String = event.target.result as string

        resolve({
          name: file.name,
          data: base64String,
          size: file.size,
          type: file.type,
        })
      } else {
        const error = "Failed to read file"
        onError?.(error)
        reject(new Error(error))
      }
    }

    reader.onerror = () => {
      const error = "Error reading file"
      onError?.(error)
      reject(new Error(error))
    }

    reader.readAsDataURL(file)
  })
}

export const uploadMultipleImages = async (
  files: File[],
  options: ImageUploaderOptions = {}
): Promise<ImageUploadResult[]> => {
  const uploadPromises = files.map((file) => uploadImage(file, options))

  try {
    return await Promise.all(uploadPromises)
  } catch (error) {
    throw error
  }
}

export const extractBase64Data = (base64String: string): string => {
  const matches = base64String.match(/^data:(.+);base64,(.+)$/)
  return matches ? matches[2] : base64String
}

export const getMimeTypeFromBase64 = (base64String: string): string | null => {
  const matches = base64String.match(/^data:(.+);base64,/)
  return matches ? matches[1] : null
}
